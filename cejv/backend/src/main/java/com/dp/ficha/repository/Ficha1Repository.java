package com.dp.ficha.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.dp.ficha.dto.ReporteSeccion1DTO;
import com.dp.ficha.entity.Ficha1Entity;

@Repository
public interface Ficha1Repository extends JpaRepository<Ficha1Entity, Long> {
       
    
    Ficha1Entity findByIdFicha(Long idFicha);  

    @Query(value = "SELECT * FROM JUVENILES_FICHA_S1 WHERE ID_FICHA_S1 = :idFichas1", nativeQuery = true)
    Optional<Ficha1Entity> obtenerPorFicha(@Param("idFichas1") Long idFicha);




   
 @Query("SELECT new com.dp.ficha.dto.ReporteSeccion1DTO(" +
           "f.codUnico, f.nomEntidad, " +
           // --- Desglose por Edad (P1.1, campos 14-27) ---
           "s1.p1_1_14_a, s1.p1_1_14_b, s1.p1_1_total_14, " +
           "s1.p1_1_15_a, s1.p1_1_15_b, s1.p1_1_total_15, " +
           "s1.p1_1_16_a, s1.p1_1_16_b, s1.p1_1_total_16, " +
           "s1.p1_1_17_a, s1.p1_1_17_b, s1.p1_1_total_17, " +
           "s1.p1_1_18_a, s1.p1_1_18_b, s1.p1_1_total_18, " +
           "s1.p1_1_19_a, s1.p1_1_19_b, s1.p1_1_total_19, " +
           "s1.p1_1_20_a, s1.p1_1_20_b, s1.p1_1_total_20, " +
           "s1.p1_1_21_a, s1.p1_1_21_b, s1.p1_1_total_21, " +
           "s1.p1_1_22_a, s1.p1_1_22_b, s1.p1_1_total_22, " +
           "s1.p1_1_23_a, s1.p1_1_23_b, s1.p1_1_total_23, " +
           "s1.p1_1_24_a, s1.p1_1_24_b, s1.p1_1_total_24, " +
           "s1.p1_1_25_a, s1.p1_1_25_b, s1.p1_1_total_25, " +
           "s1.p1_1_26_a, s1.p1_1_26_b, s1.p1_1_total_26, " +
           "s1.p1_1_27_a, s1.p1_1_27_b, s1.p1_1_total_27, " +
           // --- Totales y Comentarios P1.1 ---
           "s1.p1_1_total_a, s1.p1_1_total_b, s1.p1_1_total_total, s1.p1_1_capacidad, s1.p1_1_comentario, " +
           // --- Totales y Comentarios P1.2 ---
           "s1.p1_2_1_total, s1.p1_2_2_total, s1.p1_2_3_total, s1.p1_2_4_total, s1.p1_2_5_total, s1.p1_2_comentarios, " +
           // --- Sección Aspectos ---
           "s1.aspectos_a, s1.a_p1_3, s1.a_p1_4, s1.a_p1_5, " +
           "s1.aspectos_b, s1.b_p1_3, s1.b_p1_4, s1.b_p1_5, " +
           "s1.aspectos_c, s1.c_p1_3, s1.c_p1_4, s1.c_p1_5, " +
           "s1.aspectos_d, s1.d_p1_3, s1.d_p1_4, s1.d_p1_5, " +
           "s1.aspectos_e, s1.e_p1_3, s1.e_p1_4, s1.e_p1_5, s1.e_p1_5_detalle, " +
           "s1.aspectos_comentarios) " +
           "FROM FichaEntity f JOIN Ficha1Entity s1 ON f.idFicha = s1.idFicha")
    List<ReporteSeccion1DTO> findReporteSeccion1Consolidado();






  Optional<Ficha1Entity> findFirstByIdFichaOrderByIdFichas1Desc(Long idFicha);
        


}
