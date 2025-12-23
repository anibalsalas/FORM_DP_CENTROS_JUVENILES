package com.dp.ficha.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.EdificaEntity1;
import com.dp.ficha.entity.TerrenoEntity;

@Repository
public interface EdificaRepository extends JpaRepository<EdificaEntity1, Long> {

    List<EdificaEntity1> findByIdFichaOrderByIdEdificaDesc(Long idFicha);
Optional<EdificaEntity1> findByIdFichaAndTerrenoCodigoAndEdifica(Long idFicha, String terrenoCodigo, String edifica);

boolean existsByIdFichaAndTerrenoCodigoAndEdifica(Long idFicha, String terrenoCodigo, String edifica);


       @Query("SELECT e FROM EdificaEntity1 e WHERE e.idFicha = :idFicha")
    List<EdificaEntity1> findByIdFicha(@Param("idFicha") Long idFicha); 


}