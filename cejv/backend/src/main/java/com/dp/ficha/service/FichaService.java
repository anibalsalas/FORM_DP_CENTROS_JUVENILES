
package com.dp.ficha.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dp.ficha.dto.FichaCompletaDTO;
import com.dp.ficha.entity.Ficha10Entity;
import com.dp.ficha.entity.Ficha11Entity;
import com.dp.ficha.entity.Ficha1Entity;
import com.dp.ficha.entity.Ficha2Entity;
import com.dp.ficha.entity.Ficha3Entity;
import com.dp.ficha.entity.Ficha4Entity;
import com.dp.ficha.entity.Ficha5Entity;
import com.dp.ficha.entity.Ficha6Entity;
import com.dp.ficha.entity.Ficha7Entity;
import com.dp.ficha.entity.Ficha8Entity;
import com.dp.ficha.entity.Ficha9Entity;
import com.dp.ficha.repository.Ficha10Repository;
import com.dp.ficha.repository.Ficha11Repository;
import com.dp.ficha.repository.Ficha1Repository;
import com.dp.ficha.repository.Ficha2Repository;
import com.dp.ficha.repository.Ficha3Repository;
import com.dp.ficha.repository.Ficha4Repository;
import com.dp.ficha.repository.Ficha5Repository;
import com.dp.ficha.repository.Ficha6Repository;
import com.dp.ficha.repository.Ficha7Repository;
import com.dp.ficha.repository.Ficha8Repository;
import com.dp.ficha.repository.Ficha9Repository;
import com.dp.ficha.repository.FichaRepository;



@Service
public class FichaService {

    @Autowired
    private FichaRepository fichaRepository;
    @Autowired
    private Ficha1Repository ficha1Repository;
    @Autowired
    private Ficha2Repository ficha2Repository;
    @Autowired
    private Ficha3Repository ficha3Repository;
    @Autowired
    private Ficha4Repository ficha4Repository;
    @Autowired
    private Ficha5Repository ficha5Repository;
    @Autowired
    private Ficha6Repository ficha6Repository;
    
    @Autowired
    private Ficha7Repository ficha7Repository;

    @Autowired
    private Ficha8Repository ficha8Repository;

    @Autowired
    private Ficha9Repository ficha9Repository;

    @Autowired
    private Ficha10Repository ficha10Repository;

    @Autowired
    private Ficha11Repository ficha11Repository;
    

public FichaCompletaDTO obtenerFichaCompletaPorId(Long id) {
    FichaCompletaDTO dto = new FichaCompletaDTO();
    dto.setFicha(fichaRepository.findById(id).orElse(null));
    dto.setFicha1(ficha1Repository.findByIdFicha(id));  
    dto.setFicha2(ficha2Repository.findByIdFicha(id));  
    dto.setFicha3(ficha3Repository.findByIdFicha(id));  
    dto.setFicha4(ficha4Repository.findByIdFicha(id));  
    dto.setFicha5(ficha5Repository.findByIdFicha(id));  
    dto.setFicha6(ficha6Repository.findByIdFicha(id));  
    dto.setFicha7(ficha7Repository.findByIdFicha(id));  
    dto.setFicha8(ficha8Repository.findByIdFicha(id).orElse(null));
    dto.setFicha9(ficha9Repository.findByIdFicha(id).orElse(null));
    dto.setFicha10(ficha10Repository.findByIdFicha(id).orElse(null));
    dto.setFicha11(ficha11Repository.findByIdFicha(id).orElse(null));

    return dto;
}





 public void actualizarValidaS1(Long idFichas1, String validaS1) {
        Ficha1Entity ficha = ficha1Repository.findById(idFichas1)
                .orElseThrow(() -> new RuntimeException("Ficha no encontrada"));
        ficha.setValida_s1(validaS1);
        ficha1Repository.save(ficha);
    }



 public void actualizarValidaS2(Long idFichas2, String validaS2) {
        Ficha2Entity ficha = ficha2Repository.findById(idFichas2)
                .orElseThrow(() -> new RuntimeException("Ficha no encontrada"));
        ficha.setValida_s2(validaS2);
        ficha2Repository.save(ficha);
    }



public void actualizarValidaS3(Long idFichas3, String validaS3) {
    Ficha3Entity ficha = ficha3Repository.findById(idFichas3)
            .orElseThrow(() -> new RuntimeException("Ficha 3 no encontrada"));
    ficha.setValida_s3(validaS3);
    ficha3Repository.save(ficha);
}

public void actualizarValidaS4(Long idFichas4, String validaS4) {
    Ficha4Entity ficha = ficha4Repository.findById(idFichas4)
            .orElseThrow(() -> new RuntimeException("Ficha 4 no encontrada"));
    ficha.setValida_s4(validaS4);
    ficha4Repository.save(ficha);
}

public void actualizarValidaS5(Long idFichas5, String validaS5) {
    Ficha5Entity ficha = ficha5Repository.findById(idFichas5)
            .orElseThrow(() -> new RuntimeException("Ficha 5 no encontrada"));
    ficha.setValida_s5(validaS5);
    ficha5Repository.save(ficha);
}

public void actualizarValidaS6(Long idFichas6, String validaS6) {
    Ficha6Entity ficha = ficha6Repository.findById(idFichas6)
            .orElseThrow(() -> new RuntimeException("Ficha 6 no encontrada"));
    ficha.setValida_s6(validaS6);
    ficha6Repository.save(ficha);
}

public void actualizarValidaS7(Long idFichas7, String validaS7) {
    Ficha7Entity ficha = ficha7Repository.findById(idFichas7)
            .orElseThrow(() -> new RuntimeException("Ficha 7 no encontrada"));
    ficha.setValida_s7(validaS7);
    ficha7Repository.save(ficha);
}



public void actualizarValidaS8(Long idFichas8, String validaS8) {
    Ficha8Entity ficha = ficha8Repository.findById(idFichas8)
            .orElseThrow(() -> new RuntimeException("Ficha 8 no encontrada"));
    ficha.setValida_s8(validaS8);
    ficha8Repository.save(ficha);
}

public void actualizarValidaS9(Long idFichas9, String validaS9) {
    Ficha9Entity ficha = ficha9Repository.findById(idFichas9)
            .orElseThrow(() -> new RuntimeException("Ficha 9 no encontrada"));
    ficha.setValida_s9(validaS9);
    ficha9Repository.save(ficha);
}

public void actualizarValidaS10(Long idFichas10, String validaS10) {
    Ficha10Entity ficha = ficha10Repository.findById(idFichas10)
            .orElseThrow(() -> new RuntimeException("Ficha 10 no encontrada"));
    ficha.setValida_s10(validaS10);
    ficha10Repository.save(ficha);
}

public void actualizarValidaS11(Long idFichas11, String validaS11) {
    Ficha11Entity ficha = ficha11Repository.findById(idFichas11)
            .orElseThrow(() -> new RuntimeException("Ficha 11 no encontrada"));
    ficha.setValida_s11(validaS11);
    ficha11Repository.save(ficha);
}



//   public Ficha1Dto buscarFicha1PorIdFicha(Long idFicha) {
//     return ficha1Repository.findTopByIdFichaOrderByIdFichaS1Desc(idFicha)
//         .map(e -> new Ficha1Dto(e.getIdFichaS1(), e.getIdFicha(), e.getP1_1_total_total()))
//         .orElse(null);
//   }


}
