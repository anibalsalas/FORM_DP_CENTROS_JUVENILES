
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
@Table(name = "JUVENILES_FICHA_S9", schema = "SIGA")
public class Ficha9Entity {

    @Id
    @Column(name = "ID_FICHA_S9")
    private Long idFichas9;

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

    @Column(name = "ESTADO_S9", length = 1)
    private String estado_s9;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;

     @Column(name = "VALIDA_S9")
    private String valida_s9;
    /////////
    
    @Column(name = "P9_1", length = 1)
    private String p9_1;

    @Column(name = "P9_2", length = 1)
    private String p9_2;

    @Column(name = "P9_2_DETALLE", length = 1010)
    private String p9_2_detalle;

    @Column(name = "P9_3", length = 1)
    private String p9_3;

    @Column(name = "P9_3_DETALLE", length = 1010)
    private String p9_3_detalle;

    @Column(name = "P9_4", length = 1)
    private String p9_4;

    @Column(name = "P9_4_1_PUBLICA")
    private Integer p9_4_1_publica;

    @Column(name = "P9_4_1_PRIVADA")
    private Integer p9_4_1_privada;

    @Column(name = "P9_5", length = 1)
    private String p9_5;

    @Column(name = "P9_5_1_PUBLICA")
    private Integer p9_5_1_publica;

    @Column(name = "P9_5_1_PRIVADA")
    private Integer p9_5_1_privada;

    public Long getIdFichas9() {
        return idFichas9;
    }

    public void setIdFichas9(Long idFichas9) {
        this.idFichas9 = idFichas9;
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

    public String getEstado_s9() {
        return estado_s9;
    }

    public void setEstado_s9(String estado_s9) {
        this.estado_s9 = estado_s9;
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

    public String getValida_s9() {
        return valida_s9;
    }

    public void setValida_s9(String valida_s9) {
        this.valida_s9 = valida_s9;
    }

    public String getP9_1() {
        return p9_1;
    }

    public void setP9_1(String p9_1) {
        this.p9_1 = p9_1;
    }

    public String getP9_2() {
        return p9_2;
    }

    public void setP9_2(String p9_2) {
        this.p9_2 = p9_2;
    }

    public String getP9_2_detalle() {
        return p9_2_detalle;
    }

    public void setP9_2_detalle(String p9_2_detalle) {
        this.p9_2_detalle = p9_2_detalle;
    }

    public String getP9_3() {
        return p9_3;
    }

    public void setP9_3(String p9_3) {
        this.p9_3 = p9_3;
    }

    public String getP9_3_detalle() {
        return p9_3_detalle;
    }

    public void setP9_3_detalle(String p9_3_detalle) {
        this.p9_3_detalle = p9_3_detalle;
    }

    public String getP9_4() {
        return p9_4;
    }

    public void setP9_4(String p9_4) {
        this.p9_4 = p9_4;
    }

    public Integer getP9_4_1_publica() {
        return p9_4_1_publica;
    }

    public void setP9_4_1_publica(Integer p9_4_1_publica) {
        this.p9_4_1_publica = p9_4_1_publica;
    }

    public Integer getP9_4_1_privada() {
        return p9_4_1_privada;
    }

    public void setP9_4_1_privada(Integer p9_4_1_privada) {
        this.p9_4_1_privada = p9_4_1_privada;
    }

    public String getP9_5() {
        return p9_5;
    }

    public void setP9_5(String p9_5) {
        this.p9_5 = p9_5;
    }

    public Integer getP9_5_1_publica() {
        return p9_5_1_publica;
    }

    public void setP9_5_1_publica(Integer p9_5_1_publica) {
        this.p9_5_1_publica = p9_5_1_publica;
    }

    public Integer getP9_5_1_privada() {
        return p9_5_1_privada;
    }

    public void setP9_5_1_privada(Integer p9_5_1_privada) {
        this.p9_5_1_privada = p9_5_1_privada;
    }





}
