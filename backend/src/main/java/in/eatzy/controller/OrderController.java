package in.eatzy.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.stripe.model.PaymentIntent;

import in.eatzy.dto.OrderRequest;
import in.eatzy.dto.OrderResponse;
import in.eatzy.dto.CheckoutSessionResponse;
import in.eatzy.model.Order;
import in.eatzy.repository.OrderRepository;
import in.eatzy.service.OrderService;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderService orderService;
    @Autowired
    private OrderRepository orderRepository;

    @PostMapping("/place")
    public OrderResponse place(@RequestBody OrderRequest request) {
        return orderService.placeOrder(request);
    }

    @PostMapping("/checkout")
    public CheckoutSessionResponse checkout(@RequestBody OrderRequest request, @RequestParam(defaultValue = "http://localhost:5173") String successBaseUrl, @RequestParam(defaultValue = "http://localhost:5173") String cancelBaseUrl) {
        return orderService.createStripeCheckoutSession(request, successBaseUrl, cancelBaseUrl);
    }

    @GetMapping("/by-user")
    public List<Order> byUser(@RequestParam String email) {
        return orderService.getOrdersByUser(email);
    }

    @GetMapping("/{id}")
    public Order get(@PathVariable String id) {
        return orderService.getOrder(id);
    }

    @PostMapping("/mark-paid")
    public ResponseEntity<OrderResponse> markPaid(@RequestParam String orderId) {
        Order order = orderService.getOrder(orderId);
        if (!"STRIPE".equalsIgnoreCase(order.getPaymentMethod())) {
            return ResponseEntity.badRequest().body(OrderResponse.builder()
                    .orderId(order.getId())
                    .status(order.getOrderStatus())
                    .paymentSuccess(order.isPaymentSuccess())
                    .message("Not a Stripe order")
                    .clientSecret(null)
                    .build());
        }
        if (order.isPaymentSuccess()) {
            return ResponseEntity.ok(OrderResponse.builder()
                    .orderId(order.getId())
                    .status(order.getOrderStatus())
                    .paymentSuccess(true)
                    .message("Already paid")
                    .clientSecret(null)
                    .build());
        }
        try {
            if (order.getPaymentIntentId() != null) {
                PaymentIntent pi = PaymentIntent.retrieve(order.getPaymentIntentId());
                if ("succeeded".equalsIgnoreCase(pi.getStatus())) {
                    order.setPaymentSuccess(true);
                    order.setOrderStatus("PAID");
                    orderRepository.save(order);
                }
            }
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(OrderResponse.builder()
                    .orderId(order.getId())
                    .status(order.getOrderStatus())
                    .paymentSuccess(order.isPaymentSuccess())
                    .message("Stripe check failed: " + e.getMessage())
                    .clientSecret(null)
                    .build());
        }
        return ResponseEntity.ok(OrderResponse.builder()
                .orderId(order.getId())
                .status(order.getOrderStatus())
                .paymentSuccess(order.isPaymentSuccess())
                .message(order.isPaymentSuccess() ? "Payment confirmed" : "Still pending")
                .clientSecret(null)
                .build());
    }
}
