package com.dp.ficha.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.Ficha10Entity;
import com.dp.ficha.entity.Ficha11Entity;

@Repository
public interface Ficha11Repository extends JpaRepository<Ficha11Entity, Long> {

                // Ficha11Entity findByIdFicha(Long idFicha); 

                 Optional<Ficha11Entity> findByIdFicha(Long idFicha);

}
