package com.ecommerc.controller;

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
public class CategoryController {

    @Autowired
    private CategoryRepository categoryRepository;
    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private BrandRepository brandRepository;
//    public ResponseEntity<Category>  addCategory(@RequestBody Category category){
//        Category saved=categoryRepository.save(category);
//       return ResponseEntity.ok(saved);
//    }
    @PostMapping("/category")
    public ResponseEntity<?> addCategory(@RequestBody Category category) {
        try {
            // Null or blank check
            if (category.getName() == null || category.getName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Category name cannot be empty.");
            }

            // Duplicate check
            Optional<Category> existing = categoryRepository.findByName(category.getName().trim());
            if (existing.isPresent()) {
                return ResponseEntity.badRequest().body("Category already exists.");
            }

            // Save
            Category savedCategory = categoryRepository.save(category);
            return ResponseEntity.ok(savedCategory);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Something went wrong.");
        }
    }

    @GetMapping("/getAllCategory")
    public ResponseEntity<List<Category>> getAllCategory(){
        List<Category> categories=categoryRepository.findAll();
        return ResponseEntity.ok(categories);
    }

    @DeleteMapping("/deleteCategory/{categoryId}")
    public ResponseEntity<?> deleteCategory(@PathVariable Long categoryId) {
        if (productRepository.existsByCategoryCategoryId(categoryId)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Cannot delete this category because it is used by some products.");
        }

        categoryRepository.deleteById(categoryId);
        return ResponseEntity.ok("Category deleted successfully.");
    }


//@DeleteMapping("/deleteCategory/{categoryId}")
//public ResponseEntity<?> deleteCategory(@PathVariable Long categoryId) {
//    if (productRepository.existsByCategoryCategoryId(categoryId)) {
//        return ResponseEntity.status(HttpStatus.CONFLICT)
//                .body("Cannot delete this category because it is used by some products.");
//    }
//
//    if (brandRepository.existsByCategoryCategoryId(categoryId)) {
//        return ResponseEntity.status(HttpStatus.CONFLICT)
//                .body("Cannot delete this category because it is used by some brands.");
//    }
//
//    categoryRepository.deleteById(categoryId);
//    return ResponseEntity.ok("Category deleted successfully.");
//}




    @PutMapping("/updateCategory/{categoryId}")
    public ResponseEntity<?> updateCategory(@PathVariable Long categoryId, @RequestBody Category updatedCategory) {
        return categoryRepository.findById(categoryId)
                .map(category -> {
                    category.setName(updatedCategory.getName());
                    Category saved = categoryRepository.save(category);
                    return ResponseEntity.ok(saved);
//                }).orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body("Category not found"));
                }).orElse(ResponseEntity.notFound().build());
    }

//    @GetMapping("/category/{id}")
//    public ResponseEntity<?> getCategoryById(@PathVariable Long id) {
//        Optional<Category> category = categoryRepository.findById(id);
//        return category.map(ResponseEntity::ok)
//                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body("Category not found"));
//    }
}
