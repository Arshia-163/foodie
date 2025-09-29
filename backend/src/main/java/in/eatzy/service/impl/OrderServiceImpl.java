package in.eatzy.service.impl;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stripe.model.PaymentIntent;
import com.stripe.model.checkout.Session;
import com.stripe.param.PaymentIntentCreateParams;
import com.stripe.param.checkout.SessionCreateParams;

import in.eatzy.dto.OrderRequest;
import in.eatzy.dto.OrderResponse;
import in.eatzy.dto.CheckoutSessionResponse;
import in.eatzy.model.Order;
import in.eatzy.repository.OrderRepository;
import in.eatzy.service.OrderService;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public OrderResponse placeOrder(OrderRequest request) {
        double total = request.getItems() == null ? 0 : request.getItems().stream()
                .mapToDouble(i -> i.getPrice() * i.getQuantity()).sum();

        boolean isCod = "COD".equalsIgnoreCase(request.getPaymentMethod());

        Order order = Order.builder()
                .userName(request.getUserName())
                .userEmail(request.getUserEmail())
                .addressLine1(request.getAddressLine1())
                .addressLine2(request.getAddressLine2())
                .city(request.getCity())
                .state(request.getState())
                .postalCode(request.getPostalCode())
                .paymentMethod(request.getPaymentMethod())
                .paymentSuccess(isCod)
                .orderStatus(isCod ? "PLACED" : "PAYMENT_PENDING")
                .totalAmount(total)
                .createdAt(Instant.now())
                .items(request.getItems() == null ? List.of() : request.getItems().stream().map(i -> Order.OrderItem.builder()
                .menuId(i.getId())
                .name(i.getName())
                .price(i.getPrice())
                .quantity(i.getQuantity())
                .build()).collect(Collectors.toList()))
                .build();

        String clientSecret = null;
        if (!isCod) {
            try {
                long amountInPaise = Math.round(total * 100); // INR smallest unit
                PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                        .setAmount(amountInPaise)
                        .setCurrency("inr")
                        .setAutomaticPaymentMethods(
                                PaymentIntentCreateParams.AutomaticPaymentMethods.builder()
                                        .setEnabled(true)
                                        .build()
                        )
                        .setDescription("Eatzy Order")
                        .build();
                PaymentIntent pi = PaymentIntent.create(params);
                order.setPaymentIntentId(pi.getId());
                clientSecret = pi.getClientSecret();
            } catch (Exception e) {
                throw new RuntimeException("Failed to create Stripe PaymentIntent: " + e.getMessage(), e);
            }
        }

        Order saved = orderRepository.save(order);
        return OrderResponse.builder()
                .orderId(saved.getId())
                .status(saved.getOrderStatus())
                .paymentSuccess(saved.isPaymentSuccess())
                .message(isCod ? "Order placed successfully" : "Confirm payment")
                .clientSecret(clientSecret)
                .build();
    }

    @Override
    public List<Order> getOrdersByUser(String email) {
        return orderRepository.findByUserEmail(email);
    }

    @Override
    public Order getOrder(String id) {
        return orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found"));
    }

    @Override
    public CheckoutSessionResponse createStripeCheckoutSession(OrderRequest request, String successBaseUrl, String cancelBaseUrl) {
        // Reuse placement logic for provisional order but without PaymentIntent (Checkout will create one)
        double total = request.getItems() == null ? 0 : request.getItems().stream()
                .mapToDouble(i -> i.getPrice() * i.getQuantity()).sum();

        Order order = Order.builder()
                .userName(request.getUserName())
                .userEmail(request.getUserEmail())
                .addressLine1(request.getAddressLine1())
                .addressLine2(request.getAddressLine2())
                .city(request.getCity())
                .state(request.getState())
                .postalCode(request.getPostalCode())
                .paymentMethod("STRIPE")
                .paymentSuccess(false)
                .orderStatus("PAYMENT_PENDING")
                .totalAmount(total)
                .createdAt(Instant.now())
                .items(request.getItems() == null ? List.of() : request.getItems().stream().map(i -> Order.OrderItem.builder()
                .menuId(i.getId())
                .name(i.getName())
                .price(i.getPrice())
                .quantity(i.getQuantity())
                .build()).collect(Collectors.toList()))
                .build();

        Order saved = orderRepository.save(order);

        // Build line items for Checkout session from order items (Stripe expects amount in smallest currency unit)
        SessionCreateParams.Builder builder = SessionCreateParams.builder()
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .setSuccessUrl(successBaseUrl + "/stripe-success?orderId=" + saved.getId() + "&session_id={CHECKOUT_SESSION_ID}")
                .setCancelUrl(cancelBaseUrl + "/stripe-cancel?orderId=" + saved.getId());

        if (request.getItems() != null) {
            for (var itm : request.getItems()) {
                long unitAmount = Math.round(itm.getPrice() * 100);
                builder.addLineItem(SessionCreateParams.LineItem.builder()
                        .setQuantity((long) itm.getQuantity())
                        .setPriceData(SessionCreateParams.LineItem.PriceData.builder()
                                .setCurrency("inr")
                                .setUnitAmount(unitAmount)
                                .setProductData(SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                        .setName(itm.getName())
                                        .build())
                                .build())
                        .build());
            }
        }

        try {
            Session session = Session.create(builder.build());
            // store payment intent id if available
            if (session.getPaymentIntent() != null) {
                saved.setPaymentIntentId(session.getPaymentIntent());
                orderRepository.save(saved);
            }
            return CheckoutSessionResponse.builder()
                    .checkoutUrl(session.getUrl())
                    .orderId(saved.getId())
                    .message("Redirect to Stripe Checkout")
                    .build();
        } catch (Exception e) {
            throw new RuntimeException("Failed to create Stripe Checkout Session: " + e.getMessage(), e);
        }
    }
}
