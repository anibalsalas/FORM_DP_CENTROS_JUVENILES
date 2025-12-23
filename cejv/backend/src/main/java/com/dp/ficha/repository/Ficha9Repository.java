package com.dp.ficha.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.Ficha8Entity;
import com.dp.ficha.entity.Ficha9Entity;

@Repository
public interface Ficha9Repository extends JpaRepository<Ficha9Entity, Long> {

             //    Ficha9Entity findByIdFicha(Long idFicha); 

             Optional<Ficha9Entity> findByIdFicha(Long idFicha);


}
