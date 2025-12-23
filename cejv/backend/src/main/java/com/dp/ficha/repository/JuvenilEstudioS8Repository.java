package com.dp.ficha.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.JuvenilesS8EstudiosEntity;

@Repository
public interface JuvenilEstudioS8Repository extends JpaRepository<JuvenilesS8EstudiosEntity, Long> {


    List<JuvenilesS8EstudiosEntity> findByIdFichaOrderByIdEstudioDesc(Long idFicha);
}
