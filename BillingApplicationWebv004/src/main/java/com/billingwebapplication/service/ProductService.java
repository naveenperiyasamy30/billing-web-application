package com.billingwebapplication.service;

import com.billingwebapplication.entity.Product;
import com.billingwebapplication.repository.BillItemRepository;
import com.billingwebapplication.repository.ProductRepository;
import com.billingwebapplication.exception.ProductNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
//import java.util.Optional;

@Service
@Transactional
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private BillItemRepository billItemRepository;
    
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ProductNotFoundException("Product not found with id: " + id));
    }
    
    public Product createProduct(Product product) {
        return productRepository.save(product);
    }
    
    public Product updateProduct(Long id, Product productDetails) {
        Product product = getProductById(id);
        product.setBarcode(productDetails.getBarcode());
        product.setProductName(productDetails.getProductName());
        product.setPrice(productDetails.getPrice());
        return productRepository.save(product);
    }
    
    public void deleteProduct(Long id) {
    	   billItemRepository.deleteByProductId(id);
        Product product = getProductById(id);
        productRepository.delete(product);
    }
    
    public List<Product> searchByProductName(String query) {
        return productRepository.findTop10ByProductNameIgnoreCaseContaining(query);
    }
    
    public List<Product> searchByBarcode(String query) {
        return productRepository.findTop10ByBarcodeContaining(query);
    }
    
    public Product getProductByBarcode(String barcode) {
        return productRepository.findByBarcode(barcode)
                .orElseThrow(() -> new ProductNotFoundException("Product not found with barcode: " + barcode));
    }
}
