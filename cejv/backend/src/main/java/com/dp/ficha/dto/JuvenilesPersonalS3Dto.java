package com.dp.ficha.dto;

import com.dp.ficha.entity.JuvenilesPersonalS3;
import java.time.LocalDate;

/**
 * DTO para la entidad JuvenilesPersonalS3.
 * Se utiliza para transferir datos de la sección de personal
 * de forma segura entre el backend y el frontend.
 */
public class JuvenilesPersonalS3Dto {

  // --- CAMPOS DE GESTIÓN ---
    private Long id3;
    private Long idFicha;

    // --- CAMPOS GENERALES ---
    private String cargo;
    private Long total;
    private Long personalRequerido;
    private String gestionesRealizadas;

    // --- CAMPOS NUMÉRICOS DETALLADOS ---
    // Cantidad por Sexo
    private Long cantidadMujeres;
    private Long cantidadHombres;
    
    // Cantidad por Régimen Laboral
    private Long regimen728;
    private Long regimen1057;
    private Long regimen276;
    private Long regimenLocacion;

    // --- CAMPOS DE AUDITORÍA ---
    private String usuRegistro;
    private LocalDate fchRegistro;
    private String usuActualiza;
    private LocalDate fchActualiza;

    /**
     * Constructor vacío.
     * Requerido por frameworks como Jackson para la deserialización.
     */
    public JuvenilesPersonalS3Dto() {
    }

    /**
     * Constructor de mapeo desde la Entidad.
     * Transforma un objeto de base de datos a un objeto para transferencia.
     * @param entity La entidad JuvenilesPersonalS3 a mapear.
     */
    public JuvenilesPersonalS3Dto(JuvenilesPersonalS3 entity) {
        this.id3 = entity.getId3();
        this.idFicha = entity.getIdFicha();
        this.cargo = entity.getCargo();
        this.total = entity.getTotal();
        this.personalRequerido = entity.getPersonalRequerido();
        this.gestionesRealizadas = entity.getGestionesRealizadas();
        
        // Mapeo de los nuevos campos numéricos
        this.cantidadMujeres = entity.getCantidadMujeres();
        this.cantidadHombres = entity.getCantidadHombres();
        this.regimen728 = entity.getRegimen728();
        this.regimen1057 = entity.getRegimen1057();
        this.regimen276 = entity.getRegimen276();
        this.regimenLocacion = entity.getRegimenLocacion();

        // Mapeo de los campos de auditoría
        this.usuRegistro = entity.getUsuRegistro();
        this.fchRegistro = entity.getFchRegistro();
        this.usuActualiza = entity.getUsuActualiza();
        this.fchActualiza = entity.getFchActualiza();
    }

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

    // --- Getters y Setters ---

}
