package com.dp.ficha.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.Ficha8Entity;

@Repository
public interface Ficha8Repository extends JpaRepository<Ficha8Entity, Long> {


    Optional<Ficha8Entity> findByIdFicha(Long idFicha);


}
