package com.Example.FoodOrderingapplication.dto;

import lombok.Data;

@Data
public class OrderItemDto {
    private Long id;
    private Long foodItemId;
    private String foodItemName;
    private String foodItemDescription;
    private Double foodItemPrice;
    private String foodItemImageUrl;
    private Integer quantity;
    private Double price;
}
