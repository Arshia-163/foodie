package in.eatzy.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

import com.stripe.Stripe;

import jakarta.annotation.PostConstruct;

@Configuration
public class StripeConfig {

    @Value("${stripe.secret.key:${STRIPE_SECRET_KEY:}}")
    private String secretKey;

    @PostConstruct
    public void init() {
        if (secretKey == null || secretKey.isBlank()) {
            System.out.println("[StripeConfig] Stripe secret key not set. Stripe payments will fail.");
        } else {
            Stripe.apiKey = secretKey;
            System.out.println("[StripeConfig] Stripe initialized.");
        }
    }
}
