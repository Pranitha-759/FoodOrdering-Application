package com.Example.FoodOrderingapplication.service.impl;

import com.Example.FoodOrderingapplication.dto.RestaurantDto;
import com.Example.FoodOrderingapplication.entity.Restaurant;
import com.Example.FoodOrderingapplication.exception.ResourceNotFoundException;
import com.Example.FoodOrderingapplication.repository.RestaurantRepository;
import com.Example.FoodOrderingapplication.service.RestaurantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RestaurantServiceImpl implements RestaurantService {

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Override
    @Transactional
    public RestaurantDto createRestaurant(RestaurantDto dto) {
        Restaurant restaurant = Restaurant.builder()
                .restaurantName(dto.getRestaurantName())
                .description(dto.getDescription())
                .location(dto.getLocation())
                .address(dto.getAddress())
                .rating(dto.getRating() != null ? dto.getRating() : 4.0)
                .contactNumber(dto.getContactNumber())
                .imageUrl(dto.getImageUrl())
                .active(dto.isActive())
                .build();
        
        Restaurant saved = restaurantRepository.save(restaurant);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public RestaurantDto updateRestaurant(Long id, RestaurantDto dto) {
        Restaurant restaurant = restaurantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found with id: " + id));

        restaurant.setRestaurantName(dto.getRestaurantName());
        restaurant.setDescription(dto.getDescription());
        restaurant.setLocation(dto.getLocation());
        restaurant.setAddress(dto.getAddress());
        if (dto.getRating() != null) {
            restaurant.setRating(dto.getRating());
        }
        restaurant.setContactNumber(dto.getContactNumber());
        restaurant.setImageUrl(dto.getImageUrl());
        restaurant.setActive(dto.isActive());

        Restaurant updated = restaurantRepository.save(restaurant);
        return mapToDto(updated);
    }

    @Override
    @Transactional
    public void deleteRestaurant(Long id) {
        Restaurant restaurant = restaurantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found with id: " + id));
        restaurantRepository.delete(restaurant);
    }

    @Override
    public RestaurantDto getRestaurantById(Long id) {
        Restaurant restaurant = restaurantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found with id: " + id));
        return mapToDto(restaurant);
    }

    @Override
    public List<RestaurantDto> getAllRestaurants(String query) {
        List<Restaurant> restaurants;
        if (StringUtils.hasText(query)) {
            restaurants = restaurantRepository.searchActiveRestaurants(query);
        } else {
            // Return all active ones or list everything?
            // To make sure admin can see everything, let's allow fetching all if query is empty.
            // Actually, we can return all restaurants.
            restaurants = restaurantRepository.findAll();
        }
        return restaurants.stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public RestaurantDto updateStatus(Long id, boolean active) {
        Restaurant restaurant = restaurantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found with id: " + id));
        restaurant.setActive(active);
        Restaurant saved = restaurantRepository.save(restaurant);
        return mapToDto(saved);
    }

    private RestaurantDto mapToDto(Restaurant restaurant) {
        RestaurantDto dto = new RestaurantDto();
        dto.setId(restaurant.getId());
        dto.setRestaurantName(restaurant.getRestaurantName());
        dto.setDescription(restaurant.getDescription());
        dto.setLocation(restaurant.getLocation());
        dto.setAddress(restaurant.getAddress());
        dto.setRating(restaurant.getRating());
        dto.setContactNumber(restaurant.getContactNumber());
        dto.setImageUrl(restaurant.getImageUrl());
        dto.setActive(restaurant.isActive());
        dto.setCreatedAt(restaurant.getCreatedAt());
        return dto;
    }
}
