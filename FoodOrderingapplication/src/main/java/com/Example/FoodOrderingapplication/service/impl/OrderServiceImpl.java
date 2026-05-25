package com.Example.FoodOrderingapplication.service.impl;

import com.Example.FoodOrderingapplication.dto.*;
import com.Example.FoodOrderingapplication.entity.*;
import com.Example.FoodOrderingapplication.exception.BadRequestException;
import com.Example.FoodOrderingapplication.exception.ResourceNotFoundException;
import com.Example.FoodOrderingapplication.repository.*;
import com.Example.FoodOrderingapplication.service.EmailNotificationService;
import com.Example.FoodOrderingapplication.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private EmailNotificationService emailService;

    @Override
    @Transactional
    public OrderDto placeOrder(Long userId, OrderRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found for user: " + userId));

        if (cart.getCartItems().isEmpty()) {
            throw new BadRequestException("Cannot place order with an empty cart");
        }

        // Validate food availability
        for (CartItem cartItem : cart.getCartItems()) {
            FoodItem foodItem = cartItem.getFoodItem();
            if (!foodItem.isAvailable()) {
                throw new BadRequestException("Food item '" + foodItem.getName() + "' is currently out of stock");
            }
            if (!foodItem.getRestaurant().isActive()) {
                throw new BadRequestException("Restaurant '" + foodItem.getRestaurant().getRestaurantName() + "' is currently inactive");
            }
        }

        // Create the Order
        Order order = Order.builder()
                .user(user)
                .totalAmount(cart.getTotalAmount())
                .orderStatus(OrderStatus.PENDING)
                .paymentStatus("CASH_ON_DELIVERY") // Set payment as cash on delivery
                .deliveryAddress(request.getDeliveryAddress())
                .orderItems(new ArrayList<>())
                .build();

        // Convert CartItems to OrderItems
        List<OrderItem> orderItems = cart.getCartItems().stream()
                .map(cartItem -> OrderItem.builder()
                        .order(order)
                        .foodItem(cartItem.getFoodItem())
                        .quantity(cartItem.getQuantity())
                        .price(cartItem.getPrice())
                        .build())
                .collect(Collectors.toList());

        order.setOrderItems(orderItems);

        // Save order (cascade saves order items)
        Order savedOrder = orderRepository.save(order);

        // Clear the user's cart
        cart.getCartItems().clear();
        cart.setTotalAmount(0.0);
        cartRepository.save(cart);

        // Send Email
        String emailSubject = "Order Placed Successfully - Order #" + savedOrder.getId();
        String emailBody = String.format("Hi %s,\n\nYour order has been placed successfully.\nOrder ID: #%d\nTotal Amount: $%.2f\nDelivery Address: %s\n\nWe are preparing your meal!\n\nBest regards,\nFoodies Team",
                user.getName(), savedOrder.getId(), savedOrder.getTotalAmount(), savedOrder.getDeliveryAddress());
        emailService.sendEmail(user, savedOrder.getId(), "ORDER_CONFIRMATION", emailSubject, emailBody);

        return mapToDto(savedOrder);
    }

    @Override
    public OrderDto getOrderById(Long orderId, Long userId, boolean isAdmin) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        if (!isAdmin && !order.getUser().getId().equals(userId)) {
            throw new BadRequestException("Unauthorized access to this order");
        }

        return mapToDto(order);
    }

    @Override
    public List<OrderDto> getOrdersForUser(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<OrderDto> getAllOrders() {
        return orderRepository.findAll().stream()
                .sorted((o1, o2) -> o2.getCreatedAt().compareTo(o1.getCreatedAt()))
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public OrderDto cancelOrder(Long orderId, Long userId, boolean isAdmin) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        if (!isAdmin && !order.getUser().getId().equals(userId)) {
            throw new BadRequestException("Unauthorized access to this order");
        }

        // Check if eligible for cancellation (PENDING or CONFIRMED only)
        if (order.getOrderStatus() != OrderStatus.PENDING && order.getOrderStatus() != OrderStatus.CONFIRMED) {
            throw new BadRequestException("Order cannot be cancelled at this stage: " + order.getOrderStatus());
        }

        order.setOrderStatus(OrderStatus.CANCELLED);
        order.setPaymentStatus("REFUND_INITIATED");
        Order updatedOrder = orderRepository.save(order);

        // Send Email
        String emailSubject = "Order Cancelled - Order #" + updatedOrder.getId();
        String emailBody = String.format("Hi %s,\n\nYour order #%d has been cancelled.\nA refund of $%.2f has been initiated to your original payment method.\n\nBest regards,\nFoodies Team",
                order.getUser().getName(), updatedOrder.getId(), updatedOrder.getTotalAmount());
        emailService.sendEmail(order.getUser(), updatedOrder.getId(), "ORDER_CANCELLATION", emailSubject, emailBody);

        return mapToDto(updatedOrder);
    }

    @Override
    @Transactional
    public OrderDto updateOrderStatus(Long orderId, OrderStatus status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        order.setOrderStatus(status);
        
        if (status == OrderStatus.DELIVERED) {
            order.setPaymentStatus("COMPLETED");
        }

        Order updatedOrder = orderRepository.save(order);

        // Send Email for status update
        String emailSubject = "Delivery Update - Order #" + updatedOrder.getId();
        String emailBody = String.format("Hi %s,\n\nYour order #%d status has been updated to: %s.\n\nBest regards,\nFoodies Team",
                order.getUser().getName(), updatedOrder.getId(), status.name());
        emailService.sendEmail(order.getUser(), updatedOrder.getId(), "DELIVERY_UPDATE", emailSubject, emailBody);

        return mapToDto(updatedOrder);
    }

    @Override
    public DashboardAnalyticsDto getDashboardAnalytics() {
        DashboardAnalyticsDto analytics = new DashboardAnalyticsDto();

        long usersCount = userRepository.count();
        long restaurantsCount = restaurantRepository.count();
        List<Order> allOrders = orderRepository.findAll();

        long ordersCount = allOrders.size();
        double totalRevenue = allOrders.stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .mapToDouble(Order::getTotalAmount)
                .sum();

        analytics.setTotalUsers(usersCount);
        analytics.setTotalRestaurants(restaurantsCount);
        analytics.setTotalOrders(ordersCount);
        analytics.setTotalRevenue(totalRevenue);

        // popular foods calculation
        Map<String, Integer> foodQuantities = new HashMap<>();
        Map<String, Integer> restaurantOrderCounts = new HashMap<>();
        Map<String, Double> monthlyRevenueMap = new LinkedHashMap<>();

        DateTimeFormatter monthFormatter = DateTimeFormatter.ofPattern("MMM yyyy");

        for (Order order : allOrders) {
            if (order.getOrderStatus() != OrderStatus.CANCELLED) {
                // Monthly Revenue grouping
                String monthKey = order.getCreatedAt().format(monthFormatter);
                monthlyRevenueMap.put(monthKey, monthlyRevenueMap.getOrDefault(monthKey, 0.0) + order.getTotalAmount());
            }

            for (OrderItem item : order.getOrderItems()) {
                String foodName = item.getFoodItem().getName();
                foodQuantities.put(foodName, foodQuantities.getOrDefault(foodName, 0) + item.getQuantity());

                String restaurantName = item.getFoodItem().getRestaurant().getRestaurantName();
                restaurantOrderCounts.put(restaurantName, restaurantOrderCounts.getOrDefault(restaurantName, 0) + 1);
            }
        }

        // Convert popular foods to List<Map<String, Object>>
        List<Map<String, Object>> popularFoods = foodQuantities.entrySet().stream()
                .map(entry -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("name", entry.getKey());
                    map.put("value", entry.getValue());
                    return map;
                })
                .sorted((m1, m2) -> Integer.compare((Integer) m2.get("value"), (Integer) m1.get("value")))
                .limit(5)
                .collect(Collectors.toList());

        // Convert active restaurants to List<Map<String, Object>>
        List<Map<String, Object>> activeRestaurants = restaurantOrderCounts.entrySet().stream()
                .map(entry -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("name", entry.getKey());
                    map.put("orders", entry.getValue());
                    return map;
                })
                .sorted((m1, m2) -> Integer.compare((Integer) m2.get("orders"), (Integer) m1.get("orders")))
                .limit(5)
                .collect(Collectors.toList());

        // Convert monthly revenue map
        List<Map<String, Object>> monthlyRevenue = monthlyRevenueMap.entrySet().stream()
                .map(entry -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("month", entry.getKey());
                    map.put("revenue", entry.getValue());
                    return map;
                })
                .collect(Collectors.toList());

        analytics.setPopularFoods(popularFoods);
        analytics.setActiveRestaurants(activeRestaurants);
        analytics.setMonthlyRevenue(monthlyRevenue);

        return analytics;
    }

    private OrderDto mapToDto(Order order) {
        OrderDto dto = new OrderDto();
        dto.setId(order.getId());
        dto.setUserId(order.getUser().getId());
        dto.setUserName(order.getUser().getName());
        dto.setUserEmail(order.getUser().getEmail());
        dto.setTotalAmount(order.getTotalAmount());
        dto.setOrderStatus(order.getOrderStatus());
        dto.setPaymentStatus(order.getPaymentStatus());
        dto.setDeliveryAddress(order.getDeliveryAddress());
        dto.setCreatedAt(order.getCreatedAt());
        dto.setOrderItems(order.getOrderItems().stream()
                .map(item -> {
                    OrderItemDto itemDto = new OrderItemDto();
                    itemDto.setId(item.getId());
                    itemDto.setFoodItemId(item.getFoodItem().getId());
                    itemDto.setFoodItemName(item.getFoodItem().getName());
                    itemDto.setFoodItemDescription(item.getFoodItem().getDescription());
                    itemDto.setFoodItemPrice(item.getFoodItem().getPrice());
                    itemDto.setFoodItemImageUrl(item.getFoodItem().getImageUrl());
                    itemDto.setQuantity(item.getQuantity());
                    itemDto.setPrice(item.getPrice());
                    return itemDto;
                })
                .collect(Collectors.toList()));
        return dto;
    }
}
