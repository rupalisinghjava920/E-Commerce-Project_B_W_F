package com.ecommerc.entity;


import jakarta.persistence.*;

@Entity
@Table(name = "brand_table")
public class Brand {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long brandId;
//    @Column(nullable = false, unique = true)
    private String brandName;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;


    public Long getBrandId() {
        return brandId;
    }

    public void setBrandId(Long brandId) {
        this.brandId = brandId;
    }

    public String getBrandName() {
        return brandName;
    }

    public void setBrandName(String brandName) {
        this.brandName = brandName;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public Brand(Long brandId, String brandName, Category category) {
        this.brandId = brandId;
        this.brandName = brandName;
        this.category = category;
    }
    public Brand() {

    }
}
