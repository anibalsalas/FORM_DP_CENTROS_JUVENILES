package com.dp.ficha.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.Ficha6Entity;

@Repository
public interface Ficha6Repository extends JpaRepository<Ficha6Entity, Long> {
             Ficha6Entity findByIdFicha(Long idFicha); 

}
