
package com.dp.ficha.entity;

import java.time.LocalDate;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;


@Entity
@Table(name = "JUVENILES_FICHA_S1", schema = "SIGA")
public class Ficha1Entity {

    @Id
    @Column(name = "ID_FICHA_S1")
    private Long idFichas1;

    @Column(name = "ID_FICHA")
    private Long idFicha;

    @Column(name = "USU_REGISTRO", length = 18)
    private String usuRegistro;

    @Column(name = "FCH_REGISTRO")
    @Temporal(TemporalType.TIMESTAMP)
    private Date fchRegistro;

    @Column(name = "FCH_ACTUALIZA")
    @Temporal(TemporalType.TIMESTAMP)
    private Date fchActualiza;

    @Column(name = "USU_ACTUALIZA", length = 18)
    private String usuActualiza;

    
    @Column(name = "ESTADO_S1", length = 1)
    private String estado_s1;

    @Column(name = "VALIDA_S1", length = 1)
    private String valida_s1;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;


    // --- Campos de la tabla P1.1 ---
    @Column(name = "P1_1_14_A") private Integer p1_1_14_a;
    @Column(name = "P1_1_14_B") private Integer p1_1_14_b;
    @Column(name = "P1_1_TOTAL_14") private Integer p1_1_total_14;

    @Column(name = "P1_1_15_A") private Integer p1_1_15_a;
    @Column(name = "P1_1_15_B") private Integer p1_1_15_b;
    @Column(name = "P1_1_TOTAL_15") private Integer p1_1_total_15;

    @Column(name = "P1_1_16_A") private Integer p1_1_16_a;
    @Column(name = "P1_1_16_B") private Integer p1_1_16_b;
    @Column(name = "P1_1_TOTAL_16") private Integer p1_1_total_16;

    @Column(name = "P1_1_17_A") private Integer p1_1_17_a;
    @Column(name = "P1_1_17_B") private Integer p1_1_17_b;
    @Column(name = "P1_1_TOTAL_17") private Integer p1_1_total_17;

    @Column(name = "P1_1_18_A") private Integer p1_1_18_a;
    @Column(name = "P1_1_18_B") private Integer p1_1_18_b;
    @Column(name = "P1_1_TOTAL_18") private Integer p1_1_total_18;

    @Column(name = "P1_1_19_A") private Integer p1_1_19_a;
    @Column(name = "P1_1_19_B") private Integer p1_1_19_b;
    @Column(name = "P1_1_TOTAL_19") private Integer p1_1_total_19;

    @Column(name = "P1_1_20_A") private Integer p1_1_20_a;
    @Column(name = "P1_1_20_B") private Integer p1_1_20_b;
    @Column(name = "P1_1_TOTAL_20") private Integer p1_1_total_20;

    @Column(name = "P1_1_21_A") private Integer p1_1_21_a;
    @Column(name = "P1_1_21_B") private Integer p1_1_21_b;
    @Column(name = "P1_1_TOTAL_21") private Integer p1_1_total_21;

    @Column(name = "P1_1_22_A") private Integer p1_1_22_a;
    @Column(name = "P1_1_22_B") private Integer p1_1_22_b;
    @Column(name = "P1_1_TOTAL_22") private Integer p1_1_total_22;

    @Column(name = "P1_1_23_A") private Integer p1_1_23_a;
    @Column(name = "P1_1_23_B") private Integer p1_1_23_b;
    @Column(name = "P1_1_TOTAL_23") private Integer p1_1_total_23;

    @Column(name = "P1_1_24_A") private Integer p1_1_24_a;
    @Column(name = "P1_1_24_B") private Integer p1_1_24_b;
    @Column(name = "P1_1_TOTAL_24") private Integer p1_1_total_24;

    @Column(name = "P1_1_25_A") private Integer p1_1_25_a;
    @Column(name = "P1_1_25_B") private Integer p1_1_25_b;
    @Column(name = "P1_1_TOTAL_25") private Integer p1_1_total_25;

    @Column(name = "P1_1_26_A") private Integer p1_1_26_a;
    @Column(name = "P1_1_26_B") private Integer p1_1_26_b;
    @Column(name = "P1_1_TOTAL_26") private Integer p1_1_total_26;

    @Column(name = "P1_1_27_A") private Integer p1_1_27_a;
    @Column(name = "P1_1_27_B") private Integer p1_1_27_b;
    @Column(name = "P1_1_TOTAL_27") private Integer p1_1_total_27;

    @Column(name = "P1_1_TOTAL_A") private Integer p1_1_total_a;
    @Column(name = "P1_1_TOTAL_B") private Integer p1_1_total_b;
    @Column(name = "P1_1_TOTAL_TOTAL") private Integer p1_1_total_total;
    @Column(name = "P1_1_CAPACIDAD") private Integer p1_1_capacidad;
    @Column(name = "P1_1_COMENTARIO", length = 1010) private String p1_1_comentario;

    // --- Campos de la tabla P1.2 ---
    @Column(name = "P1_2_1_TOTAL") private Integer p1_2_1_total;
    @Column(name = "P1_2_2_TOTAL") private Integer p1_2_2_total;
    @Column(name = "P1_2_3_TOTAL") private Integer p1_2_3_total;
    @Column(name = "P1_2_4_TOTAL") private Integer p1_2_4_total;
    @Column(name = "P1_2_5_TOTAL") private Integer p1_2_5_total;
    @Column(name = "P1_2_COMENTARIOS", length = 1010) private String p1_2_comentarios;

    // --- Campos de la tabla Aspectos ---
    @Column(name = "ASPECTOS_A", length = 1) private String aspectos_a;
    @Column(name = "A_P1_3", length = 1) private String a_p1_3;
    @Column(name = "A_P1_4", length = 1010) private String a_p1_4;
    @Column(name = "A_P1_5", length = 1) private String a_p1_5;
    @Column(name = "A_P1_5_DETALLE", length = 1010) private String a_p1_5_detalle;

    @Column(name = "ASPECTOS_B", length = 1) private String aspectos_b;
    @Column(name = "B_P1_3", length = 1) private String b_p1_3;
    @Column(name = "B_P1_4", length = 1010) private String b_p1_4;
    @Column(name = "B_P1_5", length = 1) private String b_p1_5;
    @Column(name = "B_P1_5_DETALLE", length = 1010) private String b_p1_5_detalle;

    @Column(name = "ASPECTOS_C", length = 1) private String aspectos_c;
    @Column(name = "C_P1_3", length = 1) private String c_p1_3;
    @Column(name = "C_P1_4", length = 1010) private String c_p1_4;
    @Column(name = "C_P1_5", length = 1) private String c_p1_5;
    @Column(name = "C_P1_5_DETALLE", length = 1010) private String c_p1_5_detalle;

    @Column(name = "ASPECTOS_D", length = 1) private String aspectos_d;
    @Column(name = "D_P1_3", length = 1) private String d_p1_3;
    @Column(name = "D_P1_4", length = 1010) private String d_p1_4;
    @Column(name = "D_P1_5", length = 1) private String d_p1_5;
    @Column(name = "D_P1_5_DETALLE", length = 1010) private String d_p1_5_detalle;

    @Column(name = "ASPECTOS_E", length = 1) private String aspectos_e;
    @Column(name = "E_P1_3", length = 1) private String e_p1_3;
    @Column(name = "E_P1_4", length = 1010) private String e_p1_4;
    @Column(name = "E_P1_5", length = 1) private String e_p1_5;
    @Column(name = "E_P1_5_DETALLE", length = 1010) private String e_p1_5_detalle;

    @Column(name = "ASPECTOS_COMENTARIOS", length = 1010) private String aspectos_comentarios;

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

    public Date getFchActualiza() {
        return fchActualiza;
    }

    public void setFchActualiza(Date fchActualiza) {
        this.fchActualiza = fchActualiza;
    }

    public String getUsuActualiza() {
        return usuActualiza;
    }

    public void setUsuActualiza(String usuActualiza) {
        this.usuActualiza = usuActualiza;
    }

    public String getEstado_s1() {
        return estado_s1;
    }

    public void setEstado_s1(String estado_s1) {
        this.estado_s1 = estado_s1;
    }

    public String getValida_s1() {
        return valida_s1;
    }

    public void setValida_s1(String valida_s1) {
        this.valida_s1 = valida_s1;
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

    public Integer getP1_1_14_a() {
        return p1_1_14_a;
    }

    public void setP1_1_14_a(Integer p1_1_14_a) {
        this.p1_1_14_a = p1_1_14_a;
    }

    public Integer getP1_1_14_b() {
        return p1_1_14_b;
    }

    public void setP1_1_14_b(Integer p1_1_14_b) {
        this.p1_1_14_b = p1_1_14_b;
    }

    public Integer getP1_1_total_14() {
        return p1_1_total_14;
    }

    public void setP1_1_total_14(Integer p1_1_total_14) {
        this.p1_1_total_14 = p1_1_total_14;
    }

    public Integer getP1_1_15_a() {
        return p1_1_15_a;
    }

    public void setP1_1_15_a(Integer p1_1_15_a) {
        this.p1_1_15_a = p1_1_15_a;
    }

    public Integer getP1_1_15_b() {
        return p1_1_15_b;
    }

    public void setP1_1_15_b(Integer p1_1_15_b) {
        this.p1_1_15_b = p1_1_15_b;
    }

    public Integer getP1_1_total_15() {
        return p1_1_total_15;
    }

    public void setP1_1_total_15(Integer p1_1_total_15) {
        this.p1_1_total_15 = p1_1_total_15;
    }

    public Integer getP1_1_16_a() {
        return p1_1_16_a;
    }

    public void setP1_1_16_a(Integer p1_1_16_a) {
        this.p1_1_16_a = p1_1_16_a;
    }

    public Integer getP1_1_16_b() {
        return p1_1_16_b;
    }

    public void setP1_1_16_b(Integer p1_1_16_b) {
        this.p1_1_16_b = p1_1_16_b;
    }

    public Integer getP1_1_total_16() {
        return p1_1_total_16;
    }

    public void setP1_1_total_16(Integer p1_1_total_16) {
        this.p1_1_total_16 = p1_1_total_16;
    }

    public Integer getP1_1_17_a() {
        return p1_1_17_a;
    }

    public void setP1_1_17_a(Integer p1_1_17_a) {
        this.p1_1_17_a = p1_1_17_a;
    }

    public Integer getP1_1_17_b() {
        return p1_1_17_b;
    }

    public void setP1_1_17_b(Integer p1_1_17_b) {
        this.p1_1_17_b = p1_1_17_b;
    }

    public Integer getP1_1_total_17() {
        return p1_1_total_17;
    }

    public void setP1_1_total_17(Integer p1_1_total_17) {
        this.p1_1_total_17 = p1_1_total_17;
    }

    public Integer getP1_1_18_a() {
        return p1_1_18_a;
    }

    public void setP1_1_18_a(Integer p1_1_18_a) {
        this.p1_1_18_a = p1_1_18_a;
    }

    public Integer getP1_1_18_b() {
        return p1_1_18_b;
    }

    public void setP1_1_18_b(Integer p1_1_18_b) {
        this.p1_1_18_b = p1_1_18_b;
    }

    public Integer getP1_1_total_18() {
        return p1_1_total_18;
    }

    public void setP1_1_total_18(Integer p1_1_total_18) {
        this.p1_1_total_18 = p1_1_total_18;
    }

    public Integer getP1_1_19_a() {
        return p1_1_19_a;
    }

    public void setP1_1_19_a(Integer p1_1_19_a) {
        this.p1_1_19_a = p1_1_19_a;
    }

    public Integer getP1_1_19_b() {
        return p1_1_19_b;
    }

    public void setP1_1_19_b(Integer p1_1_19_b) {
        this.p1_1_19_b = p1_1_19_b;
    }

    public Integer getP1_1_total_19() {
        return p1_1_total_19;
    }

    public void setP1_1_total_19(Integer p1_1_total_19) {
        this.p1_1_total_19 = p1_1_total_19;
    }

    public Integer getP1_1_20_a() {
        return p1_1_20_a;
    }

    public void setP1_1_20_a(Integer p1_1_20_a) {
        this.p1_1_20_a = p1_1_20_a;
    }

    public Integer getP1_1_20_b() {
        return p1_1_20_b;
    }

    public void setP1_1_20_b(Integer p1_1_20_b) {
        this.p1_1_20_b = p1_1_20_b;
    }

    public Integer getP1_1_total_20() {
        return p1_1_total_20;
    }

    public void setP1_1_total_20(Integer p1_1_total_20) {
        this.p1_1_total_20 = p1_1_total_20;
    }

    public Integer getP1_1_21_a() {
        return p1_1_21_a;
    }

    public void setP1_1_21_a(Integer p1_1_21_a) {
        this.p1_1_21_a = p1_1_21_a;
    }

    public Integer getP1_1_21_b() {
        return p1_1_21_b;
    }

    public void setP1_1_21_b(Integer p1_1_21_b) {
        this.p1_1_21_b = p1_1_21_b;
    }

    public Integer getP1_1_total_21() {
        return p1_1_total_21;
    }

    public void setP1_1_total_21(Integer p1_1_total_21) {
        this.p1_1_total_21 = p1_1_total_21;
    }

    public Integer getP1_1_22_a() {
        return p1_1_22_a;
    }

    public void setP1_1_22_a(Integer p1_1_22_a) {
        this.p1_1_22_a = p1_1_22_a;
    }

    public Integer getP1_1_22_b() {
        return p1_1_22_b;
    }

    public void setP1_1_22_b(Integer p1_1_22_b) {
        this.p1_1_22_b = p1_1_22_b;
    }

    public Integer getP1_1_total_22() {
        return p1_1_total_22;
    }

    public void setP1_1_total_22(Integer p1_1_total_22) {
        this.p1_1_total_22 = p1_1_total_22;
    }

    public Integer getP1_1_23_a() {
        return p1_1_23_a;
    }

    public void setP1_1_23_a(Integer p1_1_23_a) {
        this.p1_1_23_a = p1_1_23_a;
    }

    public Integer getP1_1_23_b() {
        return p1_1_23_b;
    }

    public void setP1_1_23_b(Integer p1_1_23_b) {
        this.p1_1_23_b = p1_1_23_b;
    }

    public Integer getP1_1_total_23() {
        return p1_1_total_23;
    }

    public void setP1_1_total_23(Integer p1_1_total_23) {
        this.p1_1_total_23 = p1_1_total_23;
    }

    public Integer getP1_1_24_a() {
        return p1_1_24_a;
    }

    public void setP1_1_24_a(Integer p1_1_24_a) {
        this.p1_1_24_a = p1_1_24_a;
    }

    public Integer getP1_1_24_b() {
        return p1_1_24_b;
    }

    public void setP1_1_24_b(Integer p1_1_24_b) {
        this.p1_1_24_b = p1_1_24_b;
    }

    public Integer getP1_1_total_24() {
        return p1_1_total_24;
    }

    public void setP1_1_total_24(Integer p1_1_total_24) {
        this.p1_1_total_24 = p1_1_total_24;
    }

    public Integer getP1_1_25_a() {
        return p1_1_25_a;
    }

    public void setP1_1_25_a(Integer p1_1_25_a) {
        this.p1_1_25_a = p1_1_25_a;
    }

    public Integer getP1_1_25_b() {
        return p1_1_25_b;
    }

    public void setP1_1_25_b(Integer p1_1_25_b) {
        this.p1_1_25_b = p1_1_25_b;
    }

    public Integer getP1_1_total_25() {
        return p1_1_total_25;
    }

    public void setP1_1_total_25(Integer p1_1_total_25) {
        this.p1_1_total_25 = p1_1_total_25;
    }

    public Integer getP1_1_26_a() {
        return p1_1_26_a;
    }

    public void setP1_1_26_a(Integer p1_1_26_a) {
        this.p1_1_26_a = p1_1_26_a;
    }

    public Integer getP1_1_26_b() {
        return p1_1_26_b;
    }

    public void setP1_1_26_b(Integer p1_1_26_b) {
        this.p1_1_26_b = p1_1_26_b;
    }

    public Integer getP1_1_total_26() {
        return p1_1_total_26;
    }

    public void setP1_1_total_26(Integer p1_1_total_26) {
        this.p1_1_total_26 = p1_1_total_26;
    }

    public Integer getP1_1_27_a() {
        return p1_1_27_a;
    }

    public void setP1_1_27_a(Integer p1_1_27_a) {
        this.p1_1_27_a = p1_1_27_a;
    }

    public Integer getP1_1_27_b() {
        return p1_1_27_b;
    }

    public void setP1_1_27_b(Integer p1_1_27_b) {
        this.p1_1_27_b = p1_1_27_b;
    }

    public Integer getP1_1_total_27() {
        return p1_1_total_27;
    }

    public void setP1_1_total_27(Integer p1_1_total_27) {
        this.p1_1_total_27 = p1_1_total_27;
    }

    public Integer getP1_1_total_a() {
        return p1_1_total_a;
    }

    public void setP1_1_total_a(Integer p1_1_total_a) {
        this.p1_1_total_a = p1_1_total_a;
    }

    public Integer getP1_1_total_b() {
        return p1_1_total_b;
    }

    public void setP1_1_total_b(Integer p1_1_total_b) {
        this.p1_1_total_b = p1_1_total_b;
    }

    public Integer getP1_1_total_total() {
        return p1_1_total_total;
    }

    public void setP1_1_total_total(Integer p1_1_total_total) {
        this.p1_1_total_total = p1_1_total_total;
    }

    public Integer getP1_1_capacidad() {
        return p1_1_capacidad;
    }

    public void setP1_1_capacidad(Integer p1_1_capacidad) {
        this.p1_1_capacidad = p1_1_capacidad;
    }

    public String getP1_1_comentario() {
        return p1_1_comentario;
    }

    public void setP1_1_comentario(String p1_1_comentario) {
        this.p1_1_comentario = p1_1_comentario;
    }

    public Integer getP1_2_1_total() {
        return p1_2_1_total;
    }

    public void setP1_2_1_total(Integer p1_2_1_total) {
        this.p1_2_1_total = p1_2_1_total;
    }

    public Integer getP1_2_2_total() {
        return p1_2_2_total;
    }

    public void setP1_2_2_total(Integer p1_2_2_total) {
        this.p1_2_2_total = p1_2_2_total;
    }

    public Integer getP1_2_3_total() {
        return p1_2_3_total;
    }

    public void setP1_2_3_total(Integer p1_2_3_total) {
        this.p1_2_3_total = p1_2_3_total;
    }

    public Integer getP1_2_4_total() {
        return p1_2_4_total;
    }

    public void setP1_2_4_total(Integer p1_2_4_total) {
        this.p1_2_4_total = p1_2_4_total;
    }

    public Integer getP1_2_5_total() {
        return p1_2_5_total;
    }

    public void setP1_2_5_total(Integer p1_2_5_total) {
        this.p1_2_5_total = p1_2_5_total;
    }

    public String getP1_2_comentarios() {
        return p1_2_comentarios;
    }

    public void setP1_2_comentarios(String p1_2_comentarios) {
        this.p1_2_comentarios = p1_2_comentarios;
    }

    public String getAspectos_a() {
        return aspectos_a;
    }

    public void setAspectos_a(String aspectos_a) {
        this.aspectos_a = aspectos_a;
    }

    public String getA_p1_3() {
        return a_p1_3;
    }

    public void setA_p1_3(String a_p1_3) {
        this.a_p1_3 = a_p1_3;
    }

    public String getA_p1_4() {
        return a_p1_4;
    }

    public void setA_p1_4(String a_p1_4) {
        this.a_p1_4 = a_p1_4;
    }

    public String getA_p1_5() {
        return a_p1_5;
    }

    public void setA_p1_5(String a_p1_5) {
        this.a_p1_5 = a_p1_5;
    }

    public String getA_p1_5_detalle() {
        return a_p1_5_detalle;
    }

    public void setA_p1_5_detalle(String a_p1_5_detalle) {
        this.a_p1_5_detalle = a_p1_5_detalle;
    }

    public String getAspectos_b() {
        return aspectos_b;
    }

    public void setAspectos_b(String aspectos_b) {
        this.aspectos_b = aspectos_b;
    }

    public String getB_p1_3() {
        return b_p1_3;
    }

    public void setB_p1_3(String b_p1_3) {
        this.b_p1_3 = b_p1_3;
    }

    public String getB_p1_4() {
        return b_p1_4;
    }

    public void setB_p1_4(String b_p1_4) {
        this.b_p1_4 = b_p1_4;
    }

    public String getB_p1_5() {
        return b_p1_5;
    }

    public void setB_p1_5(String b_p1_5) {
        this.b_p1_5 = b_p1_5;
    }

    public String getB_p1_5_detalle() {
        return b_p1_5_detalle;
    }

    public void setB_p1_5_detalle(String b_p1_5_detalle) {
        this.b_p1_5_detalle = b_p1_5_detalle;
    }

    public String getAspectos_c() {
        return aspectos_c;
    }

    public void setAspectos_c(String aspectos_c) {
        this.aspectos_c = aspectos_c;
    }

    public String getC_p1_3() {
        return c_p1_3;
    }

    public void setC_p1_3(String c_p1_3) {
        this.c_p1_3 = c_p1_3;
    }

    public String getC_p1_4() {
        return c_p1_4;
    }

    public void setC_p1_4(String c_p1_4) {
        this.c_p1_4 = c_p1_4;
    }

    public String getC_p1_5() {
        return c_p1_5;
    }

    public void setC_p1_5(String c_p1_5) {
        this.c_p1_5 = c_p1_5;
    }

    public String getC_p1_5_detalle() {
        return c_p1_5_detalle;
    }

    public void setC_p1_5_detalle(String c_p1_5_detalle) {
        this.c_p1_5_detalle = c_p1_5_detalle;
    }

    public String getAspectos_d() {
        return aspectos_d;
    }

    public void setAspectos_d(String aspectos_d) {
        this.aspectos_d = aspectos_d;
    }

    public String getD_p1_3() {
        return d_p1_3;
    }

    public void setD_p1_3(String d_p1_3) {
        this.d_p1_3 = d_p1_3;
    }

    public String getD_p1_4() {
        return d_p1_4;
    }

    public void setD_p1_4(String d_p1_4) {
        this.d_p1_4 = d_p1_4;
    }

    public String getD_p1_5() {
        return d_p1_5;
    }

    public void setD_p1_5(String d_p1_5) {
        this.d_p1_5 = d_p1_5;
    }

    public String getD_p1_5_detalle() {
        return d_p1_5_detalle;
    }

    public void setD_p1_5_detalle(String d_p1_5_detalle) {
        this.d_p1_5_detalle = d_p1_5_detalle;
    }

    public String getAspectos_e() {
        return aspectos_e;
    }

    public void setAspectos_e(String aspectos_e) {
        this.aspectos_e = aspectos_e;
    }

    public String getE_p1_3() {
        return e_p1_3;
    }

    public void setE_p1_3(String e_p1_3) {
        this.e_p1_3 = e_p1_3;
    }

    public String getE_p1_4() {
        return e_p1_4;
    }

    public void setE_p1_4(String e_p1_4) {
        this.e_p1_4 = e_p1_4;
    }

    public String getE_p1_5() {
        return e_p1_5;
    }

    public void setE_p1_5(String e_p1_5) {
        this.e_p1_5 = e_p1_5;
    }

    public String getE_p1_5_detalle() {
        return e_p1_5_detalle;
    }

    public void setE_p1_5_detalle(String e_p1_5_detalle) {
        this.e_p1_5_detalle = e_p1_5_detalle;
    }

    public String getAspectos_comentarios() {
        return aspectos_comentarios;
    }

    public void setAspectos_comentarios(String aspectos_comentarios) {
        this.aspectos_comentarios = aspectos_comentarios;
    }



    
}
