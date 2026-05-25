package com.Example.FoodOrderingapplication.service;

import com.Example.FoodOrderingapplication.dto.RestaurantDto;
import java.util.List;

public interface RestaurantService {
    RestaurantDto createRestaurant(RestaurantDto dto);
    RestaurantDto updateRestaurant(Long id, RestaurantDto dto);
    void deleteRestaurant(Long id);
    RestaurantDto getRestaurantById(Long id);
    List<RestaurantDto> getAllRestaurants(String query);
    RestaurantDto updateStatus(Long id, boolean active);
}
