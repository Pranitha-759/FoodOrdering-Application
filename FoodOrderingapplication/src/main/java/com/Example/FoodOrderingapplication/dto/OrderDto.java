package com.Example.FoodOrderingapplication.dto;

import com.Example.FoodOrderingapplication.entity.OrderStatus;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class OrderDto {
    private Long id;
    private Long userId;
    private String userName;
    private String userEmail;
    private Double totalAmount;
    private OrderStatus orderStatus;
    private String paymentStatus;
    private String deliveryAddress;
    private List<OrderItemDto> orderItems;
    private LocalDateTime createdAt;
}
