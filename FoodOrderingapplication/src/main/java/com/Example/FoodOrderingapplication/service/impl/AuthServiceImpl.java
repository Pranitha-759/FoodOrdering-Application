package com.Example.FoodOrderingapplication.service.impl;

import com.Example.FoodOrderingapplication.dto.*;
import com.Example.FoodOrderingapplication.entity.Cart;
import com.Example.FoodOrderingapplication.entity.User;
import com.Example.FoodOrderingapplication.exception.BadRequestException;
import com.Example.FoodOrderingapplication.exception.ResourceNotFoundException;
import com.Example.FoodOrderingapplication.repository.CartRepository;
import com.Example.FoodOrderingapplication.repository.UserRepository;
import com.Example.FoodOrderingapplication.security.JwtTokenProvider;
import com.Example.FoodOrderingapplication.security.UserPrincipal;
import com.Example.FoodOrderingapplication.service.AuthService;
import com.Example.FoodOrderingapplication.service.EmailNotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AuthServiceImpl implements AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private EmailNotificationService emailService;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email address already in use.");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .phone(request.getPhone())
                .address(request.getAddress())
                .active(true)
                .build();

        User savedUser = userRepository.save(user);

        // Auto-create a Cart for the newly registered user
        Cart cart = Cart.builder()
                .user(savedUser)
                .totalAmount(0.0)
                .build();
        cartRepository.save(cart);

        // Send confirmation email
        String emailSubject = "Welcome to Foodies! Registration Successful";
        String emailBody = String.format("Hi %s,\n\nWelcome to Foodies! Your registration was successful.\nYour registered email is %s.\n\nEnjoy ordering delicious meals!\n\nBest regards,\nFoodies Team", 
                savedUser.getName(), savedUser.getEmail());
        emailService.sendEmail(savedUser, null, "REGISTRATION_SUCCESS", emailSubject, emailBody);

        // Login the user directly after registration
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        return new AuthResponse(jwt, savedUser.getId(), savedUser.getEmail(), savedUser.getName(), savedUser.getRole().name());
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("User not found with email: " + request.getEmail()));

        if (!user.isActive()) {
            throw new BadRequestException("Your account has been blocked by the Administrator.");
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();

        return new AuthResponse(jwt, userPrincipal.getId(), userPrincipal.getUsername(), userPrincipal.getName(), 
                userPrincipal.getAuthorities().iterator().next().getAuthority().replace("ROLE_", ""));
    }

    @Override
    public UserDto getProfile(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return mapToDto(user);
    }

    @Override
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public UserDto toggleUserBlock(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        
        user.setActive(!user.isActive());
        User updatedUser = userRepository.save(user);
        return mapToDto(updatedUser);
    }

    private UserDto mapToDto(User user) {
        UserDto dto = new UserDto();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole());
        dto.setPhone(user.getPhone());
        dto.setAddress(user.getAddress());
        dto.setCreatedAt(user.getCreatedAt());
        return dto;
    }
}
