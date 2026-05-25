package com.Example.FoodOrderingapplication.service;

import com.Example.FoodOrderingapplication.dto.*;
import java.util.List;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    UserDto getProfile(Long id);
    List<UserDto> getAllUsers();
    UserDto toggleUserBlock(Long id);
}
