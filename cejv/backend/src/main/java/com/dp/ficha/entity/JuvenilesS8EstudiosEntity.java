package com.dp.ficha.entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "JUVENILES_S8_ESTUDIOS", schema = "SIGA")
public class JuvenilesS8EstudiosEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_ESTUDIO")
    private Long idEstudio;

    @Column(name = "ID_FICHA", nullable = false)
    private Long idFicha;

    @Column(name = "UNIVERSIDAD_INSTITUTO", length = 250)
    private String universidad;

    @Column(name = "CARRERA_UNIVERSITARIA", length = 250)
    private String carreraUniversitaria;

    @Column(name = "CANTIDAD_ADOLESCENTES")
    private Integer cantidadAdolescentes;

    
    @Column(name = "USU_REGISTRO", length = 50)
    private String usuRegistro;

    @Column(name = "FCH_REGISTRO")
    private LocalDate fchRegistro;

    @Column(name = "USU_ACTUALIZA", length = 50)
    private String usuActualiza;

    @Column(name = "FCH_ACTUALIZA")
    private LocalDate fchActualiza;



    public JuvenilesS8EstudiosEntity() {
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


    public String getUsuRegistro() {
        return usuRegistro;
    }


    public void setUsuRegistro(String usuRegistro) {
        this.usuRegistro = usuRegistro;
    }


    public LocalDate getFchRegistro() {
        return fchRegistro;
    }


    public void setFchRegistro(LocalDate fchRegistro) {
        this.fchRegistro = fchRegistro;
    }


    public String getUsuActualiza() {
        return usuActualiza;
    }


    public void setUsuActualiza(String usuActualiza) {
        this.usuActualiza = usuActualiza;
    }


    public LocalDate getFchActualiza() {
        return fchActualiza;
    }


    public void setFchActualiza(LocalDate fchActualiza) {
        this.fchActualiza = fchActualiza;
    }



    
}