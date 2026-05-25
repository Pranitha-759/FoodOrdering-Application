package com.Example.FoodOrderingapplication.repository;

import com.Example.FoodOrderingapplication.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    List<Restaurant> findByActive(boolean active);
    
    @Query("SELECT r FROM Restaurant r WHERE r.active = true AND " +
           "(LOWER(r.restaurantName) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(r.location) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(r.description) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Restaurant> searchActiveRestaurants(@Param("query") String query);
}
