
package com.dp.ficha.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dp.ficha.entity.FichaArchivoEntity;


@Repository
public interface FichaArchivoRepository extends JpaRepository<FichaArchivoEntity, Long> {

        List<FichaArchivoEntity> findByIdFichaOrderByIdDesc(Long idFicha);

    List<FichaArchivoEntity> findByIdFichaAndIdInputFileAndCodUnico(Long idFicha, String idInputFile, String codUnico);

}



