package com.ecommerc.controller;

import com.ecommerc.entity.Product;
import com.ecommerc.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
@CrossOrigin(origins = "http://localhost:3000")
public class UserProductController {

    @Autowired
    private ProductService productService;

    // ✅ All products (user ke liye)

    @GetMapping
    public ResponseEntity<List<Product>> getAllProductsPublic() {
        List<Product> products = productService.getAllProduct();
        return ResponseEntity.ok(products);
    }

    // ✅ Single product
    @GetMapping("/{id}")
    public Product getProduct(@PathVariable Long id) {
        return productService.getProductById(id);
    }
}