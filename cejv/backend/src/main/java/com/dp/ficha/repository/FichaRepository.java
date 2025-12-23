package com.dp.ficha.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.dp.ficha.dto.ReporteGeneralDTO;
import com.dp.ficha.entity.FichaEntity;

@Repository
public interface FichaRepository extends JpaRepository<FichaEntity, Long> {


    List<FichaEntity> findByUsuRegistro(String usuRegistro);

    List<FichaEntity> findAllByOrderByIdFichaDesc();


    boolean existsByNomEntidadIgnoreCase(String nomEntidad);

  
       /**
     * Busca en todas las fichas y construye una lista de DTOs para el reporte consolidado.
     * La consulta no tiene un "WHERE" porque necesita todos los registros.
     */
    @Query("SELECT new com.dp.ficha.dto.ReporteGeneralDTO(" +
           "f.codUnico, f.nomEntidad, f.departamento, f.provincia, f.distrito, " +
           "f.fchSupervision, f.fchSupervisionFin, f.nomComisionado, f.dniComisionado, " +
           "f.celComisionado, f.correoInstitucional, f.telInstitucional, f.estado, " +
           "f.nomFuncionario, f.dniFuncionario, f.cargoFuncionario, f.profesionFuncionario, " +
           "f.especialidadFuncionario, f.correoFuncionario, f.celFuncionario, " +
           "f.fechaInicioCargo, f.direccion, f.estudiosFuncionario, f.estudiosFuncionarioOtros) " +
           "FROM FichaEntity f")
    List<ReporteGeneralDTO> findReporteGeneralConsolidado();
    
}