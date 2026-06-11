package com.ecommerc.controller;

import com.ecommerc.dto.BrandRequestDTO;
import com.ecommerc.entity.Brand;
import com.ecommerc.entity.Category;
import com.ecommerc.repository.BrandRepository;
import com.ecommerc.repository.CategoryRepository;
import com.ecommerc.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class BrandController {

    @Autowired
    private BrandRepository brandRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @PostMapping("/brand")
    public ResponseEntity<?> addBrand(@RequestBody BrandRequestDTO requestDTO) {
        try {
            // Duplicate check
            Optional<Brand> existing = brandRepository.findByBrandName(requestDTO.getBrandName());
            if (existing.isPresent()) {
                return ResponseEntity
                        .status(HttpStatus.BAD_REQUEST)
                        .body("Brand with this name already exists!");
            }

            // Create and set brand
            Brand brand = new Brand();
            brand.setBrandName(requestDTO.getBrandName());

            Category category = categoryRepository.findById(requestDTO.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            brand.setCategory(category);

            Brand savedBrand = brandRepository.save(brand);
            return ResponseEntity.ok(savedBrand);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Something went wrong while saving brand.");
        }
    }



    @GetMapping("/getAllBrand")
    public ResponseEntity<List<Brand>> getAllBrand(){
        List<Brand> brands=brandRepository.findAll();
        return ResponseEntity.ok(brands);
    }

    @DeleteMapping("/deleteBrand/{brandId}")
    public ResponseEntity<?> deleteBrand(@PathVariable Long brandId) {
        if (productRepository.existsByBrandBrandId(brandId)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Cannot delete this Brand because it is used by some products.");
        }

        brandRepository.deleteById(brandId);
        return ResponseEntity.ok("Brand deleted successfully.");
    }

    @PutMapping("/updateBrand/{brandId}")
    public ResponseEntity<?> updateBrand(@PathVariable Long brandId, @RequestBody Brand updateBrand) {
        return brandRepository.findById(brandId)
                .map(brand -> {
                    brand.setBrandName(updateBrand.getBrandName());

                    if (updateBrand.getCategory() != null && updateBrand.getCategory().getCategoryId() != null) {
                        Category category = categoryRepository.findById(updateBrand.getCategory().getCategoryId())
                                .orElseThrow(() -> new RuntimeException("Category not found"));
                        brand.setCategory(category);
                    }

                    Brand saved = brandRepository.save(brand);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/brandsByCategory/{categoryId}")
    public ResponseEntity<List<Brand>> getBrandsByCategory(@PathVariable Long categoryId) {
        List<Brand> brands = brandRepository.findByCategoryCategoryId(categoryId);
        return ResponseEntity.ok(brands);
    }
}

