package in.eatzy.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class OrderResponse {

    private String orderId;
    private String status;
    private String message;
    private boolean paymentSuccess;
    private String clientSecret;
}
