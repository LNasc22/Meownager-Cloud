package com.meownager.user_service.user.dto;

public record LoginResponse(
        String token,
        UserResponseDTO user
) { }