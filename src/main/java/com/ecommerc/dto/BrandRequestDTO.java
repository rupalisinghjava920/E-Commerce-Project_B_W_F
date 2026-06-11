package com.ecommerc.dto;

public class BrandRequestDTO {
    private String brandName;
    private Long categoryId;

    public String getBrandName() {
        return brandName;
    }

    public void setBrandName(String brandName) {
        this.brandName = brandName;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public BrandRequestDTO(String brandName, Long categoryId) {
        this.brandName = brandName;
        this.categoryId = categoryId;
    }

    public BrandRequestDTO() {

    }
}

