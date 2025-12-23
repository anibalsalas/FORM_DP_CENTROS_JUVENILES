package com.dp.ficha.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.FichaPadronEntity;

@Repository
public interface FichaPadronRepository extends JpaRepository<FichaPadronEntity, Integer> {
  
}