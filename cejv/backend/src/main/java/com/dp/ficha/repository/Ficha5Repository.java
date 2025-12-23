package com.dp.ficha.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.Ficha5Entity;

@Repository
public interface Ficha5Repository extends JpaRepository<Ficha5Entity, Long> {

         Ficha5Entity findByIdFicha(Long idFicha); 

}
