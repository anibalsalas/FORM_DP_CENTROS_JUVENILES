package com.dp.ficha.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

import com.dp.ficha.entity.JuvenilesPersonalS3;

public interface JuvenilesPersonalS3Repository extends JpaRepository<JuvenilesPersonalS3, Long> {


    Optional<JuvenilesPersonalS3> findByIdFichaAndCargo(Long idFicha, String cargo);

        List<JuvenilesPersonalS3> findByIdFichaOrderById3Desc(Long idFicha);


            Optional<JuvenilesPersonalS3> findById3AndIdFicha(Long id3, Long idFicha);


}