package in.eatzy.dto;

import java.util.List;

import lombok.Data;

@Data
public class OrderRequest {

    private String userName;
    private String userEmail;
    private String addressLine1;
    private String addressLine2;
    private String city;
    private String state;
    private String postalCode;
    private String paymentMethod;
    private List<Item> items;

    @Data
    public static class Item {

        private String id;
        private String name;
        private double price;
        private int quantity;
    }
}
