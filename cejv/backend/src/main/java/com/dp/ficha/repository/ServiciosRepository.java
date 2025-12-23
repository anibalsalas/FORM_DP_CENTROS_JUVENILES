package com.dp.ficha.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.dp.ficha.entity.EdificaEntity1;
import com.dp.ficha.entity.ServiciosEntity1;
import com.dp.ficha.entity.TerrenoEntity;

public interface ServiciosRepository extends JpaRepository<ServiciosEntity1, Long> {

//   List<ServiciosEntity1> findByIdFichaOrderById2_9Desc(Long idFicha);

//    @Query("SELECT s FROM ServiciosEntity1 s WHERE s.idFicha = :idFicha ORDER BY s.id29 DESC")
//     List<ServiciosEntity1> findByIdFichaOrderById2_9Desc(@Param("idFicha") Long idFicha);

    List<ServiciosEntity1> findByIdFichaOrderById29Desc(Long idFicha);


    Optional<ServiciosEntity1> findById29AndIdFicha(Long id29, Long idFicha);


    // Este método es clave para saber si se debe crear o actualizar.
    Optional<ServiciosEntity1> findByIdFichaAndTerrenoCodigoAndEdifica(Long idFicha, String terrenoCodigo, String edifica);

}