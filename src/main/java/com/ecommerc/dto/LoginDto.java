package com.ecommerc.dto;

public class LoginDto {

    private Long id;
    private String email;
    private String authority;

    public LoginDto(Long id, String email, String authority) {
        this.id = id;
        this.email = email;
        this.authority = authority;
    }

    public Long getId() { return id; }
    public String getEmail() { return email; }
    public String getAuthority() { return authority; }
}
