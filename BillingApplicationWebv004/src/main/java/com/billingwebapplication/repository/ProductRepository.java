package com.billingwebapplication.repository;

import com.billingwebapplication.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
	@Query(
		    value = "SELECT * FROM products p " +
		            "WHERE UPPER(p.product_name) LIKE UPPER('%' || :q || '%') ESCAPE '\\' " +
		            "AND ROWNUM <= 10",
		    nativeQuery = true
		)
		List<Product> findTop10ByProductNameIgnoreCaseContaining(String q);

		@Query(
		    value = "SELECT * FROM products p " +
		            "WHERE p.barcode LIKE '%' || :q || '%' " +
		            "AND ROWNUM <= 10",
		    nativeQuery = true
		)
		List<Product> findTop10ByBarcodeContaining(String q);
    
    Optional<Product> findByBarcode(String barcode);
}
