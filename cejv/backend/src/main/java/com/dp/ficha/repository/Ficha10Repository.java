package com.dp.ficha.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.Ficha10Entity;

@Repository
public interface Ficha10Repository extends JpaRepository<Ficha10Entity, Long> {

                 //Ficha10Entity findByIdFicha(Long idFicha); 

                 Optional<Ficha10Entity> findByIdFicha(Long idFicha);


}
