package com.dp.ficha.repository;


import com.dp.ficha.entity.TerrenoEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface TerrenoRepository extends JpaRepository<TerrenoEntity, Long> {
    List<TerrenoEntity> findByIdFichaOrderByIdTerrenoDesc(Long idFicha);

    boolean existsByIdFichaAndCodigo(Long idFicha, String codigo);

    Optional<TerrenoEntity> findByIdTerrenoAndIdFicha(Long idTerreno, Long idFicha);
}
