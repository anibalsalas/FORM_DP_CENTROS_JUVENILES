package com.dp.ficha.dto;

import com.dp.ficha.entity.JuvenilesS8EstudiosEntity;

public class JuvenilEstudioS8Dto {

    private Long idEstudio;
    private Long idFicha;
    private String universidad;
    private String carreraUniversitaria;
    private Integer cantidadAdolescentes;

    // Constructores, Getters y Setters
    public JuvenilEstudioS8Dto() {
    }

    // public JuvenilEstudioS8Dto(Long idEstudio, Long idFicha, String universidad, String carreraUniversitaria, Integer cantidadAdolescentes) {
    //     this.idEstudio = idEstudio;
    //     this.idFicha = idFicha;
    //     this.universidad = universidad;
    //     this.carreraUniversitaria = carreraUniversitaria;
    //     this.cantidadAdolescentes = cantidadAdolescentes;
    // }

    public JuvenilEstudioS8Dto(JuvenilesS8EstudiosEntity entity) {
        this.idEstudio = entity.getIdEstudio();
        this.idFicha = entity.getIdFicha();
        this.universidad = entity.getUniversidad();
        this.carreraUniversitaria = entity.getCarreraUniversitaria();
         this.cantidadAdolescentes = entity.getCantidadAdolescentes();
    }

    public Long getIdEstudio() {
        return idEstudio;
    }

    public void setIdEstudio(Long idEstudio) {
        this.idEstudio = idEstudio;
    }

    public Long getIdFicha() {
        return idFicha;
    }

    public void setIdFicha(Long idFicha) {
        this.idFicha = idFicha;
    }

    public String getUniversidad() {
        return universidad;
    }

    public void setUniversidad(String universidad) {
        this.universidad = universidad;
    }

    public String getCarreraUniversitaria() {
        return carreraUniversitaria;
    }

    public void setCarreraUniversitaria(String carreraUniversitaria) {
        this.carreraUniversitaria = carreraUniversitaria;
    }

    public Integer getCantidadAdolescentes() {
        return cantidadAdolescentes;
    }

    public void setCantidadAdolescentes(Integer cantidadAdolescentes) {
        this.cantidadAdolescentes = cantidadAdolescentes;
    }
    
    // Getters y Setters...
    
}