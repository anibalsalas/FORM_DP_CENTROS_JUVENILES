package com.dp.ficha.entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;


@Entity
@Table(name = "JUVENILES_PERSONAL_S3", schema = "SIGA")
public class JuvenilesPersonalS3 {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID3")
    private Long id3;

    @Column(name = "ID_FICHA", nullable = false)
    private Long idFicha;

    // --- CAMPOS GENERALES ---
    @Column(name = "CARGO", length = 255)
    private String cargo;

    @Column(name = "TOTAL")
    private Long total;

    @Column(name = "PERSONAL_REQUERIDO")
    private Long personalRequerido;

    @Column(name = "GESTIONES_REALIZADAS", length = 2000)
    private String gestionesRealizadas;

    // --- CAMPOS NUMÉRICOS DETALLADOS ---
    @Column(name = "CANTIDAD_MUJERES")
    private Long cantidadMujeres;

    @Column(name = "CANTIDAD_HOMBRES")
    private Long cantidadHombres;

    @Column(name = "REGIMEN_728")
    private Long regimen728;

    @Column(name = "REGIMEN_1057")
    private Long regimen1057;

    @Column(name = "REGIMEN_276")
    private Long regimen276; 

    @Column(name = "REGIMEN_LOCACION")
    private Long regimenLocacion;

    // --- CAMPOS DE AUDITORÍA ---
    @Column(name = "USU_REGISTRO", length = 50)
    private String usuRegistro;

    @Column(name = "FCH_REGISTRO")
    private LocalDate fchRegistro;

    @Column(name = "USU_ACTUALIZA", length = 50)
    private String usuActualiza;

    @Column(name = "FCH_ACTUALIZA")
    private LocalDate fchActualiza;

    // --- GETTERS Y SETTERS ---
    // (A continuación se incluyen los getters y setters para todos los campos)

    public Long getId3() {
        return id3;
    }

    public void setId3(Long id3) {
        this.id3 = id3;
    }

    public Long getIdFicha() {
        return idFicha;
    }

    public void setIdFicha(Long idFicha) {
        this.idFicha = idFicha;
    }

    public String getCargo() {
        return cargo;
    }

    public void setCargo(String cargo) {
        this.cargo = cargo;
    }

    public Long getTotal() {
        return total;
    }

    public void setTotal(Long total) {
        this.total = total;
    }

    public Long getPersonalRequerido() {
        return personalRequerido;
    }

    public void setPersonalRequerido(Long personalRequerido) {
        this.personalRequerido = personalRequerido;
    }

    public String getGestionesRealizadas() {
        return gestionesRealizadas;
    }

    public void setGestionesRealizadas(String gestionesRealizadas) {
        this.gestionesRealizadas = gestionesRealizadas;
    }

    public Long getCantidadMujeres() {
        return cantidadMujeres;
    }

    public void setCantidadMujeres(Long cantidadMujeres) {
        this.cantidadMujeres = cantidadMujeres;
    }

    public Long getCantidadHombres() {
        return cantidadHombres;
    }

    public void setCantidadHombres(Long cantidadHombres) {
        this.cantidadHombres = cantidadHombres;
    }

    public Long getRegimen728() {
        return regimen728;
    }

    public void setRegimen728(Long regimen728) {
        this.regimen728 = regimen728;
    }

    public Long getRegimen1057() {
        return regimen1057;
    }

    public void setRegimen1057(Long regimen1057) {
        this.regimen1057 = regimen1057;
    }

    public Long getRegimen276() {
        return regimen276;
    }

    public void setRegimen276(Long regimen276) {
        this.regimen276 = regimen276;
    }

    public Long getRegimenLocacion() {
        return regimenLocacion;
    }

    public void setRegimenLocacion(Long regimenLocacion) {
        this.regimenLocacion = regimenLocacion;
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