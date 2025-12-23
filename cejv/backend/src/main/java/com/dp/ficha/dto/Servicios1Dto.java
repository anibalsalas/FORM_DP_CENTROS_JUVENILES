package com.dp.ficha.dto;

import java.time.LocalDate;

import com.dp.ficha.entity.ServiciosEntity1;

/**
 * DTO (Data Transfer Object) para la entidad ServiciosEntity1.
 * Se utiliza para transferir datos de servicios higiénicos de forma segura
 * entre el backend y el frontend.
 */
public class Servicios1Dto {

    private Long id29;
    private Long idFicha;
     private Long idTerreno;
    private String terrenoCodigo;
    private String edifica;
    private String p1;
    private String p2;
    private String p3;
    private Long p4;
    private String p5;
    private String p6;
    private String p7;
    private Long p8;
    private String p9;
    private String usuRegistro;
    private LocalDate fchRegistro;
    private String usuActualiza;
    private LocalDate fchActualiza;

    /**
     * Constructor vacío.
     * Requerido por frameworks como Jackson para la deserialización de JSON.
     */
    public Servicios1Dto() {
    }

    /**
     * Constructor de mapeo desde la Entidad.
     * Transforma un objeto de la base de datos (Entity) a un objeto de transferencia (DTO).
     * @param entity La entidad ServiciosEntity1 a mapear.
     */
    public Servicios1Dto(ServiciosEntity1 entity) {
        this.id29 = entity.getId29();
        this.idFicha = entity.getIdFicha();
        this.idTerreno = entity.getIdTerreno();
        this.terrenoCodigo = entity.getTerrenoCodigo();
        this.edifica = entity.getEdifica();
        this.p1 = entity.getP1();
        this.p2 = entity.getP2();
        this.p3 = entity.getP3();
        this.p4 = entity.getP4();
        this.p5 = entity.getP5();
        this.p6 = entity.getP6();
        this.p7 = entity.getP7();
        this.p8 = entity.getP8();
        this.p9 = entity.getP9();
        this.usuRegistro = entity.getUsuRegistro();
        this.fchRegistro = entity.getFchRegistro();
        this.usuActualiza = entity.getUsuActualiza();
        this.fchActualiza = entity.getFchActualiza();
    }

    public Long getId29() {
        return id29;
    }

    public void setId2_9(Long id29) {
        this.id29 = id29;
    }

    public Long getIdFicha() {
        return idFicha;
    }

    public void setIdFicha(Long idFicha) {
        this.idFicha = idFicha;
    }

    public Long getIdTerreno() {
        return idTerreno;
    }

    public void setIdTerreno(Long idTerreno) {
        this.idTerreno = idTerreno;
    }

    public String getTerrenoCodigo() {
        return terrenoCodigo;
    }

    public void setTerrenoCodigo(String terrenoCodigo) {
        this.terrenoCodigo = terrenoCodigo;
    }

    public String getEdifica() {
        return edifica;
    }

    public void setEdifica(String edifica) {
        this.edifica = edifica;
    }

    public String getP1() {
        return p1;
    }

    public void setP1(String p1) {
        this.p1 = p1;
    }

    public String getP2() {
        return p2;
    }

    public void setP2(String p2) {
        this.p2 = p2;
    }

    public String getP3() {
        return p3;
    }

    public void setP3(String p3) {
        this.p3 = p3;
    }

    public Long getP4() {
        return p4;
    }

    public void setP4(Long p4) {
        this.p4 = p4;
    }

    public String getP5() {
        return p5;
    }

    public void setP5(String p5) {
        this.p5 = p5;
    }

    public String getP6() {
        return p6;
    }

    public void setP6(String p6) {
        this.p6 = p6;
    }

    public String getP7() {
        return p7;
    }

    public void setP7(String p7) {
        this.p7 = p7;
    }

    public Long getP8() {
        return p8;
    }

    public void setP8(Long p8) {
        this.p8 = p8;
    }

    public String getP9() {
        return p9;
    }

    public void setP9(String p9) {
        this.p9 = p9;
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