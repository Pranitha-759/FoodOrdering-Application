package com.Example.FoodOrderingapplication.dto;

import com.Example.FoodOrderingapplication.entity.Role;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class UserDto {
    private Long id;
    private String name;
    private String email;
    private Role role;
    private String phone;
    private String address;
    private LocalDateTime createdAt;
}
