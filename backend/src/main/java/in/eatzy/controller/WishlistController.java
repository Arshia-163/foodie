package in.eatzy.controller;

import in.eatzy.model.Wishlist;
import in.eatzy.repository.WishlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin(origins = "*")
public class WishlistController {
    @Autowired
    private WishlistRepository wishlistRepository;

    @GetMapping("/{userId}")
    public List<Wishlist> getWishlist(@PathVariable String userId) {
        return wishlistRepository.findByUserId(userId);
    }

    @PostMapping
    public Wishlist addToWishlist(@RequestBody Wishlist wishlist) {
        return wishlistRepository.save(wishlist);
    }

    @DeleteMapping
    public void removeFromWishlist(@RequestParam String userId, @RequestParam String itemId) {
        wishlistRepository.deleteByUserIdAndItemId(userId, itemId);
    }
}
