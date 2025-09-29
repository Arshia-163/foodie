package in.eatzy.service;

import in.eatzy.dto.OrderRequest;
import in.eatzy.dto.OrderResponse;
import in.eatzy.dto.CheckoutSessionResponse;
import in.eatzy.model.Order;

import java.util.List;

public interface OrderService {

    OrderResponse placeOrder(OrderRequest request);

    CheckoutSessionResponse createStripeCheckoutSession(OrderRequest request, String successBaseUrl, String cancelBaseUrl);

    List<Order> getOrdersByUser(String email);

    Order getOrder(String id);
}
