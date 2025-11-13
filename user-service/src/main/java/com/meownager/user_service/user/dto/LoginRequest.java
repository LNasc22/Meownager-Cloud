package com.meownager.user_service.user.dto;

public record LoginRequest(
        String email,
        String password
) { }