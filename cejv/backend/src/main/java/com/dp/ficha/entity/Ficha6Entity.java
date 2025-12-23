
package com.dp.ficha.entity;

import java.time.LocalDate;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;


@Entity
@Table(name = "JUVENILES_FICHA_S6", schema = "SIGA")
public class Ficha6Entity {

    @Id
    @Column(name = "ID_FICHA_S6")
    private Long idFichas6;

    @Column(name = "ID_FICHA")
    private Long idFicha;

    @Column(name = "USU_REGISTRO", length = 18)
    private String usuRegistro;


    @Column(name = "FCH_REGISTRO")
    @Temporal(TemporalType.TIMESTAMP)
    private Date fchRegistro;

    @Column(name = "USU_ACTUALIZA", length = 18)
    private String usuActualiza;

    @Column(name = "FCH_ACTUALIZA")
    @Temporal(TemporalType.TIMESTAMP)
    private Date fchActualiza;

    @Column(name = "ESTADO_S6", length = 1)
    private String estado_s6;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;

     @Column(name = "VALIDA_S6")
    private String valida_s6;
    //
     @Column(name = "P6_1", length = 1)
    private String p6_1;

    @Column(name = "P6_2", length = 1)
    private String p6_2;

    @Column(name = "P6_2_1A_DIARIA", length = 1)
    private String p6_2_1a_diaria;

    @Column(name = "P6_2_1A_SEMANA", length = 1)
    private String p6_2_1a_semana;

    @Column(name = "P6_2_1A_QUINCE", length = 1)
    private String p6_2_1a_quince;

    @Column(name = "P6_2_1A_MENSUAL", length = 1)
    private String p6_2_1a_mensual;

    @Column(name = "P6_2_1A_OTRA", length = 1)
    private String p6_2_1a_otra;

    @Column(name = "P6_2_1A_OTRA_DETALLE", length = 1)
    private String p6_2_1a_otra_detalle;

    @Column(name = "P6_2_1A_SUFI", length = 1)
    private String p6_2_1a_sufi;

    @Column(name = "P6_2_1B_DIARIA", length = 1)
    private String p6_2_1b_diaria;

    @Column(name = "P6_2_1B_SEMANA", length = 1)
    private String p6_2_1b_semana;

    @Column(name = "P6_2_1B_QUINCE", length = 1)
    private String p6_2_1b_quince;

    @Column(name = "P6_2_1B_MENSUAL", length = 1)
    private String p6_2_1b_mensual;

    @Column(name = "P6_2_1B_OTRA", length = 1)
    private String p6_2_1b_otra;

    @Column(name = "P6_2_1B_OTRA_DETALLE", length = 1)
    private String p6_2_1b_otra_detalle;

    @Column(name = "P6_2_1B_SUFI", length = 1)
    private String p6_2_1b_sufi;

    @Column(name = "P6_2_1C_DIARIA", length = 1)
    private String p6_2_1c_diaria;

    @Column(name = "P6_2_1C_SEMANA", length = 1)
    private String p6_2_1c_semana;

    @Column(name = "P6_2_1C_QUINCE", length = 1)
    private String p6_2_1c_quince;

    @Column(name = "P6_2_1C_MENSUAL", length = 1)
    private String p6_2_1c_mensual;

    @Column(name = "P6_2_1C_OTRA", length = 1)
    private String p6_2_1c_otra;

    @Column(name = "P6_2_1C_OTRA_DETALLE", length = 1)
    private String p6_2_1c_otra_detalle;

    @Column(name = "P6_2_1C_SUFI", length = 1)
    private String p6_2_1c_sufi;

    @Column(name = "P6_2_1D_DIARIA", length = 1)
    private String p6_2_1d_diaria;

    @Column(name = "P6_2_1D_SEMANA", length = 1)
    private String p6_2_1d_semana;

    @Column(name = "P6_2_1D_QUINCE", length = 1)
    private String p6_2_1d_quince;

    @Column(name = "P6_2_1D_MENSUAL", length = 1)
    private String p6_2_1d_mensual;

    @Column(name = "P6_2_1D_OTRA", length = 1)
    private String p6_2_1d_otra;

    @Column(name = "P6_2_1D_OTRA_DETALLE", length = 1)
    private String p6_2_1d_otra_detalle;

    @Column(name = "P6_2_1D_SUFI", length = 1)
    private String p6_2_1d_sufi;

    @Column(name = "P6_2_1E_DIARIA", length = 1)
    private String p6_2_1e_diaria;

    @Column(name = "P6_2_1E_SEMANA", length = 1)
    private String p6_2_1e_semana;

    @Column(name = "P6_2_1E_QUINCE", length = 1)
    private String p6_2_1e_quince;

    @Column(name = "P6_2_1E_MENSUAL", length = 1)
    private String p6_2_1e_mensual;

    @Column(name = "P6_2_1E_OTRA", length = 1)
    private String p6_2_1e_otra;

    @Column(name = "P6_2_1E_OTRA_DETALLE", length = 1)
    private String p6_2_1e_otra_detalle;

    @Column(name = "P6_2_1E_SUFI", length = 1)
    private String p6_2_1e_sufi;

    @Column(name = "P6_2_1F_DIARIA", length = 1)
    private String p6_2_1f_diaria;

    @Column(name = "P6_2_1F_SEMANA", length = 1)
    private String p6_2_1f_semana;

    @Column(name = "P6_2_1F_QUINCE", length = 1)
    private String p6_2_1f_quince;

    @Column(name = "P6_2_1F_MENSUAL", length = 1)
    private String p6_2_1f_mensual;

    @Column(name = "P6_2_1F_OTRA", length = 1)
    private String p6_2_1f_otra;

    @Column(name = "P6_2_1F_OTRA_DETALLE", length = 1)
    private String p6_2_1f_otra_detalle;

    @Column(name = "P6_2_1F_SUFI", length = 1)
    private String p6_2_1f_sufi;

    @Column(name = "P6_2_1G_DIARIA", length = 1)
    private String p6_2_1g_diaria;

    @Column(name = "P6_2_1G_SEMANA", length = 1)
    private String p6_2_1g_semana;

    @Column(name = "P6_2_1G_QUINCE", length = 1)
    private String p6_2_1g_quince;

    @Column(name = "P6_2_1G_MENSUAL", length = 1)
    private String p6_2_1g_mensual;

    @Column(name = "P6_2_1G_OTRA", length = 1)
    private String p6_2_1g_otra;

    @Column(name = "P6_2_1G_OTRA_DETALLE", length = 1)
    private String p6_2_1g_otra_detalle;

    @Column(name = "P6_2_1G_SUFI", length = 1)
    private String p6_2_1g_sufi;

    @Column(name = "P6_2_1A_FREQ", length = 1)
    private String p6_2_1a_freq;

    @Column(name = "P6_2_1B_FREQ", length = 1)
    private String p6_2_1b_freq;

    @Column(name = "P6_2_1C_FREQ", length = 1)
    private String p6_2_1c_freq;

    @Column(name = "P6_2_1E_FREQ", length = 1)
    private String p6_2_1e_freq;

    @Column(name = "P6_2_1F_FREQ", length = 1)
    private String p6_2_1f_freq;

    @Column(name = "P6_2_1G_FREQ", length = 1)
   private String p6_2_1g_freq;

    @Column(name = "P6_3", length = 1)
    private String p6_3;

    @Column(name = "P6_4_1", length = 1)
    private String p6_4_1;

    @Column(name = "P6_4_2", length = 1)
    private String p6_4_2;

    @Column(name = "P6_4_3", length = 1)
    private String p6_4_3;

    @Column(name = "P6_4_OBSERVACIONES", length = 1)
    private String p6_4_observaciones;

    @Column(name = "P6_5_1_DIARIA")
    private Long p6_5_1_diaria;

    @Column(name = "P6_5_1_24X24")
    private Long p6_5_1_24x24;

    @Column(name = "P6_5_1_24X48")
    private Long p6_5_1_24x48;

    @Column(name = "P6_5_1_OTROS")
    private Long p6_5_1_otros;

    @Column(name = "P6_5_2_DIARIA")
    private Long p6_5_2_diaria;

    @Column(name = "P6_5_2_24X24")
    private Long p6_5_2_24x24;

    @Column(name = "P6_5_2_24X48")
    private Long p6_5_2_24x48;

    @Column(name = "P6_5_2_OTROS")
    private Long p6_5_2_otros;

    @Column(name = "P6_5_3_DIARIA")
    private Long p6_5_3_diaria;

    @Column(name = "P6_5_3_24X24")
    private Long p6_5_3_24x24;

    @Column(name = "P6_5_3_24X48")
    private Long p6_5_3_24x48;

    @Column(name = "P6_5_3_OTROS")
    private Long p6_5_3_otros;

    @Column(name = "P6_6", length = 1)
    private String p6_6;

    @Column(name = "P6_7_1", length = 1)
    private String p6_7_1;

    @Column(name = "P6_7_2", length = 1)
    private String p6_7_2;

    @Column(name = "P6_7_3", length = 1)
    private String p6_7_3;

    @Column(name = "P6_7_4", length = 1)
    private String p6_7_4;

    @Column(name = "P6_7_4_DETALLE", length = 1010)
    private String p6_7_4_detalle;

    public Long getIdFichas6() {
        return idFichas6;
    }

    public void setIdFichas6(Long idFichas6) {
        this.idFichas6 = idFichas6;
    }

    public Long getIdFicha() {
        return idFicha;
    }

    public void setIdFicha(Long idFicha) {
        this.idFicha = idFicha;
    }

    public String getUsuRegistro() {
        return usuRegistro;
    }

    public void setUsuRegistro(String usuRegistro) {
        this.usuRegistro = usuRegistro;
    }

    public Date getFchRegistro() {
        return fchRegistro;
    }

    public void setFchRegistro(Date fchRegistro) {
        this.fchRegistro = fchRegistro;
    }

    public String getUsuActualiza() {
        return usuActualiza;
    }

    public void setUsuActualiza(String usuActualiza) {
        this.usuActualiza = usuActualiza;
    }

    public Date getFchActualiza() {
        return fchActualiza;
    }

    public void setFchActualiza(Date fchActualiza) {
        this.fchActualiza = fchActualiza;
    }

    public String getEstado_s6() {
        return estado_s6;
    }

    public void setEstado_s6(String estado_s6) {
        this.estado_s6 = estado_s6;
    }

    public String getUsuValida() {
        return usuValida;
    }

    public void setUsuValida(String usuValida) {
        this.usuValida = usuValida;
    }

    public LocalDate getFchValida() {
        return fchValida;
    }

    public void setFchValida(LocalDate fchValida) {
        this.fchValida = fchValida;
    }

    public String getValida_s6() {
        return valida_s6;
    }

    public void setValida_s6(String valida_s6) {
        this.valida_s6 = valida_s6;
    }

    public String getP6_1() {
        return p6_1;
    }

    public void setP6_1(String p6_1) {
        this.p6_1 = p6_1;
    }

    public String getP6_2() {
        return p6_2;
    }

    public void setP6_2(String p6_2) {
        this.p6_2 = p6_2;
    }

    public String getP6_2_1a_diaria() {
        return p6_2_1a_diaria;
    }

    public void setP6_2_1a_diaria(String p6_2_1a_diaria) {
        this.p6_2_1a_diaria = p6_2_1a_diaria;
    }

    public String getP6_2_1a_semana() {
        return p6_2_1a_semana;
    }

    public void setP6_2_1a_semana(String p6_2_1a_semana) {
        this.p6_2_1a_semana = p6_2_1a_semana;
    }

    public String getP6_2_1a_quince() {
        return p6_2_1a_quince;
    }

    public void setP6_2_1a_quince(String p6_2_1a_quince) {
        this.p6_2_1a_quince = p6_2_1a_quince;
    }

    public String getP6_2_1a_mensual() {
        return p6_2_1a_mensual;
    }

    public void setP6_2_1a_mensual(String p6_2_1a_mensual) {
        this.p6_2_1a_mensual = p6_2_1a_mensual;
    }

    public String getP6_2_1a_otra() {
        return p6_2_1a_otra;
    }

    public void setP6_2_1a_otra(String p6_2_1a_otra) {
        this.p6_2_1a_otra = p6_2_1a_otra;
    }

    public String getP6_2_1a_otra_detalle() {
        return p6_2_1a_otra_detalle;
    }

    public void setP6_2_1a_otra_detalle(String p6_2_1a_otra_detalle) {
        this.p6_2_1a_otra_detalle = p6_2_1a_otra_detalle;
    }

    public String getP6_2_1a_sufi() {
        return p6_2_1a_sufi;
    }

    public void setP6_2_1a_sufi(String p6_2_1a_sufi) {
        this.p6_2_1a_sufi = p6_2_1a_sufi;
    }

    public String getP6_2_1b_diaria() {
        return p6_2_1b_diaria;
    }

    public void setP6_2_1b_diaria(String p6_2_1b_diaria) {
        this.p6_2_1b_diaria = p6_2_1b_diaria;
    }

    public String getP6_2_1b_semana() {
        return p6_2_1b_semana;
    }

    public void setP6_2_1b_semana(String p6_2_1b_semana) {
        this.p6_2_1b_semana = p6_2_1b_semana;
    }

    public String getP6_2_1b_quince() {
        return p6_2_1b_quince;
    }

    public void setP6_2_1b_quince(String p6_2_1b_quince) {
        this.p6_2_1b_quince = p6_2_1b_quince;
    }

    public String getP6_2_1b_mensual() {
        return p6_2_1b_mensual;
    }

    public void setP6_2_1b_mensual(String p6_2_1b_mensual) {
        this.p6_2_1b_mensual = p6_2_1b_mensual;
    }

    public String getP6_2_1b_otra() {
        return p6_2_1b_otra;
    }

    public void setP6_2_1b_otra(String p6_2_1b_otra) {
        this.p6_2_1b_otra = p6_2_1b_otra;
    }

    public String getP6_2_1b_otra_detalle() {
        return p6_2_1b_otra_detalle;
    }

    public void setP6_2_1b_otra_detalle(String p6_2_1b_otra_detalle) {
        this.p6_2_1b_otra_detalle = p6_2_1b_otra_detalle;
    }

    public String getP6_2_1b_sufi() {
        return p6_2_1b_sufi;
    }

    public void setP6_2_1b_sufi(String p6_2_1b_sufi) {
        this.p6_2_1b_sufi = p6_2_1b_sufi;
    }

    public String getP6_2_1c_diaria() {
        return p6_2_1c_diaria;
    }

    public void setP6_2_1c_diaria(String p6_2_1c_diaria) {
        this.p6_2_1c_diaria = p6_2_1c_diaria;
    }

    public String getP6_2_1c_semana() {
        return p6_2_1c_semana;
    }

    public void setP6_2_1c_semana(String p6_2_1c_semana) {
        this.p6_2_1c_semana = p6_2_1c_semana;
    }

    public String getP6_2_1c_quince() {
        return p6_2_1c_quince;
    }

    public void setP6_2_1c_quince(String p6_2_1c_quince) {
        this.p6_2_1c_quince = p6_2_1c_quince;
    }

    public String getP6_2_1c_mensual() {
        return p6_2_1c_mensual;
    }

    public void setP6_2_1c_mensual(String p6_2_1c_mensual) {
        this.p6_2_1c_mensual = p6_2_1c_mensual;
    }

    public String getP6_2_1c_otra() {
        return p6_2_1c_otra;
    }

    public void setP6_2_1c_otra(String p6_2_1c_otra) {
        this.p6_2_1c_otra = p6_2_1c_otra;
    }

    public String getP6_2_1c_otra_detalle() {
        return p6_2_1c_otra_detalle;
    }

    public void setP6_2_1c_otra_detalle(String p6_2_1c_otra_detalle) {
        this.p6_2_1c_otra_detalle = p6_2_1c_otra_detalle;
    }

    public String getP6_2_1c_sufi() {
        return p6_2_1c_sufi;
    }

    public void setP6_2_1c_sufi(String p6_2_1c_sufi) {
        this.p6_2_1c_sufi = p6_2_1c_sufi;
    }

    public String getP6_2_1d_diaria() {
        return p6_2_1d_diaria;
    }

    public void setP6_2_1d_diaria(String p6_2_1d_diaria) {
        this.p6_2_1d_diaria = p6_2_1d_diaria;
    }

    public String getP6_2_1d_semana() {
        return p6_2_1d_semana;
    }

    public void setP6_2_1d_semana(String p6_2_1d_semana) {
        this.p6_2_1d_semana = p6_2_1d_semana;
    }

    public String getP6_2_1d_quince() {
        return p6_2_1d_quince;
    }

    public void setP6_2_1d_quince(String p6_2_1d_quince) {
        this.p6_2_1d_quince = p6_2_1d_quince;
    }

    public String getP6_2_1d_mensual() {
        return p6_2_1d_mensual;
    }

    public void setP6_2_1d_mensual(String p6_2_1d_mensual) {
        this.p6_2_1d_mensual = p6_2_1d_mensual;
    }

    public String getP6_2_1d_otra() {
        return p6_2_1d_otra;
    }

    public void setP6_2_1d_otra(String p6_2_1d_otra) {
        this.p6_2_1d_otra = p6_2_1d_otra;
    }

    public String getP6_2_1d_otra_detalle() {
        return p6_2_1d_otra_detalle;
    }

    public void setP6_2_1d_otra_detalle(String p6_2_1d_otra_detalle) {
        this.p6_2_1d_otra_detalle = p6_2_1d_otra_detalle;
    }

    public String getP6_2_1d_sufi() {
        return p6_2_1d_sufi;
    }

    public void setP6_2_1d_sufi(String p6_2_1d_sufi) {
        this.p6_2_1d_sufi = p6_2_1d_sufi;
    }

    public String getP6_2_1e_diaria() {
        return p6_2_1e_diaria;
    }

    public void setP6_2_1e_diaria(String p6_2_1e_diaria) {
        this.p6_2_1e_diaria = p6_2_1e_diaria;
    }

    public String getP6_2_1e_semana() {
        return p6_2_1e_semana;
    }

    public void setP6_2_1e_semana(String p6_2_1e_semana) {
        this.p6_2_1e_semana = p6_2_1e_semana;
    }

    public String getP6_2_1e_quince() {
        return p6_2_1e_quince;
    }

    public void setP6_2_1e_quince(String p6_2_1e_quince) {
        this.p6_2_1e_quince = p6_2_1e_quince;
    }

    public String getP6_2_1e_mensual() {
        return p6_2_1e_mensual;
    }

    public void setP6_2_1e_mensual(String p6_2_1e_mensual) {
        this.p6_2_1e_mensual = p6_2_1e_mensual;
    }

    public String getP6_2_1e_otra() {
        return p6_2_1e_otra;
    }

    public void setP6_2_1e_otra(String p6_2_1e_otra) {
        this.p6_2_1e_otra = p6_2_1e_otra;
    }

    public String getP6_2_1e_otra_detalle() {
        return p6_2_1e_otra_detalle;
    }

    public void setP6_2_1e_otra_detalle(String p6_2_1e_otra_detalle) {
        this.p6_2_1e_otra_detalle = p6_2_1e_otra_detalle;
    }

    public String getP6_2_1e_sufi() {
        return p6_2_1e_sufi;
    }

    public void setP6_2_1e_sufi(String p6_2_1e_sufi) {
        this.p6_2_1e_sufi = p6_2_1e_sufi;
    }

    public String getP6_2_1f_diaria() {
        return p6_2_1f_diaria;
    }

    public void setP6_2_1f_diaria(String p6_2_1f_diaria) {
        this.p6_2_1f_diaria = p6_2_1f_diaria;
    }

    public String getP6_2_1f_semana() {
        return p6_2_1f_semana;
    }

    public void setP6_2_1f_semana(String p6_2_1f_semana) {
        this.p6_2_1f_semana = p6_2_1f_semana;
    }

    public String getP6_2_1f_quince() {
        return p6_2_1f_quince;
    }

    public void setP6_2_1f_quince(String p6_2_1f_quince) {
        this.p6_2_1f_quince = p6_2_1f_quince;
    }

    public String getP6_2_1f_mensual() {
        return p6_2_1f_mensual;
    }

    public void setP6_2_1f_mensual(String p6_2_1f_mensual) {
        this.p6_2_1f_mensual = p6_2_1f_mensual;
    }

    public String getP6_2_1f_otra() {
        return p6_2_1f_otra;
    }

    public void setP6_2_1f_otra(String p6_2_1f_otra) {
        this.p6_2_1f_otra = p6_2_1f_otra;
    }

    public String getP6_2_1f_otra_detalle() {
        return p6_2_1f_otra_detalle;
    }

    public void setP6_2_1f_otra_detalle(String p6_2_1f_otra_detalle) {
        this.p6_2_1f_otra_detalle = p6_2_1f_otra_detalle;
    }

    public String getP6_2_1f_sufi() {
        return p6_2_1f_sufi;
    }

    public void setP6_2_1f_sufi(String p6_2_1f_sufi) {
        this.p6_2_1f_sufi = p6_2_1f_sufi;
    }

    public String getP6_2_1g_diaria() {
        return p6_2_1g_diaria;
    }

    public void setP6_2_1g_diaria(String p6_2_1g_diaria) {
        this.p6_2_1g_diaria = p6_2_1g_diaria;
    }

    public String getP6_2_1g_semana() {
        return p6_2_1g_semana;
    }

    public void setP6_2_1g_semana(String p6_2_1g_semana) {
        this.p6_2_1g_semana = p6_2_1g_semana;
    }

    public String getP6_2_1g_quince() {
        return p6_2_1g_quince;
    }

    public void setP6_2_1g_quince(String p6_2_1g_quince) {
        this.p6_2_1g_quince = p6_2_1g_quince;
    }

    public String getP6_2_1g_mensual() {
        return p6_2_1g_mensual;
    }

    public void setP6_2_1g_mensual(String p6_2_1g_mensual) {
        this.p6_2_1g_mensual = p6_2_1g_mensual;
    }

    public String getP6_2_1g_otra() {
        return p6_2_1g_otra;
    }

    public void setP6_2_1g_otra(String p6_2_1g_otra) {
        this.p6_2_1g_otra = p6_2_1g_otra;
    }

    public String getP6_2_1g_otra_detalle() {
        return p6_2_1g_otra_detalle;
    }

    public void setP6_2_1g_otra_detalle(String p6_2_1g_otra_detalle) {
        this.p6_2_1g_otra_detalle = p6_2_1g_otra_detalle;
    }

    public String getP6_2_1g_sufi() {
        return p6_2_1g_sufi;
    }

    public void setP6_2_1g_sufi(String p6_2_1g_sufi) {
        this.p6_2_1g_sufi = p6_2_1g_sufi;
    }

    public String getP6_2_1a_freq() {
        return p6_2_1a_freq;
    }

    public void setP6_2_1a_freq(String p6_2_1a_freq) {
        this.p6_2_1a_freq = p6_2_1a_freq;
    }

    public String getP6_2_1b_freq() {
        return p6_2_1b_freq;
    }

    public void setP6_2_1b_freq(String p6_2_1b_freq) {
        this.p6_2_1b_freq = p6_2_1b_freq;
    }

    public String getP6_2_1c_freq() {
        return p6_2_1c_freq;
    }

    public void setP6_2_1c_freq(String p6_2_1c_freq) {
        this.p6_2_1c_freq = p6_2_1c_freq;
    }

    public String getP6_2_1e_freq() {
        return p6_2_1e_freq;
    }

    public void setP6_2_1e_freq(String p6_2_1e_freq) {
        this.p6_2_1e_freq = p6_2_1e_freq;
    }

    public String getP6_2_1f_freq() {
        return p6_2_1f_freq;
    }

    public void setP6_2_1f_freq(String p6_2_1f_freq) {
        this.p6_2_1f_freq = p6_2_1f_freq;
    }

    public String getP6_2_1g_freq() {
        return p6_2_1g_freq;
    }

    public void setP6_2_1g_freq(String p6_2_1g_freq) {
        this.p6_2_1g_freq = p6_2_1g_freq;
    }

    public String getP6_3() {
        return p6_3;
    }

    public void setP6_3(String p6_3) {
        this.p6_3 = p6_3;
    }

    public String getP6_4_1() {
        return p6_4_1;
    }

    public void setP6_4_1(String p6_4_1) {
        this.p6_4_1 = p6_4_1;
    }

    public String getP6_4_2() {
        return p6_4_2;
    }

    public void setP6_4_2(String p6_4_2) {
        this.p6_4_2 = p6_4_2;
    }

    public String getP6_4_3() {
        return p6_4_3;
    }

    public void setP6_4_3(String p6_4_3) {
        this.p6_4_3 = p6_4_3;
    }

    public String getP6_4_observaciones() {
        return p6_4_observaciones;
    }

    public void setP6_4_observaciones(String p6_4_observaciones) {
        this.p6_4_observaciones = p6_4_observaciones;
    }

    public Long getP6_5_1_diaria() {
        return p6_5_1_diaria;
    }

    public void setP6_5_1_diaria(Long p6_5_1_diaria) {
        this.p6_5_1_diaria = p6_5_1_diaria;
    }

    public Long getP6_5_1_24x24() {
        return p6_5_1_24x24;
    }

    public void setP6_5_1_24x24(Long p6_5_1_24x24) {
        this.p6_5_1_24x24 = p6_5_1_24x24;
    }

    public Long getP6_5_1_24x48() {
        return p6_5_1_24x48;
    }

    public void setP6_5_1_24x48(Long p6_5_1_24x48) {
        this.p6_5_1_24x48 = p6_5_1_24x48;
    }

    public Long getP6_5_1_otros() {
        return p6_5_1_otros;
    }

    public void setP6_5_1_otros(Long p6_5_1_otros) {
        this.p6_5_1_otros = p6_5_1_otros;
    }

    public Long getP6_5_2_diaria() {
        return p6_5_2_diaria;
    }

    public void setP6_5_2_diaria(Long p6_5_2_diaria) {
        this.p6_5_2_diaria = p6_5_2_diaria;
    }

    public Long getP6_5_2_24x24() {
        return p6_5_2_24x24;
    }

    public void setP6_5_2_24x24(Long p6_5_2_24x24) {
        this.p6_5_2_24x24 = p6_5_2_24x24;
    }

    public Long getP6_5_2_24x48() {
        return p6_5_2_24x48;
    }

    public void setP6_5_2_24x48(Long p6_5_2_24x48) {
        this.p6_5_2_24x48 = p6_5_2_24x48;
    }

    public Long getP6_5_2_otros() {
        return p6_5_2_otros;
    }

    public void setP6_5_2_otros(Long p6_5_2_otros) {
        this.p6_5_2_otros = p6_5_2_otros;
    }

    public Long getP6_5_3_diaria() {
        return p6_5_3_diaria;
    }

    public void setP6_5_3_diaria(Long p6_5_3_diaria) {
        this.p6_5_3_diaria = p6_5_3_diaria;
    }

    public Long getP6_5_3_24x24() {
        return p6_5_3_24x24;
    }

    public void setP6_5_3_24x24(Long p6_5_3_24x24) {
        this.p6_5_3_24x24 = p6_5_3_24x24;
    }

    public Long getP6_5_3_24x48() {
        return p6_5_3_24x48;
    }

    public void setP6_5_3_24x48(Long p6_5_3_24x48) {
        this.p6_5_3_24x48 = p6_5_3_24x48;
    }

    public Long getP6_5_3_otros() {
        return p6_5_3_otros;
    }

    public void setP6_5_3_otros(Long p6_5_3_otros) {
        this.p6_5_3_otros = p6_5_3_otros;
    }

    public String getP6_6() {
        return p6_6;
    }

    public void setP6_6(String p6_6) {
        this.p6_6 = p6_6;
    }

    public String getP6_7_1() {
        return p6_7_1;
    }

    public void setP6_7_1(String p6_7_1) {
        this.p6_7_1 = p6_7_1;
    }

    public String getP6_7_2() {
        return p6_7_2;
    }

    public void setP6_7_2(String p6_7_2) {
        this.p6_7_2 = p6_7_2;
    }

    public String getP6_7_3() {
        return p6_7_3;
    }

    public void setP6_7_3(String p6_7_3) {
        this.p6_7_3 = p6_7_3;
    }

    public String getP6_7_4() {
        return p6_7_4;
    }

    public void setP6_7_4(String p6_7_4) {
        this.p6_7_4 = p6_7_4;
    }

    public String getP6_7_4_detalle() {
        return p6_7_4_detalle;
    }

    public void setP6_7_4_detalle(String p6_7_4_detalle) {
        this.p6_7_4_detalle = p6_7_4_detalle;
    }

   
    
    
}
