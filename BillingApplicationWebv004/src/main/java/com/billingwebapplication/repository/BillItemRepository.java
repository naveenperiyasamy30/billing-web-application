package com.billingwebapplication.repository;

import com.billingwebapplication.entity.BillItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface BillItemRepository extends JpaRepository<BillItem, Long> {
	
	@Modifying
	@Query("DELETE FROM BillItem b WHERE b.product.id = :productId")
	void deleteByProductId(Long productId);

}
