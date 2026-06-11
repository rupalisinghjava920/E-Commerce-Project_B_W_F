package com.ecommerc.dto;


import com.ecommerc.entity.PaymentStatus;

public class PaymentDto {
    private Long userId;
    private String paymentMethod;
    private double totalAmount;
    private PaymentStatus status;


    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public PaymentStatus getStatus() {
        return status;
    }

    public void setStatus(PaymentStatus status) {
        this.status = status;
    }

    public PaymentDto(Long userId, String paymentMethod, double totalAmount, PaymentStatus status) {
        this.userId = userId;
        this.paymentMethod = paymentMethod;
        this.totalAmount = totalAmount;
        this.status = status;
    }

    public PaymentDto(){

    }
}
