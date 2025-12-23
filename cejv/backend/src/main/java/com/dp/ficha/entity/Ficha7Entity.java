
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
@Table(name = "JUVENILES_FICHA_S7", schema = "SIGA")
public class Ficha7Entity {

    @Id
    @Column(name = "ID_FICHA_S7")
    private Long idFichas7;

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

    @Column(name = "ESTADO_S7", length = 1)
    private String estado_s7;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;

     @Column(name = "VALIDA_S7")
    private String valida_s7;
    /////////
       @Column(name = "P7_1_A", length = 1)
    private String p7_1_a;

    @Column(name = "P7_1_B", length = 1)
    private String p7_1_b;

    @Column(name = "P7_1_C", length = 1)
    private String p7_1_c;

    @Column(name = "P7_1_D", length = 1)
    private String p7_1_d;

    @Column(name = "P7_1_E", length = 1)
    private String p7_1_e;

    @Column(name = "P7_1_E_DETALLE", length = 1010)
    private String p7_1_e_detalle;

    @Column(name = "P7_2", length = 1)
    private String p7_2;


    @Column(name = "P7_2_D_DETALLE", length = 1010)
    private String p7_2_d_detalle;

    @Column(name = "P7_2_1A", length = 1)
    private String p7_2_1a;

    @Column(name = "P7_2_1B", length = 1)
    private String p7_2_1b;

    @Column(name = "P7_2_1C", length = 1)
    private String p7_2_1c;

    @Column(name = "P7_2_1D", length = 1)
    private String p7_2_1d;

    @Column(name = "P7_2_1D_DETALLE", length = 1010)
    private String p7_2_1d_detalle;

    @Column(name = "P7_2_2", length = 1)
    private String p7_2_2;

    @Column(name = "P7_2_3", length = 1010)
    private String p7_2_3;

    @Column(name = "P7_3_A", length = 1)
    private String p7_3_a;

    @Column(name = "P7_3_B", length = 1)
    private String p7_3_b;

    @Column(name = "P7_3_C", length = 1)
    private String p7_3_c;

    @Column(name = "P7_3_D", length = 1)
    private String p7_3_d;

    @Column(name = "P7_3_E", length = 1)
    private String p7_3_e;

    @Column(name = "P7_3_E_DETALLE", length = 1010)
    private String p7_3_e_detalle;

    @Column(name = "P7_4", length = 1)
    private String p7_4;

    @Column(name = "P7_4_E_DETALLE", length = 1010)
    private String p7_4_e_detalle;

    @Column(name = "P7_5", length = 1)
    private String p7_5;

    @Column(name = "P7_5_E_DETALLE", length = 1010)
    private String p7_5_e_detalle;

    @Column(name = "P7_6_A", length = 1)
    private String p7_6_a;

    @Column(name = "P7_6_B", length = 1)
    private String p7_6_b;

    @Column(name = "P7_6_C", length = 1)
    private String p7_6_c;

    @Column(name = "P7_6_C_DETALLE", length = 1010)
    private String p7_6_c_detalle;

    @Column(name = "P7_7_A", length = 1)
    private String p7_7_a;

    @Column(name = "P7_7_B", length = 1)
    private String p7_7_b;

    @Column(name = "P7_7_C", length = 1)
    private String p7_7_c;

    @Column(name = "P7_7_C_DETALLE", length = 1010)
    private String p7_7_c_detalle;

    public Long getIdFichas7() {
        return idFichas7;
    }

    public void setIdFichas7(Long idFichas7) {
        this.idFichas7 = idFichas7;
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

    public String getEstado_s7() {
        return estado_s7;
    }

    public void setEstado_s7(String estado_s7) {
        this.estado_s7 = estado_s7;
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

    public String getValida_s7() {
        return valida_s7;
    }

    public void setValida_s7(String valida_s7) {
        this.valida_s7 = valida_s7;
    }

    public String getP7_1_a() {
        return p7_1_a;
    }

    public void setP7_1_a(String p7_1_a) {
        this.p7_1_a = p7_1_a;
    }

    public String getP7_1_b() {
        return p7_1_b;
    }

    public void setP7_1_b(String p7_1_b) {
        this.p7_1_b = p7_1_b;
    }

    public String getP7_1_c() {
        return p7_1_c;
    }

    public void setP7_1_c(String p7_1_c) {
        this.p7_1_c = p7_1_c;
    }

    public String getP7_1_d() {
        return p7_1_d;
    }

    public void setP7_1_d(String p7_1_d) {
        this.p7_1_d = p7_1_d;
    }

    public String getP7_1_e() {
        return p7_1_e;
    }

    public void setP7_1_e(String p7_1_e) {
        this.p7_1_e = p7_1_e;
    }

    public String getP7_1_e_detalle() {
        return p7_1_e_detalle;
    }

    public void setP7_1_e_detalle(String p7_1_e_detalle) {
        this.p7_1_e_detalle = p7_1_e_detalle;
    }

    public String getP7_2() {
        return p7_2;
    }

    public void setP7_2(String p7_2) {
        this.p7_2 = p7_2;
    }

    public String getP7_2_d_detalle() {
        return p7_2_d_detalle;
    }

    public void setP7_2_d_detalle(String p7_2_d_detalle) {
        this.p7_2_d_detalle = p7_2_d_detalle;
    }

    public String getP7_2_1a() {
        return p7_2_1a;
    }

    public void setP7_2_1a(String p7_2_1a) {
        this.p7_2_1a = p7_2_1a;
    }

    public String getP7_2_1b() {
        return p7_2_1b;
    }

    public void setP7_2_1b(String p7_2_1b) {
        this.p7_2_1b = p7_2_1b;
    }

    public String getP7_2_1c() {
        return p7_2_1c;
    }

    public void setP7_2_1c(String p7_2_1c) {
        this.p7_2_1c = p7_2_1c;
    }

    public String getP7_2_1d() {
        return p7_2_1d;
    }

    public void setP7_2_1d(String p7_2_1d) {
        this.p7_2_1d = p7_2_1d;
    }

    public String getP7_2_1d_detalle() {
        return p7_2_1d_detalle;
    }

    public void setP7_2_1d_detalle(String p7_2_1d_detalle) {
        this.p7_2_1d_detalle = p7_2_1d_detalle;
    }

    public String getP7_2_2() {
        return p7_2_2;
    }

    public void setP7_2_2(String p7_2_2) {
        this.p7_2_2 = p7_2_2;
    }

    public String getP7_2_3() {
        return p7_2_3;
    }

    public void setP7_2_3(String p7_2_3) {
        this.p7_2_3 = p7_2_3;
    }

    public String getP7_3_a() {
        return p7_3_a;
    }

    public void setP7_3_a(String p7_3_a) {
        this.p7_3_a = p7_3_a;
    }

    public String getP7_3_b() {
        return p7_3_b;
    }

    public void setP7_3_b(String p7_3_b) {
        this.p7_3_b = p7_3_b;
    }

    public String getP7_3_c() {
        return p7_3_c;
    }

    public void setP7_3_c(String p7_3_c) {
        this.p7_3_c = p7_3_c;
    }

    public String getP7_3_d() {
        return p7_3_d;
    }

    public void setP7_3_d(String p7_3_d) {
        this.p7_3_d = p7_3_d;
    }

    public String getP7_3_e() {
        return p7_3_e;
    }

    public void setP7_3_e(String p7_3_e) {
        this.p7_3_e = p7_3_e;
    }

    public String getP7_3_e_detalle() {
        return p7_3_e_detalle;
    }

    public void setP7_3_e_detalle(String p7_3_e_detalle) {
        this.p7_3_e_detalle = p7_3_e_detalle;
    }

    public String getP7_4() {
        return p7_4;
    }

    public void setP7_4(String p7_4) {
        this.p7_4 = p7_4;
    }

    public String getP7_4_e_detalle() {
        return p7_4_e_detalle;
    }

    public void setP7_4_e_detalle(String p7_4_e_detalle) {
        this.p7_4_e_detalle = p7_4_e_detalle;
    }

    public String getP7_5() {
        return p7_5;
    }

    public void setP7_5(String p7_5) {
        this.p7_5 = p7_5;
    }

    public String getP7_5_e_detalle() {
        return p7_5_e_detalle;
    }

    public void setP7_5_e_detalle(String p7_5_e_detalle) {
        this.p7_5_e_detalle = p7_5_e_detalle;
    }

    public String getP7_6_a() {
        return p7_6_a;
    }

    public void setP7_6_a(String p7_6_a) {
        this.p7_6_a = p7_6_a;
    }

    public String getP7_6_b() {
        return p7_6_b;
    }

    public void setP7_6_b(String p7_6_b) {
        this.p7_6_b = p7_6_b;
    }

    public String getP7_6_c() {
        return p7_6_c;
    }

    public void setP7_6_c(String p7_6_c) {
        this.p7_6_c = p7_6_c;
    }

    public String getP7_6_c_detalle() {
        return p7_6_c_detalle;
    }

    public void setP7_6_c_detalle(String p7_6_c_detalle) {
        this.p7_6_c_detalle = p7_6_c_detalle;
    }

    public String getP7_7_a() {
        return p7_7_a;
    }

    public void setP7_7_a(String p7_7_a) {
        this.p7_7_a = p7_7_a;
    }

    public String getP7_7_b() {
        return p7_7_b;
    }

    public void setP7_7_b(String p7_7_b) {
        this.p7_7_b = p7_7_b;
    }

    public String getP7_7_c() {
        return p7_7_c;
    }

    public void setP7_7_c(String p7_7_c) {
        this.p7_7_c = p7_7_c;
    }

    public String getP7_7_c_detalle() {
        return p7_7_c_detalle;
    }

    public void setP7_7_c_detalle(String p7_7_c_detalle) {
        this.p7_7_c_detalle = p7_7_c_detalle;
    }

   
    

}
