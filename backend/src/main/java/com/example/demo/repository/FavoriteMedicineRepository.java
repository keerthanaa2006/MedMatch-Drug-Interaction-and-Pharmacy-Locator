package com.example.demo.repository;

import com.example.demo.model.FavoriteMedicine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FavoriteMedicineRepository
        extends JpaRepository<FavoriteMedicine, Long> {

    List<FavoriteMedicine> findByUserId(Long userId);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("DELETE FROM FavoriteMedicine f WHERE f.medicine.id = :medicineId")
    void deleteByMedicineId(@Param("medicineId") Long medicineId);
}