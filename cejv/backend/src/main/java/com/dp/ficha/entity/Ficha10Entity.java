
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
@Table(name = "JUVENILES_FICHA_S10", schema = "SIGA")
public class Ficha10Entity {

    @Id
    @Column(name = "ID_FICHA_S10")
    private Long idFichas10;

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

    @Column(name = "ESTADO_S10", length = 1)
    private String estado_s10;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;

     @Column(name = "VALIDA_S10")
    private String valida_s10;
    /////////
    
    @Column(name = "P10_1", length = 1)
    private String p10_1;

    @Column(name = "P10_2_A", length = 1)
    private String p10_2_a;

    @Column(name = "P10_2_B", length = 1)
    private String p10_2_b;

    @Column(name = "P10_2_C", length = 1)
    private String p10_2_c;

    @Column(name = "P10_2_D", length = 1)
    private String p10_2_d;

    @Column(name = "P10_2_E", length = 1)
    private String p10_2_e;

    @Column(name = "P10_2_E_DETALLE", length = 1010)
    private String p10_2_e_detalle;

    @Column(name = "P10_3", length = 1)
    private String p10_3;

    @Column(name = "P10_4_1", length = 1)
    private String p10_4_1;

    @Column(name = "P10_4_2", length = 1)
    private String p10_4_2;

    @Column(name = "P10_4_3", length = 1)
    private String p10_4_3;

    @Column(name = "P10_4_4", length = 1)
    private String p10_4_4;

    @Column(name = "P10_4_5", length = 1)
    private String p10_4_5;

    @Column(name = "P10_4_6", length = 1)
    private String p10_4_6;

    @Column(name = "P10_4_7", length = 1)
    private String p10_4_7;

    @Column(name = "P10_4_8", length = 1)
    private String p10_4_8;

    @Column(name = "P10_4_9", length = 1)
    private String p10_4_9;

    @Column(name = "P10_4_10", length = 1)
    private String p10_4_10;

    public Long getIdFichas10() {
        return idFichas10;
    }

    public void setIdFichas10(Long idFichas10) {
        this.idFichas10 = idFichas10;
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

    public String getEstado_s10() {
        return estado_s10;
    }

    public void setEstado_s10(String estado_s10) {
        this.estado_s10 = estado_s10;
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

    public String getValida_s10() {
        return valida_s10;
    }

    public void setValida_s10(String valida_s10) {
        this.valida_s10 = valida_s10;
    }

    public String getP10_1() {
        return p10_1;
    }

    public void setP10_1(String p10_1) {
        this.p10_1 = p10_1;
    }

    public String getP10_2_a() {
        return p10_2_a;
    }

    public void setP10_2_a(String p10_2_a) {
        this.p10_2_a = p10_2_a;
    }

    public String getP10_2_b() {
        return p10_2_b;
    }

    public void setP10_2_b(String p10_2_b) {
        this.p10_2_b = p10_2_b;
    }

    public String getP10_2_c() {
        return p10_2_c;
    }

    public void setP10_2_c(String p10_2_c) {
        this.p10_2_c = p10_2_c;
    }

    public String getP10_2_d() {
        return p10_2_d;
    }

    public void setP10_2_d(String p10_2_d) {
        this.p10_2_d = p10_2_d;
    }

    public String getP10_2_e() {
        return p10_2_e;
    }

    public void setP10_2_e(String p10_2_e) {
        this.p10_2_e = p10_2_e;
    }

    public String getP10_2_e_detalle() {
        return p10_2_e_detalle;
    }

    public void setP10_2_e_detalle(String p10_2_e_detalle) {
        this.p10_2_e_detalle = p10_2_e_detalle;
    }

    public String getP10_3() {
        return p10_3;
    }

    public void setP10_3(String p10_3) {
        this.p10_3 = p10_3;
    }

    public String getP10_4_1() {
        return p10_4_1;
    }

    public void setP10_4_1(String p10_4_1) {
        this.p10_4_1 = p10_4_1;
    }

    public String getP10_4_2() {
        return p10_4_2;
    }

    public void setP10_4_2(String p10_4_2) {
        this.p10_4_2 = p10_4_2;
    }

    public String getP10_4_3() {
        return p10_4_3;
    }

    public void setP10_4_3(String p10_4_3) {
        this.p10_4_3 = p10_4_3;
    }

    public String getP10_4_4() {
        return p10_4_4;
    }

    public void setP10_4_4(String p10_4_4) {
        this.p10_4_4 = p10_4_4;
    }

    public String getP10_4_5() {
        return p10_4_5;
    }

    public void setP10_4_5(String p10_4_5) {
        this.p10_4_5 = p10_4_5;
    }

    public String getP10_4_6() {
        return p10_4_6;
    }

    public void setP10_4_6(String p10_4_6) {
        this.p10_4_6 = p10_4_6;
    }

    public String getP10_4_7() {
        return p10_4_7;
    }

    public void setP10_4_7(String p10_4_7) {
        this.p10_4_7 = p10_4_7;
    }

    public String getP10_4_8() {
        return p10_4_8;
    }

    public void setP10_4_8(String p10_4_8) {
        this.p10_4_8 = p10_4_8;
    }

    public String getP10_4_9() {
        return p10_4_9;
    }

    public void setP10_4_9(String p10_4_9) {
        this.p10_4_9 = p10_4_9;
    }

    public String getP10_4_10() {
        return p10_4_10;
    }

    public void setP10_4_10(String p10_4_10) {
        this.p10_4_10 = p10_4_10;
    }


    


}
