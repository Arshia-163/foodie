package in.eatzy.repository;

import in.eatzy.model.Wishlist;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface WishlistRepository extends MongoRepository<>{
    List<Wishlist> findByUserId(String userId);
    void deleteByUserIdAndItemId(String userId, String itemId);
}
