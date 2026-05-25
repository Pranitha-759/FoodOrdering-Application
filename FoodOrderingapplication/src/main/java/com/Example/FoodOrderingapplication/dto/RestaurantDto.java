package com.Example.FoodOrderingapplication.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class RestaurantDto {
    private Long id;

    @NotBlank(message = "Restaurant name is required")
    private String restaurantName;

    private String description;
    private String location;
    private String address;
    private Double rating;
    private String contactNumber;
    private String imageUrl;
    private boolean active;
    private LocalDateTime createdAt;
}
