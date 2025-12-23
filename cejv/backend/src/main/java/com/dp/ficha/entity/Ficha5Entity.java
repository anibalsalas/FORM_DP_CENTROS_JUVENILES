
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
@Table(name = "JUVENILES_FICHA_S5", schema = "SIGA")
public class Ficha5Entity {

    @Id
    @Column(name = "ID_FICHA_S5")
    private Long idFichas5;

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

    @Column(name = "ESTADO_S5", length = 1)
    private String estado_s5;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;

     @Column(name = "VALIDA_S5")
    private String valida_s5;


    @Column(name = "P5_1")
    private String p5_1;

    @Column(name = "P5_2")
    private String p5_2;

    @Column(name = "P5_2_1_ESPECIFICAR")
    private String p5_2_1_especificar;

    @Column(name = "P5_3")
    private String p5_3;

    @Column(name = "P5_3_1")
    private String p5_3_1;

    @Column(name = "P5_3_1_DETALLE")
    private String p5_3_1_detalle;

    @Column(name = "P5_4A")
    private String p5_4a;

    @Column(name = "P5_4B")
    private String p5_4b;

    @Column(name = "P5_4C")
    private String p5_4c;

    @Column(name = "P5_4D")
    private String p5_4d;

    @Column(name = "P5_4E")
    private String p5_4e;

    @Column(name = "P5_4F")
    private String p5_4f;

    @Column(name = "P5_4G")
    private String p5_4g;

    @Column(name = "P5_4H")
    private String p5_4h;

    @Column(name = "P5_4I")
    private String p5_4i;

    @Column(name = "P5_4I_DETALLE")
    private String p5_4i_detalle;

    @Column(name = "P5_5")
    private String p5_5;

    @Column(name = "P5_6")
    private String p5_6;

    @Column(name = "P5_7")
    private String p5_7;

    @Column(name = "P5_7_DETALLAR")
    private String p5_7_detallar;

    @Column(name = "P5_8_1")
    private String p5_8_1;

    @Column(name = "P5_8_1_CANTID")
    private Integer p5_8_1_cantid;

    @Column(name = "P5_8_1_ESTADO")
    private String p5_8_1_estado;

    @Column(name = "P5_8_1_INSUFI")
    private String p5_8_1_insufi;

    @Column(name = "P5_8_1_ADICIO")
    private Integer p5_8_1_adicio;

    @Column(name = "P5_8_1_DETALLE")
    private String p5_8_1_detalle;

    @Column(name = "P5_8_2")
    private String p5_8_2;

    @Column(name = "P5_8_2_CANTID")
    private Integer p5_8_2_cantid;

    @Column(name = "P5_8_2_ESTADO")
    private String p5_8_2_estado;

    @Column(name = "P5_8_2_INSUFI")
    private String p5_8_2_insufi;

    @Column(name = "P5_8_2_ADICIO")
    private Integer p5_8_2_adicio;

    @Column(name = "P5_8_2_DETALLE")
    private String p5_8_2_detalle;

    @Column(name = "P5_8_3")
    private String p5_8_3;

    @Column(name = "P5_8_3_CANTID")
    private Integer p5_8_3_cantid;

    @Column(name = "P5_8_3_ESTADO")
    private String p5_8_3_estado;

    @Column(name = "P5_8_3_INSUFI")
    private String p5_8_3_insufi;

    @Column(name = "P5_8_3_ADICIO")
    private Integer p5_8_3_adicio;

    @Column(name = "P5_8_3_DETALLE")
    private String p5_8_3_detalle;

    @Column(name = "P5_8_4")
    private String p5_8_4;

    @Column(name = "P5_8_4_CANTID")
    private Integer p5_8_4_cantid;

    @Column(name = "P5_8_4_ESTADO")
    private String p5_8_4_estado;

    @Column(name = "P5_8_4_INSUFI")
    private String p5_8_4_insufi;

    @Column(name = "P5_8_4_ADICIO")
    private Integer p5_8_4_adicio;

    @Column(name = "P5_8_4_DETALLE")
    private String p5_8_4_detalle;

    @Column(name = "P5_8_5")
    private String p5_8_5;

    @Column(name = "P5_8_5_CANTID")
    private Integer p5_8_5_cantid;

    @Column(name = "P5_8_5_ESTADO")
    private String p5_8_5_estado;

    @Column(name = "P5_8_5_INSUFI")
    private String p5_8_5_insufi;

    @Column(name = "P5_8_5_ADICIO")
    private Integer p5_8_5_adicio;

    @Column(name = "P5_8_5_DETALLE")
    private String p5_8_5_detalle;

    @Column(name = "P5_9_1")
    private String p5_9_1;

    @Column(name = "P5_9_1_CUENTA")
    private String p5_9_1_cuenta;

    @Column(name = "P5_9_1_GESTION")
    private String p5_9_1_gestion;

    @Column(name = "P5_9_2")
    private String p5_9_2;

    @Column(name = "P5_9_2_CUENTA")
    private String p5_9_2_cuenta;

    @Column(name = "P5_9_2_GESTION")
    private String p5_9_2_gestion;

    @Column(name = "P5_9_3")
    private String p5_9_3;

    @Column(name = "P5_9_3_CUENTA")
    private String p5_9_3_cuenta;

    @Column(name = "P5_9_3_GESTION")
    private String p5_9_3_gestion;

    @Column(name = "P5_9_4")
    private String p5_9_4;

    @Column(name = "P5_9_4_CUENTA")
    private String p5_9_4_cuenta;

    @Column(name = "P5_9_4_GESTION")
    private String p5_9_4_gestion;

    @Column(name = "P5_9_5")
    private String p5_9_5;

    @Column(name = "P5_9_5_CUENTA")
    private String p5_9_5_cuenta;

    @Column(name = "P5_9_5_GESTION")
    private String p5_9_5_gestion;

    @Column(name = "P5_9_6")
    private String p5_9_6;

    @Column(name = "P5_9_6_DETALLE")
    private String p5_9_6_detalle;

    @Column(name = "P5_9_6_CUENTA")
    private String p5_9_6_cuenta;

    @Column(name = "P5_9_6_GESTION")
    private String p5_9_6_gestion;

    @Column(name = "P5_10")
    private String p5_10;

    @Column(name = "P5_10_1")
    private String p5_10_1;

    @Column(name = "P5_10_1_ANIO")
    private Integer p5_10_1_anio;

    @Column(name = "P5_10_2_1")
    private String p5_10_2_1;

    @Column(name = "P5_10_2_2")
    private String p5_10_2_2;

    @Column(name = "P5_10_2_3")
    private String p5_10_2_3;

    @Column(name = "P5_10_2_4")
    private String p5_10_2_4;

    @Column(name = "P5_10_2_4_DETALLE")
    private String p5_10_2_4_detalle;

    @Column(name = "P5_11A")
    private String p5_11a;

    @Column(name = "P5_11A_CANTIDAD")
    private Integer p5_11a_cantidad;

    @Column(name = "P5_11A_ESTADO")
    private String p5_11a_estado;

    @Column(name = "P5_11A_INSUFICI")
    private String p5_11a_insufici;

    @Column(name = "P5_11A_ADICIONA")
    private Integer p5_11a_adiciona;

    @Column(name = "P5_11A_GESTION")
    private String p5_11a_gestion;

    @Column(name = "P5_11B")
    private String p5_11b;

    @Column(name = "P5_11B_CANTIDAD")
    private Integer p5_11b_cantidad;

    @Column(name = "P5_11B_ESTADO")
    private String p5_11b_estado;

    @Column(name = "P5_11B_INSUFICI")
    private String p5_11b_insufici;

    @Column(name = "P5_11B_ADICIONA")
    private Integer p5_11b_adiciona;

    @Column(name = "P5_11B_GESTION")
    private String p5_11b_gestion;

    @Column(name = "P5_11C")
    private String p5_11c;

    @Column(name = "P5_11C_CANTIDAD")
    private Integer p5_11c_cantidad;

    @Column(name = "P5_11C_ESTADO")
    private String p5_11c_estado;

    @Column(name = "P5_11C_INSUFICI")
    private String p5_11c_insufici;

    @Column(name = "P5_11C_ADICIONA")
    private Integer p5_11c_adiciona;

    @Column(name = "P5_11C_GESTION")
    private String p5_11c_gestion;

    @Column(name = "P5_11D")
    private String p5_11d;

    @Column(name = "P5_11D_CANTIDAD")
    private Integer p5_11d_cantidad;

    @Column(name = "P5_11D_ESTADO")
    private String p5_11d_estado;

    @Column(name = "P5_11D_INSUFICI")
    private String p5_11d_insufici;

    @Column(name = "P5_11D_ADICIONA")
    private Integer p5_11d_adiciona;

    @Column(name = "P5_11D_GESTION")
    private String p5_11d_gestion;

    @Column(name = "P5_11E")
    private String p5_11e;

    @Column(name = "P5_11E_CANTIDAD")
    private Integer p5_11e_cantidad;

    @Column(name = "P5_11E_ESTADO")
    private String p5_11e_estado;

    @Column(name = "P5_11E_INSUFICI")
    private String p5_11e_insufici;

    @Column(name = "P5_11E_ADICIONA")
    private Integer p5_11e_adiciona;

    @Column(name = "P5_11E_GESTION")
    private String p5_11e_gestion;

    @Column(name = "P5_11F")
    private String p5_11f;

    @Column(name = "P5_11F_CANTIDAD")
    private Integer p5_11f_cantidad;

    @Column(name = "P5_11F_ESTADO")
    private String p5_11f_estado;

    @Column(name = "P5_11F_INSUFICI")
    private String p5_11f_insufici;

    @Column(name = "P5_11F_ADICIONA")
    private Integer p5_11f_adiciona;

    @Column(name = "P5_11F_GESTION")
    private String p5_11f_gestion;

    @Column(name = "P5_11G")
    private String p5_11g;

    @Column(name = "P5_11G_CANTIDAD")
    private Integer p5_11g_cantidad;

    @Column(name = "P5_11G_ESTADO")
    private String p5_11g_estado;

    @Column(name = "P5_11G_INSUFICI")
    private String p5_11g_insufici;

    @Column(name = "P5_11G_ADICIONA")
    private Integer p5_11g_adiciona;

    @Column(name = "P5_11G_GESTION")
    private String p5_11g_gestion;

    @Column(name = "P5_11H")
    private String p5_11h;

    @Column(name = "P5_11H_CANTIDAD")
    private Integer p5_11h_cantidad;

    @Column(name = "P5_11H_ESTADO")
    private String p5_11h_estado;

    @Column(name = "P5_11H_INSUFICI")
    private String p5_11h_insufici;

    @Column(name = "P5_11H_ADICIONA")
    private Integer p5_11h_adiciona;

    @Column(name = "P5_11H_GESTION")
    private String p5_11h_gestion;

    @Column(name = "P5_12")
    private String p5_12;

    @Column(name = "P5_13A_TIENE")
    private String p5_13a_tiene;

    @Column(name = "P5_13A_SUFI")
    private String p5_13a_sufi;

    @Column(name = "P5_13A_GESTION")
    private String p5_13a_gestion;

    @Column(name = "P5_13B_TIENE")
    private String p5_13b_tiene;

    @Column(name = "P5_13B_SUFI")
    private String p5_13b_sufi;

    @Column(name = "P5_13B_GESTION")
    private String p5_13b_gestion;

    @Column(name = "P5_13C_TIENE")
    private String p5_13c_tiene;

    @Column(name = "P5_13C_SUFI")
    private String p5_13c_sufi;

    @Column(name = "P5_13C_GESTION")
    private String p5_13c_gestion;

    @Column(name = "P5_13D_TIENE")
    private String p5_13d_tiene;

    @Column(name = "P5_13D_SUFI")
    private String p5_13d_sufi;

    @Column(name = "P5_13D_GESTION")
    private String p5_13d_gestion;

    @Column(name = "P5_13E_TIENE")
    private String p5_13e_tiene;

    @Column(name = "P5_13E_SUFI")
    private String p5_13e_sufi;

    @Column(name = "P5_13E_GESTION")
    private String p5_13e_gestion;

    @Column(name = "P5_13F_TIENE")
    private String p5_13f_tiene;

    @Column(name = "P5_13F_SUFI")
    private String p5_13f_sufi;

    @Column(name = "P5_13F_GESTION")
    private String p5_13f_gestion;

    @Column(name = "P5_14A_ADOLESCENTE")
    private Integer p5_14a_adolescente;

    @Column(name = "P5_14A_ESTRATEGIA")
    private String p5_14a_estrategia;

    @Column(name = "P5_14A_AMBIENTE")
    private String p5_14a_ambiente;

    @Column(name = "P5_14A_MOTIVO")
    private String p5_14a_motivo;

    @Column(name = "P5_14B_ADOLESCENTE")
    private Integer p5_14b_adolescente;

    @Column(name = "P5_14B_ESTRATEGIA")
    private String p5_14b_estrategia;

    @Column(name = "P5_14B_AMBIENTE")
    private String p5_14b_ambiente;

    @Column(name = "P5_14B_MOTIVO")
    private String p5_14b_motivo;

    @Column(name = "P5_14C_ADOLESCENTE")
    private Integer p5_14c_adolescente;

    @Column(name = "P5_14C_ESTRATEGIA")
    private String p5_14c_estrategia;

    @Column(name = "P5_14C_AMBIENTE")
    private String p5_14c_ambiente;

    @Column(name = "P5_14C_MOTIVO")
    private String p5_14c_motivo;

    @Column(name = "P5_15A_17")
    private Integer p5_15a_17;

    @Column(name = "P5_15A_27")
    private Integer p5_15a_27;

    @Column(name = "P5_15A_TRATAMIENTO")
    private Integer p5_15a_tratamiento;

    @Column(name = "P5_15A_ACCIONES")
    private String p5_15a_acciones;

    @Column(name = "P5_15B_17")
    private Integer p5_15b_17;

    @Column(name = "P5_15B_27")
    private Integer p5_15b_27;

    @Column(name = "P5_15B_TRATAMIENTO")
    private Integer p5_15b_tratamiento;

    @Column(name = "P5_15B_ACCIONES")
    private String p5_15b_acciones;

    @Column(name = "P5_15C")
    private String p5_15c;

    @Column(name = "P5_15C_A1")
    private String p5_15c_a1;

    @Column(name = "P5_15C_A2")
    private String p5_15c_a2;

    @Column(name = "P5_15C_A3")
    private String p5_15c_a3;

    @Column(name = "P5_15C_A4")
    private String p5_15c_a4;

    @Column(name = "P5_15C_A4_DETALLE")
    private String p5_15c_a4_detalle;

    @Column(name = "P5_15C_B1")
    private String p5_15c_b1;

    @Column(name = "P5_15C_B2")
    private String p5_15c_b2;

    @Column(name = "P5_15C_B3")
    private String p5_15c_b3;

    @Column(name = "P5_15C_B3_DETALLE")
    private String p5_15c_b3_detalle;

    @Column(name = "P5_16")
    private String p5_16;

    @Column(name = "P5_16_1A")
    private String p5_16_1a;

    @Column(name = "P5_16_1B")
    private String p5_16_1b;

    @Column(name = "P5_16_1C")
    private String p5_16_1c;

    @Column(name = "P5_16_1D")
    private String p5_16_1d;

    @Column(name = "P5_16_1D_DETALLE")
    private String p5_16_1d_detalle;

    @Column(name = "P5_16_1E")
    private String p5_16_1e;

    @Column(name = "P5_17_A")
    private Integer p5_17_a;

    @Column(name = "P5_17_B")
    private Integer p5_17_b;

    @Column(name = "P5_17_C")
    private Integer p5_17_c;

    @Column(name = "P5_17_D")
    private Integer p5_17_d;

    @Column(name = "P5_17_E")
    private Integer p5_17_e;

    @Column(name = "P5_17_F")
    private Integer p5_17_f;

    @Column(name = "P5_17_TOTAL")
    private Integer p5_17_total;

    public Long getIdFichas5() {
        return idFichas5;
    }

    public void setIdFichas5(Long idFichas5) {
        this.idFichas5 = idFichas5;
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

    public String getEstado_s5() {
        return estado_s5;
    }

    public void setEstado_s5(String estado_s5) {
        this.estado_s5 = estado_s5;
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

    public String getValida_s5() {
        return valida_s5;
    }

    public void setValida_s5(String valida_s5) {
        this.valida_s5 = valida_s5;
    }

    public String getP5_1() {
        return p5_1;
    }

    public void setP5_1(String p5_1) {
        this.p5_1 = p5_1;
    }

    public String getP5_2() {
        return p5_2;
    }

    public void setP5_2(String p5_2) {
        this.p5_2 = p5_2;
    }

    public String getP5_2_1_especificar() {
        return p5_2_1_especificar;
    }

    public void setP5_2_1_especificar(String p5_2_1_especificar) {
        this.p5_2_1_especificar = p5_2_1_especificar;
    }

    public String getP5_3() {
        return p5_3;
    }

    public void setP5_3(String p5_3) {
        this.p5_3 = p5_3;
    }

    public String getP5_3_1() {
        return p5_3_1;
    }

    public void setP5_3_1(String p5_3_1) {
        this.p5_3_1 = p5_3_1;
    }

    public String getP5_3_1_detalle() {
        return p5_3_1_detalle;
    }

    public void setP5_3_1_detalle(String p5_3_1_detalle) {
        this.p5_3_1_detalle = p5_3_1_detalle;
    }

    public String getP5_4a() {
        return p5_4a;
    }

    public void setP5_4a(String p5_4a) {
        this.p5_4a = p5_4a;
    }

    public String getP5_4b() {
        return p5_4b;
    }

    public void setP5_4b(String p5_4b) {
        this.p5_4b = p5_4b;
    }

    public String getP5_4c() {
        return p5_4c;
    }

    public void setP5_4c(String p5_4c) {
        this.p5_4c = p5_4c;
    }

    public String getP5_4d() {
        return p5_4d;
    }

    public void setP5_4d(String p5_4d) {
        this.p5_4d = p5_4d;
    }

    public String getP5_4e() {
        return p5_4e;
    }

    public void setP5_4e(String p5_4e) {
        this.p5_4e = p5_4e;
    }

    public String getP5_4f() {
        return p5_4f;
    }

    public void setP5_4f(String p5_4f) {
        this.p5_4f = p5_4f;
    }

    public String getP5_4g() {
        return p5_4g;
    }

    public void setP5_4g(String p5_4g) {
        this.p5_4g = p5_4g;
    }

    public String getP5_4h() {
        return p5_4h;
    }

    public void setP5_4h(String p5_4h) {
        this.p5_4h = p5_4h;
    }

    public String getP5_4i() {
        return p5_4i;
    }

    public void setP5_4i(String p5_4i) {
        this.p5_4i = p5_4i;
    }

    public String getP5_4i_detalle() {
        return p5_4i_detalle;
    }

    public void setP5_4i_detalle(String p5_4i_detalle) {
        this.p5_4i_detalle = p5_4i_detalle;
    }

    public String getP5_5() {
        return p5_5;
    }

    public void setP5_5(String p5_5) {
        this.p5_5 = p5_5;
    }

    public String getP5_6() {
        return p5_6;
    }

    public void setP5_6(String p5_6) {
        this.p5_6 = p5_6;
    }

    public String getP5_7() {
        return p5_7;
    }

    public void setP5_7(String p5_7) {
        this.p5_7 = p5_7;
    }

    public String getP5_7_detallar() {
        return p5_7_detallar;
    }

    public void setP5_7_detallar(String p5_7_detallar) {
        this.p5_7_detallar = p5_7_detallar;
    }

    public String getP5_8_1() {
        return p5_8_1;
    }

    public void setP5_8_1(String p5_8_1) {
        this.p5_8_1 = p5_8_1;
    }

    public Integer getP5_8_1_cantid() {
        return p5_8_1_cantid;
    }

    public void setP5_8_1_cantid(Integer p5_8_1_cantid) {
        this.p5_8_1_cantid = p5_8_1_cantid;
    }

    public String getP5_8_1_estado() {
        return p5_8_1_estado;
    }

    public void setP5_8_1_estado(String p5_8_1_estado) {
        this.p5_8_1_estado = p5_8_1_estado;
    }

    public String getP5_8_1_insufi() {
        return p5_8_1_insufi;
    }

    public void setP5_8_1_insufi(String p5_8_1_insufi) {
        this.p5_8_1_insufi = p5_8_1_insufi;
    }

    public Integer getP5_8_1_adicio() {
        return p5_8_1_adicio;
    }

    public void setP5_8_1_adicio(Integer p5_8_1_adicio) {
        this.p5_8_1_adicio = p5_8_1_adicio;
    }

    public String getP5_8_1_detalle() {
        return p5_8_1_detalle;
    }

    public void setP5_8_1_detalle(String p5_8_1_detalle) {
        this.p5_8_1_detalle = p5_8_1_detalle;
    }

    public String getP5_8_2() {
        return p5_8_2;
    }

    public void setP5_8_2(String p5_8_2) {
        this.p5_8_2 = p5_8_2;
    }

    public Integer getP5_8_2_cantid() {
        return p5_8_2_cantid;
    }

    public void setP5_8_2_cantid(Integer p5_8_2_cantid) {
        this.p5_8_2_cantid = p5_8_2_cantid;
    }

    public String getP5_8_2_estado() {
        return p5_8_2_estado;
    }

    public void setP5_8_2_estado(String p5_8_2_estado) {
        this.p5_8_2_estado = p5_8_2_estado;
    }

    public String getP5_8_2_insufi() {
        return p5_8_2_insufi;
    }

    public void setP5_8_2_insufi(String p5_8_2_insufi) {
        this.p5_8_2_insufi = p5_8_2_insufi;
    }

    public Integer getP5_8_2_adicio() {
        return p5_8_2_adicio;
    }

    public void setP5_8_2_adicio(Integer p5_8_2_adicio) {
        this.p5_8_2_adicio = p5_8_2_adicio;
    }

    public String getP5_8_2_detalle() {
        return p5_8_2_detalle;
    }

    public void setP5_8_2_detalle(String p5_8_2_detalle) {
        this.p5_8_2_detalle = p5_8_2_detalle;
    }

    public String getP5_8_3() {
        return p5_8_3;
    }

    public void setP5_8_3(String p5_8_3) {
        this.p5_8_3 = p5_8_3;
    }

    public Integer getP5_8_3_cantid() {
        return p5_8_3_cantid;
    }

    public void setP5_8_3_cantid(Integer p5_8_3_cantid) {
        this.p5_8_3_cantid = p5_8_3_cantid;
    }

    public String getP5_8_3_estado() {
        return p5_8_3_estado;
    }

    public void setP5_8_3_estado(String p5_8_3_estado) {
        this.p5_8_3_estado = p5_8_3_estado;
    }

    public String getP5_8_3_insufi() {
        return p5_8_3_insufi;
    }

    public void setP5_8_3_insufi(String p5_8_3_insufi) {
        this.p5_8_3_insufi = p5_8_3_insufi;
    }

    public Integer getP5_8_3_adicio() {
        return p5_8_3_adicio;
    }

    public void setP5_8_3_adicio(Integer p5_8_3_adicio) {
        this.p5_8_3_adicio = p5_8_3_adicio;
    }

    public String getP5_8_3_detalle() {
        return p5_8_3_detalle;
    }

    public void setP5_8_3_detalle(String p5_8_3_detalle) {
        this.p5_8_3_detalle = p5_8_3_detalle;
    }

    public String getP5_8_4() {
        return p5_8_4;
    }

    public void setP5_8_4(String p5_8_4) {
        this.p5_8_4 = p5_8_4;
    }

    public Integer getP5_8_4_cantid() {
        return p5_8_4_cantid;
    }

    public void setP5_8_4_cantid(Integer p5_8_4_cantid) {
        this.p5_8_4_cantid = p5_8_4_cantid;
    }

    public String getP5_8_4_estado() {
        return p5_8_4_estado;
    }

    public void setP5_8_4_estado(String p5_8_4_estado) {
        this.p5_8_4_estado = p5_8_4_estado;
    }

    public String getP5_8_4_insufi() {
        return p5_8_4_insufi;
    }

    public void setP5_8_4_insufi(String p5_8_4_insufi) {
        this.p5_8_4_insufi = p5_8_4_insufi;
    }

    public Integer getP5_8_4_adicio() {
        return p5_8_4_adicio;
    }

    public void setP5_8_4_adicio(Integer p5_8_4_adicio) {
        this.p5_8_4_adicio = p5_8_4_adicio;
    }

    public String getP5_8_4_detalle() {
        return p5_8_4_detalle;
    }

    public void setP5_8_4_detalle(String p5_8_4_detalle) {
        this.p5_8_4_detalle = p5_8_4_detalle;
    }

    public String getP5_8_5() {
        return p5_8_5;
    }

    public void setP5_8_5(String p5_8_5) {
        this.p5_8_5 = p5_8_5;
    }

    public Integer getP5_8_5_cantid() {
        return p5_8_5_cantid;
    }

    public void setP5_8_5_cantid(Integer p5_8_5_cantid) {
        this.p5_8_5_cantid = p5_8_5_cantid;
    }

    public String getP5_8_5_estado() {
        return p5_8_5_estado;
    }

    public void setP5_8_5_estado(String p5_8_5_estado) {
        this.p5_8_5_estado = p5_8_5_estado;
    }

    public String getP5_8_5_insufi() {
        return p5_8_5_insufi;
    }

    public void setP5_8_5_insufi(String p5_8_5_insufi) {
        this.p5_8_5_insufi = p5_8_5_insufi;
    }

    public Integer getP5_8_5_adicio() {
        return p5_8_5_adicio;
    }

    public void setP5_8_5_adicio(Integer p5_8_5_adicio) {
        this.p5_8_5_adicio = p5_8_5_adicio;
    }

    public String getP5_8_5_detalle() {
        return p5_8_5_detalle;
    }

    public void setP5_8_5_detalle(String p5_8_5_detalle) {
        this.p5_8_5_detalle = p5_8_5_detalle;
    }

    public String getP5_9_1() {
        return p5_9_1;
    }

    public void setP5_9_1(String p5_9_1) {
        this.p5_9_1 = p5_9_1;
    }

    public String getP5_9_1_cuenta() {
        return p5_9_1_cuenta;
    }

    public void setP5_9_1_cuenta(String p5_9_1_cuenta) {
        this.p5_9_1_cuenta = p5_9_1_cuenta;
    }

    public String getP5_9_1_gestion() {
        return p5_9_1_gestion;
    }

    public void setP5_9_1_gestion(String p5_9_1_gestion) {
        this.p5_9_1_gestion = p5_9_1_gestion;
    }

    public String getP5_9_2() {
        return p5_9_2;
    }

    public void setP5_9_2(String p5_9_2) {
        this.p5_9_2 = p5_9_2;
    }

    public String getP5_9_2_cuenta() {
        return p5_9_2_cuenta;
    }

    public void setP5_9_2_cuenta(String p5_9_2_cuenta) {
        this.p5_9_2_cuenta = p5_9_2_cuenta;
    }

    public String getP5_9_2_gestion() {
        return p5_9_2_gestion;
    }

    public void setP5_9_2_gestion(String p5_9_2_gestion) {
        this.p5_9_2_gestion = p5_9_2_gestion;
    }

    public String getP5_9_3() {
        return p5_9_3;
    }

    public void setP5_9_3(String p5_9_3) {
        this.p5_9_3 = p5_9_3;
    }

    public String getP5_9_3_cuenta() {
        return p5_9_3_cuenta;
    }

    public void setP5_9_3_cuenta(String p5_9_3_cuenta) {
        this.p5_9_3_cuenta = p5_9_3_cuenta;
    }

    public String getP5_9_3_gestion() {
        return p5_9_3_gestion;
    }

    public void setP5_9_3_gestion(String p5_9_3_gestion) {
        this.p5_9_3_gestion = p5_9_3_gestion;
    }

    public String getP5_9_4() {
        return p5_9_4;
    }

    public void setP5_9_4(String p5_9_4) {
        this.p5_9_4 = p5_9_4;
    }

    public String getP5_9_4_cuenta() {
        return p5_9_4_cuenta;
    }

    public void setP5_9_4_cuenta(String p5_9_4_cuenta) {
        this.p5_9_4_cuenta = p5_9_4_cuenta;
    }

    public String getP5_9_4_gestion() {
        return p5_9_4_gestion;
    }

    public void setP5_9_4_gestion(String p5_9_4_gestion) {
        this.p5_9_4_gestion = p5_9_4_gestion;
    }

    public String getP5_9_5() {
        return p5_9_5;
    }

    public void setP5_9_5(String p5_9_5) {
        this.p5_9_5 = p5_9_5;
    }

    public String getP5_9_5_cuenta() {
        return p5_9_5_cuenta;
    }

    public void setP5_9_5_cuenta(String p5_9_5_cuenta) {
        this.p5_9_5_cuenta = p5_9_5_cuenta;
    }

    public String getP5_9_5_gestion() {
        return p5_9_5_gestion;
    }

    public void setP5_9_5_gestion(String p5_9_5_gestion) {
        this.p5_9_5_gestion = p5_9_5_gestion;
    }

    public String getP5_9_6() {
        return p5_9_6;
    }

    public void setP5_9_6(String p5_9_6) {
        this.p5_9_6 = p5_9_6;
    }

    public String getP5_9_6_detalle() {
        return p5_9_6_detalle;
    }

    public void setP5_9_6_detalle(String p5_9_6_detalle) {
        this.p5_9_6_detalle = p5_9_6_detalle;
    }

    public String getP5_9_6_cuenta() {
        return p5_9_6_cuenta;
    }

    public void setP5_9_6_cuenta(String p5_9_6_cuenta) {
        this.p5_9_6_cuenta = p5_9_6_cuenta;
    }

    public String getP5_9_6_gestion() {
        return p5_9_6_gestion;
    }

    public void setP5_9_6_gestion(String p5_9_6_gestion) {
        this.p5_9_6_gestion = p5_9_6_gestion;
    }

    public String getP5_10() {
        return p5_10;
    }

    public void setP5_10(String p5_10) {
        this.p5_10 = p5_10;
    }

    public String getP5_10_1() {
        return p5_10_1;
    }

    public void setP5_10_1(String p5_10_1) {
        this.p5_10_1 = p5_10_1;
    }

    public Integer getP5_10_1_anio() {
        return p5_10_1_anio;
    }

    public void setP5_10_1_anio(Integer p5_10_1_anio) {
        this.p5_10_1_anio = p5_10_1_anio;
    }

    public String getP5_10_2_1() {
        return p5_10_2_1;
    }

    public void setP5_10_2_1(String p5_10_2_1) {
        this.p5_10_2_1 = p5_10_2_1;
    }

    public String getP5_10_2_2() {
        return p5_10_2_2;
    }

    public void setP5_10_2_2(String p5_10_2_2) {
        this.p5_10_2_2 = p5_10_2_2;
    }

    public String getP5_10_2_3() {
        return p5_10_2_3;
    }

    public void setP5_10_2_3(String p5_10_2_3) {
        this.p5_10_2_3 = p5_10_2_3;
    }

    public String getP5_10_2_4() {
        return p5_10_2_4;
    }

    public void setP5_10_2_4(String p5_10_2_4) {
        this.p5_10_2_4 = p5_10_2_4;
    }

    public String getP5_10_2_4_detalle() {
        return p5_10_2_4_detalle;
    }

    public void setP5_10_2_4_detalle(String p5_10_2_4_detalle) {
        this.p5_10_2_4_detalle = p5_10_2_4_detalle;
    }

    public String getP5_11a() {
        return p5_11a;
    }

    public void setP5_11a(String p5_11a) {
        this.p5_11a = p5_11a;
    }

    public Integer getP5_11a_cantidad() {
        return p5_11a_cantidad;
    }

    public void setP5_11a_cantidad(Integer p5_11a_cantidad) {
        this.p5_11a_cantidad = p5_11a_cantidad;
    }

    public String getP5_11a_estado() {
        return p5_11a_estado;
    }

    public void setP5_11a_estado(String p5_11a_estado) {
        this.p5_11a_estado = p5_11a_estado;
    }

    public String getP5_11a_insufici() {
        return p5_11a_insufici;
    }

    public void setP5_11a_insufici(String p5_11a_insufici) {
        this.p5_11a_insufici = p5_11a_insufici;
    }

    public Integer getP5_11a_adiciona() {
        return p5_11a_adiciona;
    }

    public void setP5_11a_adiciona(Integer p5_11a_adiciona) {
        this.p5_11a_adiciona = p5_11a_adiciona;
    }

    public String getP5_11a_gestion() {
        return p5_11a_gestion;
    }

    public void setP5_11a_gestion(String p5_11a_gestion) {
        this.p5_11a_gestion = p5_11a_gestion;
    }

    public String getP5_11b() {
        return p5_11b;
    }

    public void setP5_11b(String p5_11b) {
        this.p5_11b = p5_11b;
    }

    public Integer getP5_11b_cantidad() {
        return p5_11b_cantidad;
    }

    public void setP5_11b_cantidad(Integer p5_11b_cantidad) {
        this.p5_11b_cantidad = p5_11b_cantidad;
    }

    public String getP5_11b_estado() {
        return p5_11b_estado;
    }

    public void setP5_11b_estado(String p5_11b_estado) {
        this.p5_11b_estado = p5_11b_estado;
    }

    public String getP5_11b_insufici() {
        return p5_11b_insufici;
    }

    public void setP5_11b_insufici(String p5_11b_insufici) {
        this.p5_11b_insufici = p5_11b_insufici;
    }

    public Integer getP5_11b_adiciona() {
        return p5_11b_adiciona;
    }

    public void setP5_11b_adiciona(Integer p5_11b_adiciona) {
        this.p5_11b_adiciona = p5_11b_adiciona;
    }

    public String getP5_11b_gestion() {
        return p5_11b_gestion;
    }

    public void setP5_11b_gestion(String p5_11b_gestion) {
        this.p5_11b_gestion = p5_11b_gestion;
    }

    public String getP5_11c() {
        return p5_11c;
    }

    public void setP5_11c(String p5_11c) {
        this.p5_11c = p5_11c;
    }

    public Integer getP5_11c_cantidad() {
        return p5_11c_cantidad;
    }

    public void setP5_11c_cantidad(Integer p5_11c_cantidad) {
        this.p5_11c_cantidad = p5_11c_cantidad;
    }

    public String getP5_11c_estado() {
        return p5_11c_estado;
    }

    public void setP5_11c_estado(String p5_11c_estado) {
        this.p5_11c_estado = p5_11c_estado;
    }

    public String getP5_11c_insufici() {
        return p5_11c_insufici;
    }

    public void setP5_11c_insufici(String p5_11c_insufici) {
        this.p5_11c_insufici = p5_11c_insufici;
    }

    public Integer getP5_11c_adiciona() {
        return p5_11c_adiciona;
    }

    public void setP5_11c_adiciona(Integer p5_11c_adiciona) {
        this.p5_11c_adiciona = p5_11c_adiciona;
    }

    public String getP5_11c_gestion() {
        return p5_11c_gestion;
    }

    public void setP5_11c_gestion(String p5_11c_gestion) {
        this.p5_11c_gestion = p5_11c_gestion;
    }

    public String getP5_11d() {
        return p5_11d;
    }

    public void setP5_11d(String p5_11d) {
        this.p5_11d = p5_11d;
    }

    public Integer getP5_11d_cantidad() {
        return p5_11d_cantidad;
    }

    public void setP5_11d_cantidad(Integer p5_11d_cantidad) {
        this.p5_11d_cantidad = p5_11d_cantidad;
    }

    public String getP5_11d_estado() {
        return p5_11d_estado;
    }

    public void setP5_11d_estado(String p5_11d_estado) {
        this.p5_11d_estado = p5_11d_estado;
    }

    public String getP5_11d_insufici() {
        return p5_11d_insufici;
    }

    public void setP5_11d_insufici(String p5_11d_insufici) {
        this.p5_11d_insufici = p5_11d_insufici;
    }

    public Integer getP5_11d_adiciona() {
        return p5_11d_adiciona;
    }

    public void setP5_11d_adiciona(Integer p5_11d_adiciona) {
        this.p5_11d_adiciona = p5_11d_adiciona;
    }

    public String getP5_11d_gestion() {
        return p5_11d_gestion;
    }

    public void setP5_11d_gestion(String p5_11d_gestion) {
        this.p5_11d_gestion = p5_11d_gestion;
    }

    public String getP5_11e() {
        return p5_11e;
    }

    public void setP5_11e(String p5_11e) {
        this.p5_11e = p5_11e;
    }

    public Integer getP5_11e_cantidad() {
        return p5_11e_cantidad;
    }

    public void setP5_11e_cantidad(Integer p5_11e_cantidad) {
        this.p5_11e_cantidad = p5_11e_cantidad;
    }

    public String getP5_11e_estado() {
        return p5_11e_estado;
    }

    public void setP5_11e_estado(String p5_11e_estado) {
        this.p5_11e_estado = p5_11e_estado;
    }

    public String getP5_11e_insufici() {
        return p5_11e_insufici;
    }

    public void setP5_11e_insufici(String p5_11e_insufici) {
        this.p5_11e_insufici = p5_11e_insufici;
    }

    public Integer getP5_11e_adiciona() {
        return p5_11e_adiciona;
    }

    public void setP5_11e_adiciona(Integer p5_11e_adiciona) {
        this.p5_11e_adiciona = p5_11e_adiciona;
    }

    public String getP5_11e_gestion() {
        return p5_11e_gestion;
    }

    public void setP5_11e_gestion(String p5_11e_gestion) {
        this.p5_11e_gestion = p5_11e_gestion;
    }

    public String getP5_11f() {
        return p5_11f;
    }

    public void setP5_11f(String p5_11f) {
        this.p5_11f = p5_11f;
    }

    public Integer getP5_11f_cantidad() {
        return p5_11f_cantidad;
    }

    public void setP5_11f_cantidad(Integer p5_11f_cantidad) {
        this.p5_11f_cantidad = p5_11f_cantidad;
    }

    public String getP5_11f_estado() {
        return p5_11f_estado;
    }

    public void setP5_11f_estado(String p5_11f_estado) {
        this.p5_11f_estado = p5_11f_estado;
    }

    public String getP5_11f_insufici() {
        return p5_11f_insufici;
    }

    public void setP5_11f_insufici(String p5_11f_insufici) {
        this.p5_11f_insufici = p5_11f_insufici;
    }

    public Integer getP5_11f_adiciona() {
        return p5_11f_adiciona;
    }

    public void setP5_11f_adiciona(Integer p5_11f_adiciona) {
        this.p5_11f_adiciona = p5_11f_adiciona;
    }

    public String getP5_11f_gestion() {
        return p5_11f_gestion;
    }

    public void setP5_11f_gestion(String p5_11f_gestion) {
        this.p5_11f_gestion = p5_11f_gestion;
    }

    public String getP5_11g() {
        return p5_11g;
    }

    public void setP5_11g(String p5_11g) {
        this.p5_11g = p5_11g;
    }

    public Integer getP5_11g_cantidad() {
        return p5_11g_cantidad;
    }

    public void setP5_11g_cantidad(Integer p5_11g_cantidad) {
        this.p5_11g_cantidad = p5_11g_cantidad;
    }

    public String getP5_11g_estado() {
        return p5_11g_estado;
    }

    public void setP5_11g_estado(String p5_11g_estado) {
        this.p5_11g_estado = p5_11g_estado;
    }

    public String getP5_11g_insufici() {
        return p5_11g_insufici;
    }

    public void setP5_11g_insufici(String p5_11g_insufici) {
        this.p5_11g_insufici = p5_11g_insufici;
    }

    public Integer getP5_11g_adiciona() {
        return p5_11g_adiciona;
    }

    public void setP5_11g_adiciona(Integer p5_11g_adiciona) {
        this.p5_11g_adiciona = p5_11g_adiciona;
    }

    public String getP5_11g_gestion() {
        return p5_11g_gestion;
    }

    public void setP5_11g_gestion(String p5_11g_gestion) {
        this.p5_11g_gestion = p5_11g_gestion;
    }

    public String getP5_11h() {
        return p5_11h;
    }

    public void setP5_11h(String p5_11h) {
        this.p5_11h = p5_11h;
    }

    public Integer getP5_11h_cantidad() {
        return p5_11h_cantidad;
    }

    public void setP5_11h_cantidad(Integer p5_11h_cantidad) {
        this.p5_11h_cantidad = p5_11h_cantidad;
    }

    public String getP5_11h_estado() {
        return p5_11h_estado;
    }

    public void setP5_11h_estado(String p5_11h_estado) {
        this.p5_11h_estado = p5_11h_estado;
    }

    public String getP5_11h_insufici() {
        return p5_11h_insufici;
    }

    public void setP5_11h_insufici(String p5_11h_insufici) {
        this.p5_11h_insufici = p5_11h_insufici;
    }

    public Integer getP5_11h_adiciona() {
        return p5_11h_adiciona;
    }

    public void setP5_11h_adiciona(Integer p5_11h_adiciona) {
        this.p5_11h_adiciona = p5_11h_adiciona;
    }

    public String getP5_11h_gestion() {
        return p5_11h_gestion;
    }

    public void setP5_11h_gestion(String p5_11h_gestion) {
        this.p5_11h_gestion = p5_11h_gestion;
    }

    public String getP5_12() {
        return p5_12;
    }

    public void setP5_12(String p5_12) {
        this.p5_12 = p5_12;
    }

    public String getP5_13a_tiene() {
        return p5_13a_tiene;
    }

    public void setP5_13a_tiene(String p5_13a_tiene) {
        this.p5_13a_tiene = p5_13a_tiene;
    }

    public String getP5_13a_sufi() {
        return p5_13a_sufi;
    }

    public void setP5_13a_sufi(String p5_13a_sufi) {
        this.p5_13a_sufi = p5_13a_sufi;
    }

    public String getP5_13a_gestion() {
        return p5_13a_gestion;
    }

    public void setP5_13a_gestion(String p5_13a_gestion) {
        this.p5_13a_gestion = p5_13a_gestion;
    }

    public String getP5_13b_tiene() {
        return p5_13b_tiene;
    }

    public void setP5_13b_tiene(String p5_13b_tiene) {
        this.p5_13b_tiene = p5_13b_tiene;
    }

    public String getP5_13b_sufi() {
        return p5_13b_sufi;
    }

    public void setP5_13b_sufi(String p5_13b_sufi) {
        this.p5_13b_sufi = p5_13b_sufi;
    }

    public String getP5_13b_gestion() {
        return p5_13b_gestion;
    }

    public void setP5_13b_gestion(String p5_13b_gestion) {
        this.p5_13b_gestion = p5_13b_gestion;
    }

    public String getP5_13c_tiene() {
        return p5_13c_tiene;
    }

    public void setP5_13c_tiene(String p5_13c_tiene) {
        this.p5_13c_tiene = p5_13c_tiene;
    }

    public String getP5_13c_sufi() {
        return p5_13c_sufi;
    }

    public void setP5_13c_sufi(String p5_13c_sufi) {
        this.p5_13c_sufi = p5_13c_sufi;
    }

    public String getP5_13c_gestion() {
        return p5_13c_gestion;
    }

    public void setP5_13c_gestion(String p5_13c_gestion) {
        this.p5_13c_gestion = p5_13c_gestion;
    }

    public String getP5_13d_tiene() {
        return p5_13d_tiene;
    }

    public void setP5_13d_tiene(String p5_13d_tiene) {
        this.p5_13d_tiene = p5_13d_tiene;
    }

    public String getP5_13d_sufi() {
        return p5_13d_sufi;
    }

    public void setP5_13d_sufi(String p5_13d_sufi) {
        this.p5_13d_sufi = p5_13d_sufi;
    }

    public String getP5_13d_gestion() {
        return p5_13d_gestion;
    }

    public void setP5_13d_gestion(String p5_13d_gestion) {
        this.p5_13d_gestion = p5_13d_gestion;
    }

    public String getP5_13e_tiene() {
        return p5_13e_tiene;
    }

    public void setP5_13e_tiene(String p5_13e_tiene) {
        this.p5_13e_tiene = p5_13e_tiene;
    }

    public String getP5_13e_sufi() {
        return p5_13e_sufi;
    }

    public void setP5_13e_sufi(String p5_13e_sufi) {
        this.p5_13e_sufi = p5_13e_sufi;
    }

    public String getP5_13e_gestion() {
        return p5_13e_gestion;
    }

    public void setP5_13e_gestion(String p5_13e_gestion) {
        this.p5_13e_gestion = p5_13e_gestion;
    }

    public String getP5_13f_tiene() {
        return p5_13f_tiene;
    }

    public void setP5_13f_tiene(String p5_13f_tiene) {
        this.p5_13f_tiene = p5_13f_tiene;
    }

    public String getP5_13f_sufi() {
        return p5_13f_sufi;
    }

    public void setP5_13f_sufi(String p5_13f_sufi) {
        this.p5_13f_sufi = p5_13f_sufi;
    }

    public String getP5_13f_gestion() {
        return p5_13f_gestion;
    }

    public void setP5_13f_gestion(String p5_13f_gestion) {
        this.p5_13f_gestion = p5_13f_gestion;
    }

    public Integer getP5_14a_adolescente() {
        return p5_14a_adolescente;
    }

    public void setP5_14a_adolescente(Integer p5_14a_adolescente) {
        this.p5_14a_adolescente = p5_14a_adolescente;
    }

    public String getP5_14a_estrategia() {
        return p5_14a_estrategia;
    }

    public void setP5_14a_estrategia(String p5_14a_estrategia) {
        this.p5_14a_estrategia = p5_14a_estrategia;
    }

    public String getP5_14a_ambiente() {
        return p5_14a_ambiente;
    }

    public void setP5_14a_ambiente(String p5_14a_ambiente) {
        this.p5_14a_ambiente = p5_14a_ambiente;
    }

    public String getP5_14a_motivo() {
        return p5_14a_motivo;
    }

    public void setP5_14a_motivo(String p5_14a_motivo) {
        this.p5_14a_motivo = p5_14a_motivo;
    }

    public Integer getP5_14b_adolescente() {
        return p5_14b_adolescente;
    }

    public void setP5_14b_adolescente(Integer p5_14b_adolescente) {
        this.p5_14b_adolescente = p5_14b_adolescente;
    }

    public String getP5_14b_estrategia() {
        return p5_14b_estrategia;
    }

    public void setP5_14b_estrategia(String p5_14b_estrategia) {
        this.p5_14b_estrategia = p5_14b_estrategia;
    }

    public String getP5_14b_ambiente() {
        return p5_14b_ambiente;
    }

    public void setP5_14b_ambiente(String p5_14b_ambiente) {
        this.p5_14b_ambiente = p5_14b_ambiente;
    }

    public String getP5_14b_motivo() {
        return p5_14b_motivo;
    }

    public void setP5_14b_motivo(String p5_14b_motivo) {
        this.p5_14b_motivo = p5_14b_motivo;
    }

    public Integer getP5_14c_adolescente() {
        return p5_14c_adolescente;
    }

    public void setP5_14c_adolescente(Integer p5_14c_adolescente) {
        this.p5_14c_adolescente = p5_14c_adolescente;
    }

    public String getP5_14c_estrategia() {
        return p5_14c_estrategia;
    }

    public void setP5_14c_estrategia(String p5_14c_estrategia) {
        this.p5_14c_estrategia = p5_14c_estrategia;
    }

    public String getP5_14c_ambiente() {
        return p5_14c_ambiente;
    }

    public void setP5_14c_ambiente(String p5_14c_ambiente) {
        this.p5_14c_ambiente = p5_14c_ambiente;
    }

    public String getP5_14c_motivo() {
        return p5_14c_motivo;
    }

    public void setP5_14c_motivo(String p5_14c_motivo) {
        this.p5_14c_motivo = p5_14c_motivo;
    }

    public Integer getP5_15a_17() {
        return p5_15a_17;
    }

    public void setP5_15a_17(Integer p5_15a_17) {
        this.p5_15a_17 = p5_15a_17;
    }

    public Integer getP5_15a_27() {
        return p5_15a_27;
    }

    public void setP5_15a_27(Integer p5_15a_27) {
        this.p5_15a_27 = p5_15a_27;
    }

    public Integer getP5_15a_tratamiento() {
        return p5_15a_tratamiento;
    }

    public void setP5_15a_tratamiento(Integer p5_15a_tratamiento) {
        this.p5_15a_tratamiento = p5_15a_tratamiento;
    }

    public String getP5_15a_acciones() {
        return p5_15a_acciones;
    }

    public void setP5_15a_acciones(String p5_15a_acciones) {
        this.p5_15a_acciones = p5_15a_acciones;
    }

    public Integer getP5_15b_17() {
        return p5_15b_17;
    }

    public void setP5_15b_17(Integer p5_15b_17) {
        this.p5_15b_17 = p5_15b_17;
    }

    public Integer getP5_15b_27() {
        return p5_15b_27;
    }

    public void setP5_15b_27(Integer p5_15b_27) {
        this.p5_15b_27 = p5_15b_27;
    }

    public Integer getP5_15b_tratamiento() {
        return p5_15b_tratamiento;
    }

    public void setP5_15b_tratamiento(Integer p5_15b_tratamiento) {
        this.p5_15b_tratamiento = p5_15b_tratamiento;
    }

    public String getP5_15b_acciones() {
        return p5_15b_acciones;
    }

    public void setP5_15b_acciones(String p5_15b_acciones) {
        this.p5_15b_acciones = p5_15b_acciones;
    }

    public String getP5_15c() {
        return p5_15c;
    }

    public void setP5_15c(String p5_15c) {
        this.p5_15c = p5_15c;
    }

    public String getP5_15c_a1() {
        return p5_15c_a1;
    }

    public void setP5_15c_a1(String p5_15c_a1) {
        this.p5_15c_a1 = p5_15c_a1;
    }

    public String getP5_15c_a2() {
        return p5_15c_a2;
    }

    public void setP5_15c_a2(String p5_15c_a2) {
        this.p5_15c_a2 = p5_15c_a2;
    }

    public String getP5_15c_a3() {
        return p5_15c_a3;
    }

    public void setP5_15c_a3(String p5_15c_a3) {
        this.p5_15c_a3 = p5_15c_a3;
    }

    public String getP5_15c_a4() {
        return p5_15c_a4;
    }

    public void setP5_15c_a4(String p5_15c_a4) {
        this.p5_15c_a4 = p5_15c_a4;
    }

    public String getP5_15c_a4_detalle() {
        return p5_15c_a4_detalle;
    }

    public void setP5_15c_a4_detalle(String p5_15c_a4_detalle) {
        this.p5_15c_a4_detalle = p5_15c_a4_detalle;
    }

    public String getP5_15c_b1() {
        return p5_15c_b1;
    }

    public void setP5_15c_b1(String p5_15c_b1) {
        this.p5_15c_b1 = p5_15c_b1;
    }

    public String getP5_15c_b2() {
        return p5_15c_b2;
    }

    public void setP5_15c_b2(String p5_15c_b2) {
        this.p5_15c_b2 = p5_15c_b2;
    }

    public String getP5_15c_b3() {
        return p5_15c_b3;
    }

    public void setP5_15c_b3(String p5_15c_b3) {
        this.p5_15c_b3 = p5_15c_b3;
    }

    public String getP5_15c_b3_detalle() {
        return p5_15c_b3_detalle;
    }

    public void setP5_15c_b3_detalle(String p5_15c_b3_detalle) {
        this.p5_15c_b3_detalle = p5_15c_b3_detalle;
    }

    public String getP5_16() {
        return p5_16;
    }

    public void setP5_16(String p5_16) {
        this.p5_16 = p5_16;
    }

    public String getP5_16_1a() {
        return p5_16_1a;
    }

    public void setP5_16_1a(String p5_16_1a) {
        this.p5_16_1a = p5_16_1a;
    }

    public String getP5_16_1b() {
        return p5_16_1b;
    }

    public void setP5_16_1b(String p5_16_1b) {
        this.p5_16_1b = p5_16_1b;
    }

    public String getP5_16_1c() {
        return p5_16_1c;
    }

    public void setP5_16_1c(String p5_16_1c) {
        this.p5_16_1c = p5_16_1c;
    }

    public String getP5_16_1d() {
        return p5_16_1d;
    }

    public void setP5_16_1d(String p5_16_1d) {
        this.p5_16_1d = p5_16_1d;
    }

    public String getP5_16_1d_detalle() {
        return p5_16_1d_detalle;
    }

    public void setP5_16_1d_detalle(String p5_16_1d_detalle) {
        this.p5_16_1d_detalle = p5_16_1d_detalle;
    }

    public String getP5_16_1e() {
        return p5_16_1e;
    }

    public void setP5_16_1e(String p5_16_1e) {
        this.p5_16_1e = p5_16_1e;
    }

    public Integer getP5_17_a() {
        return p5_17_a;
    }

    public void setP5_17_a(Integer p5_17_a) {
        this.p5_17_a = p5_17_a;
    }

    public Integer getP5_17_b() {
        return p5_17_b;
    }

    public void setP5_17_b(Integer p5_17_b) {
        this.p5_17_b = p5_17_b;
    }

    public Integer getP5_17_c() {
        return p5_17_c;
    }

    public void setP5_17_c(Integer p5_17_c) {
        this.p5_17_c = p5_17_c;
    }

    public Integer getP5_17_d() {
        return p5_17_d;
    }

    public void setP5_17_d(Integer p5_17_d) {
        this.p5_17_d = p5_17_d;
    }

    public Integer getP5_17_e() {
        return p5_17_e;
    }

    public void setP5_17_e(Integer p5_17_e) {
        this.p5_17_e = p5_17_e;
    }

    public Integer getP5_17_f() {
        return p5_17_f;
    }

    public void setP5_17_f(Integer p5_17_f) {
        this.p5_17_f = p5_17_f;
    }

    public Integer getP5_17_total() {
        return p5_17_total;
    }

    public void setP5_17_total(Integer p5_17_total) {
        this.p5_17_total = p5_17_total;
    }

  

    
        
}
