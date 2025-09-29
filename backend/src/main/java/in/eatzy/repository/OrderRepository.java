package in.eatzy.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import in.eatzy.model.Order;

public interface OrderRepository {

    List<Order> findByUserEmail(String userEmail);

    Order findByPaymentIntentId(String paymentIntentId);
}
