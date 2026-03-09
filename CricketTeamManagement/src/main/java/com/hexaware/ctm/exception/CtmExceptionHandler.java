package com.hexaware.ctm.exception;

import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class CtmExceptionHandler {

	@ExceptionHandler(PlayerNotFoundException.class)
    public String handlePlayerNotFound(PlayerNotFoundException ex) {

        return ex.getMessage();
    }

    @ExceptionHandler(Exception.class)
    public String handleGeneralException(Exception ex) {

        return "Something went wrong: " + ex.getMessage();
    }
}
