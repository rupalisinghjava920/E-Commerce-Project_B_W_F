package com.ecommerc.service;

import com.ecommerc.entity.Product;
import com.ecommerc.repository.BrandRepository;
import com.ecommerc.repository.CategoryRepository;
import com.ecommerc.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.List;
@Service
public class ProductService {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private BrandRepository brandRepository;

    @Autowired
    private ProductRepository productRepository;

    //save product
    private final String UPLOAD_DIR = "src/main/resources/static/uploads/";

    public Product createProduct(Product product, MultipartFile image1, MultipartFile image2, MultipartFile image3) throws IOException {

        if (image1 != null && !image1.isEmpty()) {
            String filename1 = saveFile(image1);
            product.setImage1(filename1);
        }
        if (image2 != null && !image2.isEmpty()) {
            String filename2 = saveFile(image2);
            product.setImage2(filename2);
        }
        if (image3 != null && !image3.isEmpty()) {
            String filename3 = saveFile(image3);
            product.setImage3(filename3);
        }
        return productRepository.save(product);
    }

    private String saveFile(MultipartFile file) throws IOException {
        String filename = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path filePath = Paths.get(UPLOAD_DIR + filename);
        Files.createDirectories(filePath.getParent());
        Files.write(filePath, file.getBytes());
        return filename;
    }

    //fetch product
    public List<Product> getAllProduct(){
        return productRepository.findAll();
    }
    public List<Product> getAllProductsPublic(){
        return productRepository.findAll();
    }

//    public List<Product> getAllProduct() {
//        return productRepository.findByDeletedFalseAndStatus("ACTIVE");
//    }
    // delete single product by ID
    public void deleteProduct(Long productId) {
        productRepository.deleteById(productId);
    }

    // Get single product by ID
    public Product getProductById(Long productId) {
        return productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + productId));
    }

    // Update product
    public Product updateProduct(Long productId, String name, String description, Double sellingPrice, Long categoryId,
                                 Long brandId, double purchasingPrice,String discountPercent,String mrp,
                                 MultipartFile image1, MultipartFile image2, MultipartFile image3) throws IOException {

        Product existingProduct = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        existingProduct.setName(name);
        existingProduct.setDescription(description);
        existingProduct.setSellingPrice(sellingPrice);
        existingProduct.setPurchasingPrice(purchasingPrice);
        existingProduct.setMrp(mrp);
        existingProduct.setDiscountPercent(discountPercent);
        if (categoryId != null) {
            existingProduct.setCategory(categoryRepository.findById(categoryId).orElse(null));
        }
        if (brandId != null) {
            existingProduct.setBrand(brandRepository.findById(brandId).orElse(null));
        }

        if (image1 != null && !image1.isEmpty()) {
            existingProduct.setImage1(Arrays.toString(image1.getBytes()));
        }
        if (image2 != null && !image2.isEmpty()) {
            existingProduct.setImage2(Arrays.toString(image2.getBytes()));
        }
        if (image3 != null && !image3.isEmpty()) {
            existingProduct.setImage3(Arrays.toString(image3.getBytes()));
        }
        return productRepository.save(existingProduct);
    }

    // Update product status
//    public void updateStatus(Long productId, String status) {
//        Product product = productRepository.findById(productId)
//                .orElseThrow(() -> new RuntimeException("Product not found"));
//        product.setStatus(status);
//        productRepository.save(product);
//    }



}
