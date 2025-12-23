
package com.dp.ficha.entity;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;


@Entity
@Table(name = "JUVENILES_FICHA_S4", schema = "SIGA")
public class Ficha4Entity {


    @Id
    @Column(name = "ID_FICHA_S4")
    private Long idFichas4;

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

    @Column(name = "ESTADO_S4", length = 1)
    private String estado_s4;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;

 
///
       
  @Column(name = "P4_1_T1_VARONES")
        private Long p4_1_t1_varones;

        @Column(name = "P4_1_T1_MUJERES")
        private Long p4_1_t1_mujeres;

        @Column(name = "P4_1_T2_VARONES")
        private Long p4_1_t2_varones;

        @Column(name = "P4_1_T2_MUJERES")
        private Long p4_1_t2_mujeres;

        @Column(name = "P4_1_T3_VARONES")
        private Long p4_1_t3_varones;

        @Column(name = "P4_1_T3_MUJERES")
        private Long p4_1_t3_mujeres;

        @Column(name = "P4_1_TOTAL_HOMBRES")
        private Long p4_1_total_hombres;

        @Column(name = "P4_1_TOTAL_MUJERES")
        private Long p4_1_total_mujeres;

        @Column(name = "P4_2_A", length = 1)
        private String p4_2_a;

        @Column(name = "P4_2A_PMT", precision = 15, scale = 2)
        private BigDecimal p4_2a_pmt;

        @Column(name = "P4_2A_ESTADO", length = 1)
        private String p4_2a_estado;

        @Column(name = "P4_2A_OBSERVACIONES", length = 1010)
        private String p4_2a_observaciones;

        @Column(name = "P4_2_B", length = 1)
        private String p4_2_b;

        @Column(name = "P4_2B_PMT", precision = 15, scale = 2)
        private BigDecimal p4_2b_pmt;

        @Column(name = "P4_2B_ESTADO", length = 1)
        private String p4_2b_estado;

        @Column(name = "P4_2B_OBSERVACIONES", length = 1010)
        private String p4_2b_observaciones;

        @Column(name = "P4_2_C", length = 1)
        private String p4_2_c;

        @Column(name = "P4_2C_PMT", precision = 15, scale = 2)
        private BigDecimal p4_2c_pmt;

        @Column(name = "P4_2C_ESTADO", length = 1)
        private String p4_2c_estado;

        @Column(name = "P4_2C_OBSERVACIONES", length = 1010)
        private String p4_2c_observaciones;

        @Column(name = "P4_TOTAL_PMT")
        private BigDecimal p4_total_pmt;

        // Ahora sigo con el grupo P4_3_A... P4_3_F:


        @Column(name = "P4_3_2A")
        private Long p4_3_2a;

        @Column(name = "P4_3_3A", length = 1)
        private String p4_3_3a;

        @Column(name = "P4_3_4A")
        private Long p4_3_4a;

        @Column(name = "P4_3_5A", length = 1010)
        private String p4_3_5a;


        @Column(name = "P4_3_2B")
        private Long p4_3_2b;

        @Column(name = "P4_3_3B", length = 1)
        private String p4_3_3b;

        @Column(name = "P4_3_4B")
        private Long p4_3_4b;

        @Column(name = "P4_3_5B", length = 1010)
        private String p4_3_5b;

        @Column(name = "P4_3_2C")
        private Long p4_3_2c;

        @Column(name = "P4_3_3C", length = 1)
        private String p4_3_3c;

        @Column(name = "P4_3_4C")
        private Long p4_3_4c;

        @Column(name = "P4_3_5C", length = 1010)
        private String p4_3_5c;

        @Column(name = "P4_3_2D")
        private Long p4_3_2d;

        @Column(name = "P4_3_3D", length = 1)
        private String p4_3_3d;

        @Column(name = "P4_3_4D")
        private Long p4_3_4d;

        @Column(name = "P4_3_5D", length = 1010)
        private String p4_3_5d;

        @Column(name = "P4_3_2E")
        private Long p4_3_2e;

        @Column(name = "P4_3_3E", length = 1)
        private String p4_3_3e;

        @Column(name = "P4_3_4E")
        private Long p4_3_4e;

        @Column(name = "P4_3_5E", length = 1010)
        private String p4_3_5e;

        @Column(name = "P4_3_2F")
        private Long p4_3_2f;

        @Column(name = "P4_3_3F", length = 1)
        private String p4_3_3f;

        @Column(name = "P4_3_4F")
        private Long p4_3_4f;

        @Column(name = "P4_3_5F", length = 1010)
        private String p4_3_5f;

        // (Sigo con los siguientes grupos P4_4, P4_5, P4_6, etc.)

        @Column(name = "P4_4", length = 1)
        private String p4_4;

        @Column(name = "P4_4_1", length = 1)
        private String p4_4_1;

        @Column(name = "P4_4_2A", length = 1)
        private String p4_4_2a;

        @Column(name = "P4_4_2B", length = 1)
        private String p4_4_2b;

        @Column(name = "P4_4_2C", length = 1)
        private String p4_4_2c;

        @Column(name = "P4_4_2D", length = 1)
        private String p4_4_2d;

        @Column(name = "P4_4_2E", length = 1)
        private String p4_4_2e;

        @Column(name = "P4_4_2E_DETALLE", length = 1010)
        private String p4_4_2eDetalle;

        @Column(name = "P4_5", length = 1)
        private String p4_5;

        @Column(name = "P4_5_DETALLE", length = 1010)
        private String p4_5Detalle;

        @Column(name = "P4_6_1", length = 1)
        private String p4_6_1;

        @Column(name = "P4_6_2", length = 1)
        private String p4_6_2;

        @Column(name = "P4_6_3", length = 1)
        private String p4_6_3;

        @Column(name = "P4_6_4", length = 1)
        private String p4_6_4;

        @Column(name = "P4_6_5", length = 1)
        private String p4_6_5;

        @Column(name = "P4_6_6", length = 1)
        private String p4_6_6;

        @Column(name = "P4_6_7", length = 1)
        private String p4_6_7;

        @Column(name = "P4_6_7_DETALLE", length = 1010)
        private String p4_6_7Detalle;

        @Column(name = "P4_7_1", length = 1)
        private String p4_7_1;

        @Column(name = "P4_7_2", length = 1)
        private String p4_7_2;

        @Column(name = "P4_7_3", length = 1)
        private String p4_7_3;

        @Column(name = "P4_7_4", length = 1)
        private String p4_7_4;

        @Column(name = "P4_7_4_DETALLE", length = 1010)
        private String p4_7_4Detalle;

        @Column(name = "P4_7_5", length = 1)
        private String p4_7_5;

        @Column(name = "P4_7_1_H")
        private Long p4_7_1_h;

        @Column(name = "P4_7_1_F")
        private Long p4_7_1_f;

        @Column(name = "P4_7_2_DETALLE", length = 1010)
        private String p4_7_2Detalle;

        @Column(name = "P4_8_1", length = 1)
        private String p4_8_1;

        @Column(name = "P4_8_2", length = 1)
        private String p4_8_2;

        @Column(name = "P4_8_3", length = 1)
        private String p4_8_3;

        @Column(name = "P4_8_4", length = 1)
        private String p4_8_4;

        @Column(name = "P4_8_5", length = 1)
        private String p4_8_5;

        @Column(name = "P4_8_1_DETALLE", length = 1010)
        private String p4_8_1Detalle;

        @Column(name = "COMENTARIOS", length = 1010)
        private String comentarios;

        @Column(name = "P4_9A", length = 1)
        private String p4_9a;

        @Column(name = "P4_9B", length = 1)
        private String p4_9b;

        @Column(name = "P4_9C", length = 1)
        private String p4_9c;

        @Column(name = "P4_9D", length = 1)
        private String p4_9d;

        @Column(name = "P4_9E", length = 1)
        private String p4_9e;

        @Column(name = "P4_9E_DETALLE", length = 1010)
        private String p4_9eDetalle;

        @Column(name = "P4_10A", length = 1)
        private String p4_10a;

        @Column(name = "P4_10B", length = 1)
        private String p4_10b;

        @Column(name = "P4_10C", length = 1)
        private String p4_10c;

        @Column(name = "P4_10D", length = 1)
        private String p4_10d;

        @Column(name = "P4_10E", length = 1)
        private String p4_10e;

        @Column(name = "P4_10E_DETALLE", length = 1010)
        private String p4_10eDetalle;

    @Column(name = "VALIDA_S4", length = 1)
    private String valida_s4;

    public Long getIdFichas4() {
        return idFichas4;
    }

    public void setIdFichas4(Long idFichas4) {
        this.idFichas4 = idFichas4;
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

    public String getEstado_s4() {
        return estado_s4;
    }

    public void setEstado_s4(String estado_s4) {
        this.estado_s4 = estado_s4;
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

    public Long getP4_1_t1_varones() {
        return p4_1_t1_varones;
    }

    public void setP4_1_t1_varones(Long p4_1_t1_varones) {
        this.p4_1_t1_varones = p4_1_t1_varones;
    }

    public Long getP4_1_t1_mujeres() {
        return p4_1_t1_mujeres;
    }

    public void setP4_1_t1_mujeres(Long p4_1_t1_mujeres) {
        this.p4_1_t1_mujeres = p4_1_t1_mujeres;
    }

    public Long getP4_1_t2_varones() {
        return p4_1_t2_varones;
    }

    public void setP4_1_t2_varones(Long p4_1_t2_varones) {
        this.p4_1_t2_varones = p4_1_t2_varones;
    }

    public Long getP4_1_t2_mujeres() {
        return p4_1_t2_mujeres;
    }

    public void setP4_1_t2_mujeres(Long p4_1_t2_mujeres) {
        this.p4_1_t2_mujeres = p4_1_t2_mujeres;
    }

    public Long getP4_1_t3_varones() {
        return p4_1_t3_varones;
    }

    public void setP4_1_t3_varones(Long p4_1_t3_varones) {
        this.p4_1_t3_varones = p4_1_t3_varones;
    }

    public Long getP4_1_t3_mujeres() {
        return p4_1_t3_mujeres;
    }

    public void setP4_1_t3_mujeres(Long p4_1_t3_mujeres) {
        this.p4_1_t3_mujeres = p4_1_t3_mujeres;
    }

    public Long getP4_1_total_hombres() {
        return p4_1_total_hombres;
    }

    public void setP4_1_total_hombres(Long p4_1_total_hombres) {
        this.p4_1_total_hombres = p4_1_total_hombres;
    }

    public Long getP4_1_total_mujeres() {
        return p4_1_total_mujeres;
    }

    public void setP4_1_total_mujeres(Long p4_1_total_mujeres) {
        this.p4_1_total_mujeres = p4_1_total_mujeres;
    }

    public String getP4_2_a() {
        return p4_2_a;
    }

    public void setP4_2_a(String p4_2_a) {
        this.p4_2_a = p4_2_a;
    }

    public BigDecimal getP4_2a_pmt() {
        return p4_2a_pmt;
    }

    public void setP4_2a_pmt(BigDecimal p4_2a_pmt) {
        this.p4_2a_pmt = p4_2a_pmt;
    }

    public String getP4_2a_estado() {
        return p4_2a_estado;
    }

    public void setP4_2a_estado(String p4_2a_estado) {
        this.p4_2a_estado = p4_2a_estado;
    }

    public String getP4_2a_observaciones() {
        return p4_2a_observaciones;
    }

    public void setP4_2a_observaciones(String p4_2a_observaciones) {
        this.p4_2a_observaciones = p4_2a_observaciones;
    }

    public String getP4_2_b() {
        return p4_2_b;
    }

    public void setP4_2_b(String p4_2_b) {
        this.p4_2_b = p4_2_b;
    }

    public BigDecimal getP4_2b_pmt() {
        return p4_2b_pmt;
    }

    public void setP4_2b_pmt(BigDecimal p4_2b_pmt) {
        this.p4_2b_pmt = p4_2b_pmt;
    }

    public String getP4_2b_estado() {
        return p4_2b_estado;
    }

    public void setP4_2b_estado(String p4_2b_estado) {
        this.p4_2b_estado = p4_2b_estado;
    }

    public String getP4_2b_observaciones() {
        return p4_2b_observaciones;
    }

    public void setP4_2b_observaciones(String p4_2b_observaciones) {
        this.p4_2b_observaciones = p4_2b_observaciones;
    }

    public String getP4_2_c() {
        return p4_2_c;
    }

    public void setP4_2_c(String p4_2_c) {
        this.p4_2_c = p4_2_c;
    }

    public BigDecimal getP4_2c_pmt() {
        return p4_2c_pmt;
    }

    public void setP4_2c_pmt(BigDecimal p4_2c_pmt) {
        this.p4_2c_pmt = p4_2c_pmt;
    }

    public String getP4_2c_estado() {
        return p4_2c_estado;
    }

    public void setP4_2c_estado(String p4_2c_estado) {
        this.p4_2c_estado = p4_2c_estado;
    }

    public String getP4_2c_observaciones() {
        return p4_2c_observaciones;
    }

    public void setP4_2c_observaciones(String p4_2c_observaciones) {
        this.p4_2c_observaciones = p4_2c_observaciones;
    }

    public BigDecimal getP4_total_pmt() {
        return p4_total_pmt;
    }

    public void setP4_total_pmt(BigDecimal p4_total_pmt) {
        this.p4_total_pmt = p4_total_pmt;
    }

    public Long getP4_3_2a() {
        return p4_3_2a;
    }

    public void setP4_3_2a(Long p4_3_2a) {
        this.p4_3_2a = p4_3_2a;
    }

    public String getP4_3_3a() {
        return p4_3_3a;
    }

    public void setP4_3_3a(String p4_3_3a) {
        this.p4_3_3a = p4_3_3a;
    }

    public Long getP4_3_4a() {
        return p4_3_4a;
    }

    public void setP4_3_4a(Long p4_3_4a) {
        this.p4_3_4a = p4_3_4a;
    }

    public String getP4_3_5a() {
        return p4_3_5a;
    }

    public void setP4_3_5a(String p4_3_5a) {
        this.p4_3_5a = p4_3_5a;
    }

    public Long getP4_3_2b() {
        return p4_3_2b;
    }

    public void setP4_3_2b(Long p4_3_2b) {
        this.p4_3_2b = p4_3_2b;
    }

    public String getP4_3_3b() {
        return p4_3_3b;
    }

    public void setP4_3_3b(String p4_3_3b) {
        this.p4_3_3b = p4_3_3b;
    }

    public Long getP4_3_4b() {
        return p4_3_4b;
    }

    public void setP4_3_4b(Long p4_3_4b) {
        this.p4_3_4b = p4_3_4b;
    }

    public String getP4_3_5b() {
        return p4_3_5b;
    }

    public void setP4_3_5b(String p4_3_5b) {
        this.p4_3_5b = p4_3_5b;
    }

    public Long getP4_3_2c() {
        return p4_3_2c;
    }

    public void setP4_3_2c(Long p4_3_2c) {
        this.p4_3_2c = p4_3_2c;
    }

    public String getP4_3_3c() {
        return p4_3_3c;
    }

    public void setP4_3_3c(String p4_3_3c) {
        this.p4_3_3c = p4_3_3c;
    }

    public Long getP4_3_4c() {
        return p4_3_4c;
    }

    public void setP4_3_4c(Long p4_3_4c) {
        this.p4_3_4c = p4_3_4c;
    }

    public String getP4_3_5c() {
        return p4_3_5c;
    }

    public void setP4_3_5c(String p4_3_5c) {
        this.p4_3_5c = p4_3_5c;
    }

    public Long getP4_3_2d() {
        return p4_3_2d;
    }

    public void setP4_3_2d(Long p4_3_2d) {
        this.p4_3_2d = p4_3_2d;
    }

    public String getP4_3_3d() {
        return p4_3_3d;
    }

    public void setP4_3_3d(String p4_3_3d) {
        this.p4_3_3d = p4_3_3d;
    }

    public Long getP4_3_4d() {
        return p4_3_4d;
    }

    public void setP4_3_4d(Long p4_3_4d) {
        this.p4_3_4d = p4_3_4d;
    }

    public String getP4_3_5d() {
        return p4_3_5d;
    }

    public void setP4_3_5d(String p4_3_5d) {
        this.p4_3_5d = p4_3_5d;
    }

    public Long getP4_3_2e() {
        return p4_3_2e;
    }

    public void setP4_3_2e(Long p4_3_2e) {
        this.p4_3_2e = p4_3_2e;
    }

    public String getP4_3_3e() {
        return p4_3_3e;
    }

    public void setP4_3_3e(String p4_3_3e) {
        this.p4_3_3e = p4_3_3e;
    }

    public Long getP4_3_4e() {
        return p4_3_4e;
    }

    public void setP4_3_4e(Long p4_3_4e) {
        this.p4_3_4e = p4_3_4e;
    }

    public String getP4_3_5e() {
        return p4_3_5e;
    }

    public void setP4_3_5e(String p4_3_5e) {
        this.p4_3_5e = p4_3_5e;
    }

    public Long getP4_3_2f() {
        return p4_3_2f;
    }

    public void setP4_3_2f(Long p4_3_2f) {
        this.p4_3_2f = p4_3_2f;
    }

    public String getP4_3_3f() {
        return p4_3_3f;
    }

    public void setP4_3_3f(String p4_3_3f) {
        this.p4_3_3f = p4_3_3f;
    }

    public Long getP4_3_4f() {
        return p4_3_4f;
    }

    public void setP4_3_4f(Long p4_3_4f) {
        this.p4_3_4f = p4_3_4f;
    }

    public String getP4_3_5f() {
        return p4_3_5f;
    }

    public void setP4_3_5f(String p4_3_5f) {
        this.p4_3_5f = p4_3_5f;
    }

    public String getP4_4() {
        return p4_4;
    }

    public void setP4_4(String p4_4) {
        this.p4_4 = p4_4;
    }

    public String getP4_4_1() {
        return p4_4_1;
    }

    public void setP4_4_1(String p4_4_1) {
        this.p4_4_1 = p4_4_1;
    }

    public String getP4_4_2a() {
        return p4_4_2a;
    }

    public void setP4_4_2a(String p4_4_2a) {
        this.p4_4_2a = p4_4_2a;
    }

    public String getP4_4_2b() {
        return p4_4_2b;
    }

    public void setP4_4_2b(String p4_4_2b) {
        this.p4_4_2b = p4_4_2b;
    }

    public String getP4_4_2c() {
        return p4_4_2c;
    }

    public void setP4_4_2c(String p4_4_2c) {
        this.p4_4_2c = p4_4_2c;
    }

    public String getP4_4_2d() {
        return p4_4_2d;
    }

    public void setP4_4_2d(String p4_4_2d) {
        this.p4_4_2d = p4_4_2d;
    }

    public String getP4_4_2e() {
        return p4_4_2e;
    }

    public void setP4_4_2e(String p4_4_2e) {
        this.p4_4_2e = p4_4_2e;
    }

    public String getP4_4_2eDetalle() {
        return p4_4_2eDetalle;
    }

    public void setP4_4_2eDetalle(String p4_4_2eDetalle) {
        this.p4_4_2eDetalle = p4_4_2eDetalle;
    }

    public String getP4_5() {
        return p4_5;
    }

    public void setP4_5(String p4_5) {
        this.p4_5 = p4_5;
    }

    public String getP4_5Detalle() {
        return p4_5Detalle;
    }

    public void setP4_5Detalle(String p4_5Detalle) {
        this.p4_5Detalle = p4_5Detalle;
    }

    public String getP4_6_1() {
        return p4_6_1;
    }

    public void setP4_6_1(String p4_6_1) {
        this.p4_6_1 = p4_6_1;
    }

    public String getP4_6_2() {
        return p4_6_2;
    }

    public void setP4_6_2(String p4_6_2) {
        this.p4_6_2 = p4_6_2;
    }

    public String getP4_6_3() {
        return p4_6_3;
    }

    public void setP4_6_3(String p4_6_3) {
        this.p4_6_3 = p4_6_3;
    }

    public String getP4_6_4() {
        return p4_6_4;
    }

    public void setP4_6_4(String p4_6_4) {
        this.p4_6_4 = p4_6_4;
    }

    public String getP4_6_5() {
        return p4_6_5;
    }

    public void setP4_6_5(String p4_6_5) {
        this.p4_6_5 = p4_6_5;
    }

    public String getP4_6_6() {
        return p4_6_6;
    }

    public void setP4_6_6(String p4_6_6) {
        this.p4_6_6 = p4_6_6;
    }

    public String getP4_6_7() {
        return p4_6_7;
    }

    public void setP4_6_7(String p4_6_7) {
        this.p4_6_7 = p4_6_7;
    }

    public String getP4_6_7Detalle() {
        return p4_6_7Detalle;
    }

    public void setP4_6_7Detalle(String p4_6_7Detalle) {
        this.p4_6_7Detalle = p4_6_7Detalle;
    }

    public String getP4_7_1() {
        return p4_7_1;
    }

    public void setP4_7_1(String p4_7_1) {
        this.p4_7_1 = p4_7_1;
    }

    public String getP4_7_2() {
        return p4_7_2;
    }

    public void setP4_7_2(String p4_7_2) {
        this.p4_7_2 = p4_7_2;
    }

    public String getP4_7_3() {
        return p4_7_3;
    }

    public void setP4_7_3(String p4_7_3) {
        this.p4_7_3 = p4_7_3;
    }

    public String getP4_7_4() {
        return p4_7_4;
    }

    public void setP4_7_4(String p4_7_4) {
        this.p4_7_4 = p4_7_4;
    }

    public String getP4_7_4Detalle() {
        return p4_7_4Detalle;
    }

    public void setP4_7_4Detalle(String p4_7_4Detalle) {
        this.p4_7_4Detalle = p4_7_4Detalle;
    }

    public String getP4_7_5() {
        return p4_7_5;
    }

    public void setP4_7_5(String p4_7_5) {
        this.p4_7_5 = p4_7_5;
    }

    public Long getP4_7_1_h() {
        return p4_7_1_h;
    }

    public void setP4_7_1_h(Long p4_7_1_h) {
        this.p4_7_1_h = p4_7_1_h;
    }

    public Long getP4_7_1_f() {
        return p4_7_1_f;
    }

    public void setP4_7_1_f(Long p4_7_1_f) {
        this.p4_7_1_f = p4_7_1_f;
    }

    public String getP4_7_2Detalle() {
        return p4_7_2Detalle;
    }

    public void setP4_7_2Detalle(String p4_7_2Detalle) {
        this.p4_7_2Detalle = p4_7_2Detalle;
    }

    public String getP4_8_1() {
        return p4_8_1;
    }

    public void setP4_8_1(String p4_8_1) {
        this.p4_8_1 = p4_8_1;
    }

    public String getP4_8_2() {
        return p4_8_2;
    }

    public void setP4_8_2(String p4_8_2) {
        this.p4_8_2 = p4_8_2;
    }

    public String getP4_8_3() {
        return p4_8_3;
    }

    public void setP4_8_3(String p4_8_3) {
        this.p4_8_3 = p4_8_3;
    }

    public String getP4_8_4() {
        return p4_8_4;
    }

    public void setP4_8_4(String p4_8_4) {
        this.p4_8_4 = p4_8_4;
    }

    public String getP4_8_5() {
        return p4_8_5;
    }

    public void setP4_8_5(String p4_8_5) {
        this.p4_8_5 = p4_8_5;
    }

    public String getP4_8_1Detalle() {
        return p4_8_1Detalle;
    }

    public void setP4_8_1Detalle(String p4_8_1Detalle) {
        this.p4_8_1Detalle = p4_8_1Detalle;
    }

    public String getComentarios() {
        return comentarios;
    }

    public void setComentarios(String comentarios) {
        this.comentarios = comentarios;
    }

    public String getP4_9a() {
        return p4_9a;
    }

    public void setP4_9a(String p4_9a) {
        this.p4_9a = p4_9a;
    }

    public String getP4_9b() {
        return p4_9b;
    }

    public void setP4_9b(String p4_9b) {
        this.p4_9b = p4_9b;
    }

    public String getP4_9c() {
        return p4_9c;
    }

    public void setP4_9c(String p4_9c) {
        this.p4_9c = p4_9c;
    }

    public String getP4_9d() {
        return p4_9d;
    }

    public void setP4_9d(String p4_9d) {
        this.p4_9d = p4_9d;
    }

    public String getP4_9e() {
        return p4_9e;
    }

    public void setP4_9e(String p4_9e) {
        this.p4_9e = p4_9e;
    }

    public String getP4_9eDetalle() {
        return p4_9eDetalle;
    }

    public void setP4_9eDetalle(String p4_9eDetalle) {
        this.p4_9eDetalle = p4_9eDetalle;
    }

    public String getP4_10a() {
        return p4_10a;
    }

    public void setP4_10a(String p4_10a) {
        this.p4_10a = p4_10a;
    }

    public String getP4_10b() {
        return p4_10b;
    }

    public void setP4_10b(String p4_10b) {
        this.p4_10b = p4_10b;
    }

    public String getP4_10c() {
        return p4_10c;
    }

    public void setP4_10c(String p4_10c) {
        this.p4_10c = p4_10c;
    }

    public String getP4_10d() {
        return p4_10d;
    }

    public void setP4_10d(String p4_10d) {
        this.p4_10d = p4_10d;
    }

    public String getP4_10e() {
        return p4_10e;
    }

    public void setP4_10e(String p4_10e) {
        this.p4_10e = p4_10e;
    }

    public String getP4_10eDetalle() {
        return p4_10eDetalle;
    }

    public void setP4_10eDetalle(String p4_10eDetalle) {
        this.p4_10eDetalle = p4_10eDetalle;
    }

    public String getValida_s4() {
        return valida_s4;
    }

    public void setValida_s4(String valida_s4) {
        this.valida_s4 = valida_s4;
    }


    


}
