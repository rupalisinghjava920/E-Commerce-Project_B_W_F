package com.ecommerc.controller;

import com.ecommerc.entity.Product;
import com.ecommerc.repository.*;
import com.ecommerc.service.OrderService;
import com.ecommerc.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.sql.Date;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class ProductController {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private OrderService orderService;
    @Autowired
    private BrandRepository brandRepository;
    @Autowired
    private ProductService productService;
    @Autowired
    private ProductRepository productRepository;

    @PostMapping(value = "/product", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Product> addProduct(@RequestParam("name") String name,
                                              @RequestParam("description") String description,
            @RequestParam("sellingPrice") double sellingPrice, @RequestParam("categoryId") Long categoryId,
            @RequestParam("purchasingPrice") double purchasingPrice,@RequestParam("mrp") String mrp,
            @RequestParam("brandId") Long brandId, @RequestParam("image1") MultipartFile image1,
            @RequestParam("image2") MultipartFile image2, @RequestParam("image3") MultipartFile image3,
                                              @RequestParam("discountPercent") String discountPercent,
                                              @RequestParam("totalAmount") double totalAmount,
                                              @RequestParam("status") String status

    ) throws IOException {

        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setSellingPrice(sellingPrice);
        product.setPurchasingPrice(purchasingPrice);
        product.setDiscountPercent(discountPercent);
        product.setTotalAmount(totalAmount);
        product.setMrp(mrp);
        product.setStatus(status);
        product.setCategory(categoryRepository.findById(categoryId).orElse(null));
        product.setBrand(brandRepository.findById(brandId).orElse(null));

        Product savedProduct = productService.createProduct(product, image1, image2, image3);
        return ResponseEntity.ok(savedProduct);
    }


    @GetMapping("/getAllProduct")
    public ResponseEntity<List<Product>>  getAllProducts(){
        List<Product>  products=productService.getAllProduct();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/getProduct/{productId}")
    public ResponseEntity<Product> getProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(productService.getProductById(productId));
    }

    @PostMapping(value = "/updateProduct/{productId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> updateProduct(
            @PathVariable Long productId,
            @RequestParam("name") String name,
            @RequestParam("description") String description,
            @RequestParam("sellingPrice") double sellingPrice,
            @RequestParam(value = "category", required = false) Long categoryId,
            @RequestParam(value = "brand", required = false) Long brandId,
            @RequestParam("discountPercent") String discountPercent,
            @RequestParam("purchasingPrice") double purchasingPrice,
            @RequestParam("mrp") String mrp,
            @RequestParam(value = "image1", required = false) MultipartFile image1,
            @RequestParam(value = "image2", required = false) MultipartFile image2,
            @RequestParam(value = "image3", required = false) MultipartFile image3
    ) throws IOException {
        productService.updateProduct(
                productId, name, description, sellingPrice, categoryId, brandId,
                purchasingPrice, mrp, discountPercent,image1, image2, image3
        );

        return ResponseEntity.ok("Product updated successfully");
    }

    @DeleteMapping("/deleteProduct/{productId}")
    public ResponseEntity<String> deleteProducts(@PathVariable Long productId) {
        Product product = productRepository.findById(productId).orElse(null);

        if (product == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("❌ Product not found");
        }
        product.setDeleted(true);
        productRepository.save(product);
        return ResponseEntity.ok("✅ Product marked as inactive");
    }

    //status code
    @PutMapping("/updateStatus/{productId}")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long productId,
            @RequestParam String status
    ) {
        Product p = productRepository.findById(productId).orElseThrow();
        p.setStatus(status);
        productRepository.save(p);
        return ResponseEntity.ok(p);
    }

     //Order code in admin
    @PutMapping("/order/approve/{id}")
    public ResponseEntity<?> approveOrder(@PathVariable Long id){
        orderService.updateStatus(id, "APPROVED");
        return ResponseEntity.ok("Order Approved");
    }

    @PutMapping("/order/dispatch/{id}")
    public ResponseEntity<?> dispatch(@PathVariable Long id) {
        orderService.updateStatus(id, "READY_TO_DISPATCH");
        return ResponseEntity.ok("Sent to delivery");
    }

    @PutMapping("/order/deliver/{id}")
    public ResponseEntity<?> deliver(@PathVariable Long id) {
        orderService.updateStatus(id, "DELIVERED");
        return ResponseEntity.ok("Delivered");
    }

    @PutMapping("/order/reject/{id}")
    public ResponseEntity<?> rejectOrder(@PathVariable Long id){
        orderService.updateStatus(id, "REJECTED");
        return ResponseEntity.ok("Order Rejected");
    }

}
