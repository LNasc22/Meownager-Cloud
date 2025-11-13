package com.meownager.user_service.exception;

public class UsedEmailException extends Exception{

    public UsedEmailException() {
        super();
    }

    public UsedEmailException(String message) {
        super(message);
    }
}
