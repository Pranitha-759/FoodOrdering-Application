package com.Example.FoodOrderingapplication.config;

import com.Example.FoodOrderingapplication.entity.*;
import com.Example.FoodOrderingapplication.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private FoodItemRepository foodItemRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize Users if not already present
        if (userRepository.count() == 0) {
            
            // 1. Create Admin
            User admin = User.builder()
                    .name("HCL Hackathon Admin")
                    .email("admin@foodies.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .phone("1234567890")
                    .address("HCL Campus, Technology Center")
                    .active(true)
                    .build();
            User savedAdmin = userRepository.save(admin);
            
            Cart adminCart = Cart.builder()
                    .user(savedAdmin)
                    .totalAmount(0.0)
                    .build();
            cartRepository.save(adminCart);

            // 2. Create User
            User customer = User.builder()
                    .name("John Doe")
                    .email("customer@foodies.com")
                    .password(passwordEncoder.encode("customer123"))
                    .role(Role.USER)
                    .phone("9876543210")
                    .address("123 Main Street, Suite 100")
                    .active(true)
                    .build();
            User savedCustomer = userRepository.save(customer);
            
            Cart customerCart = Cart.builder()
                    .user(savedCustomer)
                    .totalAmount(0.0)
                    .build();
            cartRepository.save(customerCart);

            // 3. Create Restaurants
            Restaurant restaurant1 = Restaurant.builder()
                    .restaurantName("Gourmet Garden")
                    .description("Authentic Italian, Pizzas, and Pastas made with fresh ingredients.")
                    .location("Downtown")
                    .address("456 Culinary Boulevard, Downtown")
                    .rating(4.8)
                    .contactNumber("555-1234")
                    .imageUrl("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80")
                    .active(true)
                    .foodItems(new ArrayList<>())
                    .build();

            Restaurant restaurant2 = Restaurant.builder()
                    .restaurantName("Burger Bistro")
                    .description("Juicy, flame-grilled craft burgers, crisp truffle fries, and signature shakes.")
                    .location("Westside")
                    .address("789 Pattie Avenue, Westside")
                    .rating(4.5)
                    .contactNumber("555-5678")
                    .imageUrl("https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80")
                    .active(true)
                    .foodItems(new ArrayList<>())
                    .build();

            Restaurant restaurant3 = Restaurant.builder()
                    .restaurantName("Sushi Palace")
                    .description("Fresh hand-rolled sushi, nigiri, and steaming bowls of traditional ramen.")
                    .location("East Side")
                    .address("101 Wasabi Way, East Side")
                    .rating(4.7)
                    .contactNumber("555-9012")
                    .imageUrl("https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80")
                    .active(true)
                    .foodItems(new ArrayList<>())
                    .build();

            Restaurant restaurant4 = Restaurant.builder()
                    .restaurantName("Spice Symphony")
                    .description("Rich and aromatic Indian curries, tandoori specialties, and fresh naan.")
                    .location("South Hill")
                    .address("202 Curry Street, South Hill")
                    .rating(4.6)
                    .contactNumber("555-3456")
                    .imageUrl("https://images.unsplash.com/photo-1585938338392-50a59970d2ee?w=600&q=80")
                    .active(false) // Inactive restaurant for testing filters
                    .foodItems(new ArrayList<>())
                    .build();

            Restaurant restaurant5 = Restaurant.builder()
                    .restaurantName("Taco Temple")
                    .description("Delicious street tacos, loaded quesadillas, fresh guacamole, and ice cold horchata.")
                    .location("Westside")
                    .address("333 Fiesta Way, Westside")
                    .rating(4.6)
                    .contactNumber("555-4321")
                    .imageUrl("https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80")
                    .active(true)
                    .foodItems(new ArrayList<>())
                    .build();

            Restaurant restaurant6 = Restaurant.builder()
                    .restaurantName("Green Garden Salad")
                    .description("Organic, fresh custom salads, cold-press juices, and signature vegan wraps.")
                    .location("Downtown")
                    .address("555 Leafy Lane, Downtown")
                    .rating(4.4)
                    .contactNumber("555-8765")
                    .imageUrl("https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80")
                    .active(true)
                    .foodItems(new ArrayList<>())
                    .build();

            restaurantRepository.saveAll(Arrays.asList(restaurant1, restaurant2, restaurant3, restaurant4, restaurant5, restaurant6));

            // 4. Create Food Items
            // For Gourmet Garden
            FoodItem food1 = FoodItem.builder()
                    .name("Margherita Pizza")
                    .description("Neapolitan style crust with fresh crushed san marzano tomatoes, fresh mozzarella, and sweet basil.")
                    .price(12.99)
                    .category("Pizza")
                    .imageUrl("https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant1)
                    .build();

            FoodItem food2 = FoodItem.builder()
                    .name("Fettuccine Alfredo")
                    .description("Creamy, rich parmesan cheese sauce with fresh butter tossed with fettuccine pasta.")
                    .price(14.50)
                    .category("Pasta")
                    .imageUrl("https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant1)
                    .build();

            FoodItem food3 = FoodItem.builder()
                    .name("Classic Tiramisu")
                    .description("Traditional Italian dessert layering espresso-dipped ladyfingers with a creamy mascarpone mixture.")
                    .price(6.99)
                    .category("Dessert")
                    .imageUrl("https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant1)
                    .build();

            // For Burger Bistro
            FoodItem food4 = FoodItem.builder()
                    .name("Classic Cheeseburger")
                    .description("Prime beef patty, sharp cheddar cheese, butter lettuce, ripe tomato, and house burger spread on brioche.")
                    .price(10.99)
                    .category("Burger")
                    .imageUrl("https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant2)
                    .build();

            FoodItem food5 = FoodItem.builder()
                    .name("Truffle Fries")
                    .description("Thick-cut potatoes tossed in white truffle oil, rosemary, and grated reggiano parmesan.")
                    .price(5.50)
                    .category("Appetizer")
                    .imageUrl("https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant2)
                    .build();

            // For Sushi Palace
            FoodItem food6 = FoodItem.builder()
                    .name("California Roll")
                    .description("Real crab meat, avocado, crisp cucumber, rolled with sesame seeds on sushi rice.")
                    .price(8.99)
                    .category("Sushi")
                    .imageUrl("https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant3)
                    .build();

            FoodItem food7 = FoodItem.builder()
                    .name("Spicy Tonkotsu Ramen")
                    .description("House-brewed 16-hour pork bone broth, thin noodles, chashu pork belly, egg, bamboo shoots, and spicy oils.")
                    .price(13.99)
                    .category("Ramen")
                    .imageUrl("https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant3)
                    .build();

            FoodItem food8 = FoodItem.builder()
                    .name("Dragon Roll")
                    .description("Shrimp tempura and cucumber topped with eel, avocado, and unagi sweet sauce.")
                    .price(15.99)
                    .category("Sushi")
                    .imageUrl("https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=500&q=80")
                    .available(false) // Out of stock item for testing availability
                    .restaurant(restaurant3)
                    .build();

            // For Spice Symphony
            FoodItem food9 = FoodItem.builder()
                    .name("Chicken Tikka Masala")
                    .description("Clay oven-roasted chicken breast pieces simmered in a spiced, creamy tomato onion gravy.")
                    .price(14.99)
                    .category("Curry")
                    .imageUrl("https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant4)
                    .build();

            // For Taco Temple
            FoodItem food10 = FoodItem.builder()
                    .name("Carne Asada Tacos")
                    .description("Three soft corn tortillas filled with grilled steak, cilantro, diced onions, and fresh lime salsa.")
                    .price(9.99)
                    .category("Tacos")
                    .imageUrl("https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant5)
                    .build();

            // For Green Garden Salad
            FoodItem food11 = FoodItem.builder()
                    .name("Avocado Caesar Salad")
                    .description("Fresh baby romaine, avocado slices, croutons, parmesan shavings, and house Caesar dressing.")
                    .price(11.50)
                    .category("Salad")
                    .imageUrl("https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&q=80")
                    .available(true)
                    .restaurant(restaurant6)
                    .build();

            foodItemRepository.saveAll(Arrays.asList(food1, food2, food3, food4, food5, food6, food7, food8, food9, food10, food11));
        }
    }
}
