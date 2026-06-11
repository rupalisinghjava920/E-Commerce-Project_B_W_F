package com.ecommerc.entity;

import jakarta.persistence.*;


@Entity
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private String method;
    private double totalAmount;
    @Enumerated(EnumType.STRING)
    private PaymentStatus status;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getMethod() {
        return method;
    }

    public void setMethod(String method) {
        this.method = method;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public PaymentStatus  getStatus() {
        return status;
    }

    public void setStatus(PaymentStatus  status) {
        this.status = status;
    }


    public Payment(Long id, Long userId, String method, double totalAmount, PaymentStatus  status) {
        this.id = id;
        this.userId = userId;
        this.method = method;
        this.totalAmount = totalAmount;
        this.status = status;
    }

    public Payment(){

    }
}
