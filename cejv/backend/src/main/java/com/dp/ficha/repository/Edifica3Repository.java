package com.dp.ficha.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.dp.ficha.entity.EdificaEntity1;

public interface Edifica3Repository extends JpaRepository<EdificaEntity1, Long> {
    List<EdificaEntity1> findByIdFichaOrderByIdEdificaDesc(Long idFicha);
}