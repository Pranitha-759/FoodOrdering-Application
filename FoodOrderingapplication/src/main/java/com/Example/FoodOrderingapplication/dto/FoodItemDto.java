package com.Example.FoodOrderingapplication.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class FoodItemDto {
    private Long id;

    @NotBlank(message = "Food name is required")
    private String name;

    private String description;

    @NotNull(message = "Price is required")
    @Min(value = 0, message = "Price must be positive")
    private Double price;

    private String category;
    private String imageUrl;
    private boolean available;

    @NotNull(message = "Restaurant ID is required")
    private Long restaurantId;
    
    private String restaurantName;
    private LocalDateTime createdAt;
}
