package com.dp.ficha.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.Ficha3Entity;

@Repository
public interface Ficha3Repository extends JpaRepository<Ficha3Entity, Long> {
        Ficha3Entity findByIdFicha(Long idFicha);  
}
