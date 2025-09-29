package in.eatzy.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class CheckoutSessionResponse {

    private String checkoutUrl;
    private String orderId;
    private String message;
}
