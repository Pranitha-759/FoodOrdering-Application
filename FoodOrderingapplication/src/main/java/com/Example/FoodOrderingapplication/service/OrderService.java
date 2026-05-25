package com.Example.FoodOrderingapplication.service;

import com.Example.FoodOrderingapplication.dto.DashboardAnalyticsDto;
import com.Example.FoodOrderingapplication.dto.OrderDto;
import com.Example.FoodOrderingapplication.dto.OrderRequest;
import com.Example.FoodOrderingapplication.entity.OrderStatus;
import java.util.List;

public interface OrderService {
    OrderDto placeOrder(Long userId, OrderRequest request);
    OrderDto getOrderById(Long orderId, Long userId, boolean isAdmin);
    List<OrderDto> getOrdersForUser(Long userId);
    List<OrderDto> getAllOrders();
    OrderDto cancelOrder(Long orderId, Long userId, boolean isAdmin);
    OrderDto updateOrderStatus(Long orderId, OrderStatus status);
    DashboardAnalyticsDto getDashboardAnalytics();
}
