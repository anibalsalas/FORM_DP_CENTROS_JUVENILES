package com.dp.ficha.dto;



/**
 * DTO mínimo para lo que necesitas ahora.
 * Si luego requieres más campos, añádelos aquí.
 */
public class Ficha1Dto {

    private Long idFichas1;
    private Long idFicha;
    private Integer p1_1_total_total; 

    public Ficha1Dto() {}

    public Ficha1Dto(Long idFichas1, Long idFicha, Integer p1_1_total_total) {
        this.idFichas1 = idFichas1;
        this.idFicha = idFicha;
        this.p1_1_total_total = p1_1_total_total;
    }

    public Long getIdFichas1() {
        return idFichas1;
    }

    public void setIdFichas1(Long idFichas1) {
        this.idFichas1 = idFichas1;
    }

    public Long getIdFicha() {
        return idFicha;
    }

    public void setIdFicha(Long idFicha) {
        this.idFicha = idFicha;
    }

    public Integer getP1_1_total_total() {
        return p1_1_total_total;
    }

    public void setP1_1_total_total(Integer p1_1_total_total) {
        this.p1_1_total_total = p1_1_total_total;
    }

    
}


