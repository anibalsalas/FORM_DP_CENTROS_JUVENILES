package com.dp.ficha.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.Ficha7Entity;

@Repository
public interface Ficha7Repository extends JpaRepository<Ficha7Entity, Long> {

                 Ficha7Entity findByIdFicha(Long idFicha); 

}
