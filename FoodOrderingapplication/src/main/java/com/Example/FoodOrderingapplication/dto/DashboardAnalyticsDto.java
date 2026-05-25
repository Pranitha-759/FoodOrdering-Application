package com.Example.FoodOrderingapplication.dto;

import lombok.Data;
import java.util.List;
import java.util.Map;

@Data
public class DashboardAnalyticsDto {
    private long totalUsers;
    private long totalRestaurants;
    private long totalOrders;
    private double totalRevenue;
    private List<Map<String, Object>> popularFoods;
    private List<Map<String, Object>> activeRestaurants;
    private List<Map<String, Object>> monthlyRevenue;
}
