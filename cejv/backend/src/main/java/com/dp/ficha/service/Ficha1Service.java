package com.dp.ficha.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dp.ficha.dto.Ficha1Dto;
import com.dp.ficha.entity.Ficha1Entity;
import com.dp.ficha.repository.Ficha1Repository;

@Service
public class Ficha1Service {
    
    @Autowired
    private Ficha1Repository ficha1Repository;

    public Optional<Ficha1Entity> obtenerFichaSeccion1(Long idFicha) {
        return ficha1Repository.obtenerPorFicha(idFicha);
    }




    public Ficha1Dto buscarFicha1PorIdFicha(Long idFicha) {
    return ficha1Repository.findFirstByIdFichaOrderByIdFichas1Desc(idFicha)
      .map(e -> new Ficha1Dto(
          e.getIdFichas1(),            
          e.getIdFicha(),
          e.getP1_1_total_total()      
      ))
      .orElse(null);
  }
 


}
