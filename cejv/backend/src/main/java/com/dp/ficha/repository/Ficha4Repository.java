package com.dp.ficha.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.Ficha4Entity;

@Repository
public interface Ficha4Repository extends JpaRepository<Ficha4Entity, Long> {

    Ficha4Entity findByIdFicha(Long idFicha); 

}
