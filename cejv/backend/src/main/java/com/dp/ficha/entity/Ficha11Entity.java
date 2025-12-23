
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
@Table(name = "JUVENILES_FICHA_S11", schema = "SIGA")
public class Ficha11Entity {

    @Id
    @Column(name = "ID_FICHA_S11")
    private Long idFichas11;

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

    @Column(name = "ESTADO_S11", length = 1)
    private String estado_s11;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;

     @Column(name = "VALIDA_S11")
    private String valida_s11;
    /////////
    

    @Column(name = "P11_1", length = 1)
private String p11_1;

@Column(name = "P11_1_1_NINIO")
private Integer p11_1_1_ninio;

@Column(name = "P11_1_2_NINIA")
private Integer p11_1_2_ninia;

@Column(name = "P11_1_3A", length = 1)
private String p11_1_3a;

@Column(name = "P11_1_3B", length = 1)
private String p11_1_3b;

@Column(name = "P11_1_3C", length = 1)
private String p11_1_3c;

@Column(name = "P11_1_3D", length = 1)
private String p11_1_3d;

@Column(name = "P11_1_3E", length = 1)
private String p11_1_3e;

@Column(name = "P11_1_3F", length = 1)
private String p11_1_3f;

@Column(name = "P11_1_3G", length = 1)
private String p11_1_3g;

@Column(name = "P11_1_3G_DETALLE", length = 1010)
private String p11_1_3g_detalle;

@Column(name = "P11_2", length = 1)
private String p11_2;

@Column(name = "P11_2_1", length = 1010)
private String p11_2_1;

@Column(name = "P11_3", length = 1)
private String p11_3;

@Column(name = "P11_3_1", length = 1010)
private String p11_3_1;

@Column(name = "P11_3_2", length = 1)
private String p11_3_2;

@Column(name = "P11_4", length = 1010)
private String p11_4;

@Column(name = "P11_4_1", length = 1)
private String p11_4_1;

@Column(name = "P11_4_2", length = 1)
private String p11_4_2;

@Column(name = "P11_4_3", length = 1)
private String p11_4_3;

@Column(name = "P11_4_3_1DETALLE", length = 1010)
private String p11_4_3_1detalle;

@Column(name = "P11_5", length = 1)
private String p11_5;

@Column(name = "P11_5_1DETALLAR", length = 1010)
private String p11_5_1detallar;

@Column(name = "P11_6A", length = 1)
private String p11_6a;

@Column(name = "P11_6B", length = 1)
private String p11_6b;

@Column(name = "P11_6C", length = 1)
private String p11_6c;

@Column(name = "P11_6D", length = 1)
private String p11_6d;

@Column(name = "P11_6D_DETALLE", length = 1010)
private String p11_6d_detalle;

@Column(name = "P11_6E", length = 1)
private String p11_6e;

@Column(name = "P11_7", length = 1)
private String p11_7;

@Column(name = "P11_8", length = 1010)
private String p11_8;

@Column(name = "P11_9", length = 1)
private String p11_9;

@Column(name = "P11_9_1", length = 1010)
private String p11_9_1;

@Column(name = "P11_10_1_14")
private Integer p11_10_1_14;

@Column(name = "P11_10_1_15")
private Integer p11_10_1_15;

@Column(name = "P11_10_1_16")
private Integer p11_10_1_16;

@Column(name = "P11_10_1_17")
private Integer p11_10_1_17;

@Column(name = "P11_10_1_18")
private Integer p11_10_1_18;

@Column(name = "P11_10_1_19")
private Integer p11_10_1_19;

@Column(name = "P11_10_1_20")
private Integer p11_10_1_20;

@Column(name = "P11_10_1_21")
private Integer p11_10_1_21;

@Column(name = "P11_10_1_22")
private Integer p11_10_1_22;

@Column(name = "P11_10_1_23")
private Integer p11_10_1_23;

@Column(name = "P11_10_1_24")
private Integer p11_10_1_24;

@Column(name = "P11_10_1_25")
private Integer p11_10_1_25;

@Column(name = "P11_10_1_26")
private Integer p11_10_1_26;

@Column(name = "P11_10_1_27")
private Integer p11_10_1_27;

@Column(name = "P11_10_2_14")
private Integer p11_10_2_14;

@Column(name = "P11_10_2_15")
private Integer p11_10_2_15;

@Column(name = "P11_10_2_16")
private Integer p11_10_2_16;

@Column(name = "P11_10_2_17")
private Integer p11_10_2_17;

@Column(name = "P11_10_2_18")
private Integer p11_10_2_18;

@Column(name = "P11_10_2_19")
private Integer p11_10_2_19;

@Column(name = "P11_10_2_20")
private Integer p11_10_2_20;

@Column(name = "P11_10_2_21")
private Integer p11_10_2_21;

@Column(name = "P11_10_2_22")
private Integer p11_10_2_22;

@Column(name = "P11_10_2_23")
private Integer p11_10_2_23;

@Column(name = "P11_10_2_24")
private Integer p11_10_2_24;

@Column(name = "P11_10_2_25")
private Integer p11_10_2_25;

@Column(name = "P11_10_2_26")
private Integer p11_10_2_26;

@Column(name = "P11_10_2_27")
private Integer p11_10_2_27;


@Column(name = "P11_10_TOTAL")
private Integer p11_10_total;


@Column(name = "COMENTARIO_FINAL", length = 1010)
private String comentario_final;

@Column(name = "DECLARACION", length = 1)
private String declaracion;

public Long getIdFichas11() {
    return idFichas11;
}

public void setIdFichas11(Long idFichas11) {
    this.idFichas11 = idFichas11;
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

public String getEstado_s11() {
    return estado_s11;
}

public void setEstado_s11(String estado_s11) {
    this.estado_s11 = estado_s11;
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

public String getValida_s11() {
    return valida_s11;
}

public void setValida_s11(String valida_s11) {
    this.valida_s11 = valida_s11;
}

public String getP11_1() {
    return p11_1;
}

public void setP11_1(String p11_1) {
    this.p11_1 = p11_1;
}

public Integer getP11_1_1_ninio() {
    return p11_1_1_ninio;
}

public void setP11_1_1_ninio(Integer p11_1_1_ninio) {
    this.p11_1_1_ninio = p11_1_1_ninio;
}

public Integer getP11_1_2_ninia() {
    return p11_1_2_ninia;
}

public void setP11_1_2_ninia(Integer p11_1_2_ninia) {
    this.p11_1_2_ninia = p11_1_2_ninia;
}

public String getP11_1_3a() {
    return p11_1_3a;
}

public void setP11_1_3a(String p11_1_3a) {
    this.p11_1_3a = p11_1_3a;
}

public String getP11_1_3b() {
    return p11_1_3b;
}

public void setP11_1_3b(String p11_1_3b) {
    this.p11_1_3b = p11_1_3b;
}

public String getP11_1_3c() {
    return p11_1_3c;
}

public void setP11_1_3c(String p11_1_3c) {
    this.p11_1_3c = p11_1_3c;
}

public String getP11_1_3d() {
    return p11_1_3d;
}

public void setP11_1_3d(String p11_1_3d) {
    this.p11_1_3d = p11_1_3d;
}

public String getP11_1_3e() {
    return p11_1_3e;
}

public void setP11_1_3e(String p11_1_3e) {
    this.p11_1_3e = p11_1_3e;
}

public String getP11_1_3f() {
    return p11_1_3f;
}

public void setP11_1_3f(String p11_1_3f) {
    this.p11_1_3f = p11_1_3f;
}

public String getP11_1_3g() {
    return p11_1_3g;
}

public void setP11_1_3g(String p11_1_3g) {
    this.p11_1_3g = p11_1_3g;
}

public String getP11_1_3g_detalle() {
    return p11_1_3g_detalle;
}

public void setP11_1_3g_detalle(String p11_1_3g_detalle) {
    this.p11_1_3g_detalle = p11_1_3g_detalle;
}

public String getP11_2() {
    return p11_2;
}

public void setP11_2(String p11_2) {
    this.p11_2 = p11_2;
}

public String getP11_2_1() {
    return p11_2_1;
}

public void setP11_2_1(String p11_2_1) {
    this.p11_2_1 = p11_2_1;
}

public String getP11_3() {
    return p11_3;
}

public void setP11_3(String p11_3) {
    this.p11_3 = p11_3;
}

public String getP11_3_1() {
    return p11_3_1;
}

public void setP11_3_1(String p11_3_1) {
    this.p11_3_1 = p11_3_1;
}

public String getP11_3_2() {
    return p11_3_2;
}

public void setP11_3_2(String p11_3_2) {
    this.p11_3_2 = p11_3_2;
}

public String getP11_4() {
    return p11_4;
}

public void setP11_4(String p11_4) {
    this.p11_4 = p11_4;
}

public String getP11_4_1() {
    return p11_4_1;
}

public void setP11_4_1(String p11_4_1) {
    this.p11_4_1 = p11_4_1;
}

public String getP11_4_2() {
    return p11_4_2;
}

public void setP11_4_2(String p11_4_2) {
    this.p11_4_2 = p11_4_2;
}

public String getP11_4_3() {
    return p11_4_3;
}

public void setP11_4_3(String p11_4_3) {
    this.p11_4_3 = p11_4_3;
}

public String getP11_4_3_1detalle() {
    return p11_4_3_1detalle;
}

public void setP11_4_3_1detalle(String p11_4_3_1detalle) {
    this.p11_4_3_1detalle = p11_4_3_1detalle;
}

public String getP11_5() {
    return p11_5;
}

public void setP11_5(String p11_5) {
    this.p11_5 = p11_5;
}

public String getP11_5_1detallar() {
    return p11_5_1detallar;
}

public void setP11_5_1detallar(String p11_5_1detallar) {
    this.p11_5_1detallar = p11_5_1detallar;
}

public String getP11_6a() {
    return p11_6a;
}

public void setP11_6a(String p11_6a) {
    this.p11_6a = p11_6a;
}

public String getP11_6b() {
    return p11_6b;
}

public void setP11_6b(String p11_6b) {
    this.p11_6b = p11_6b;
}

public String getP11_6c() {
    return p11_6c;
}

public void setP11_6c(String p11_6c) {
    this.p11_6c = p11_6c;
}

public String getP11_6d() {
    return p11_6d;
}

public void setP11_6d(String p11_6d) {
    this.p11_6d = p11_6d;
}

public String getP11_6d_detalle() {
    return p11_6d_detalle;
}

public void setP11_6d_detalle(String p11_6d_detalle) {
    this.p11_6d_detalle = p11_6d_detalle;
}

public String getP11_6e() {
    return p11_6e;
}

public void setP11_6e(String p11_6e) {
    this.p11_6e = p11_6e;
}

public String getP11_7() {
    return p11_7;
}

public void setP11_7(String p11_7) {
    this.p11_7 = p11_7;
}

public String getP11_8() {
    return p11_8;
}

public void setP11_8(String p11_8) {
    this.p11_8 = p11_8;
}

public String getP11_9() {
    return p11_9;
}

public void setP11_9(String p11_9) {
    this.p11_9 = p11_9;
}

public String getP11_9_1() {
    return p11_9_1;
}

public void setP11_9_1(String p11_9_1) {
    this.p11_9_1 = p11_9_1;
}

public Integer getP11_10_1_14() {
    return p11_10_1_14;
}

public void setP11_10_1_14(Integer p11_10_1_14) {
    this.p11_10_1_14 = p11_10_1_14;
}

public Integer getP11_10_1_15() {
    return p11_10_1_15;
}

public void setP11_10_1_15(Integer p11_10_1_15) {
    this.p11_10_1_15 = p11_10_1_15;
}

public Integer getP11_10_1_16() {
    return p11_10_1_16;
}

public void setP11_10_1_16(Integer p11_10_1_16) {
    this.p11_10_1_16 = p11_10_1_16;
}

public Integer getP11_10_1_17() {
    return p11_10_1_17;
}

public void setP11_10_1_17(Integer p11_10_1_17) {
    this.p11_10_1_17 = p11_10_1_17;
}

public Integer getP11_10_1_18() {
    return p11_10_1_18;
}

public void setP11_10_1_18(Integer p11_10_1_18) {
    this.p11_10_1_18 = p11_10_1_18;
}

public Integer getP11_10_1_19() {
    return p11_10_1_19;
}

public void setP11_10_1_19(Integer p11_10_1_19) {
    this.p11_10_1_19 = p11_10_1_19;
}

public Integer getP11_10_1_20() {
    return p11_10_1_20;
}

public void setP11_10_1_20(Integer p11_10_1_20) {
    this.p11_10_1_20 = p11_10_1_20;
}

public Integer getP11_10_1_21() {
    return p11_10_1_21;
}

public void setP11_10_1_21(Integer p11_10_1_21) {
    this.p11_10_1_21 = p11_10_1_21;
}

public Integer getP11_10_1_22() {
    return p11_10_1_22;
}

public void setP11_10_1_22(Integer p11_10_1_22) {
    this.p11_10_1_22 = p11_10_1_22;
}

public Integer getP11_10_1_23() {
    return p11_10_1_23;
}

public void setP11_10_1_23(Integer p11_10_1_23) {
    this.p11_10_1_23 = p11_10_1_23;
}

public Integer getP11_10_1_24() {
    return p11_10_1_24;
}

public void setP11_10_1_24(Integer p11_10_1_24) {
    this.p11_10_1_24 = p11_10_1_24;
}

public Integer getP11_10_1_25() {
    return p11_10_1_25;
}

public void setP11_10_1_25(Integer p11_10_1_25) {
    this.p11_10_1_25 = p11_10_1_25;
}

public Integer getP11_10_1_26() {
    return p11_10_1_26;
}

public void setP11_10_1_26(Integer p11_10_1_26) {
    this.p11_10_1_26 = p11_10_1_26;
}

public Integer getP11_10_1_27() {
    return p11_10_1_27;
}

public void setP11_10_1_27(Integer p11_10_1_27) {
    this.p11_10_1_27 = p11_10_1_27;
}

public Integer getP11_10_2_14() {
    return p11_10_2_14;
}

public void setP11_10_2_14(Integer p11_10_2_14) {
    this.p11_10_2_14 = p11_10_2_14;
}

public Integer getP11_10_2_15() {
    return p11_10_2_15;
}

public void setP11_10_2_15(Integer p11_10_2_15) {
    this.p11_10_2_15 = p11_10_2_15;
}

public Integer getP11_10_2_16() {
    return p11_10_2_16;
}

public void setP11_10_2_16(Integer p11_10_2_16) {
    this.p11_10_2_16 = p11_10_2_16;
}

public Integer getP11_10_2_17() {
    return p11_10_2_17;
}

public void setP11_10_2_17(Integer p11_10_2_17) {
    this.p11_10_2_17 = p11_10_2_17;
}

public Integer getP11_10_2_18() {
    return p11_10_2_18;
}

public void setP11_10_2_18(Integer p11_10_2_18) {
    this.p11_10_2_18 = p11_10_2_18;
}

public Integer getP11_10_2_19() {
    return p11_10_2_19;
}

public void setP11_10_2_19(Integer p11_10_2_19) {
    this.p11_10_2_19 = p11_10_2_19;
}

public Integer getP11_10_2_20() {
    return p11_10_2_20;
}

public void setP11_10_2_20(Integer p11_10_2_20) {
    this.p11_10_2_20 = p11_10_2_20;
}

public Integer getP11_10_2_21() {
    return p11_10_2_21;
}

public void setP11_10_2_21(Integer p11_10_2_21) {
    this.p11_10_2_21 = p11_10_2_21;
}

public Integer getP11_10_2_22() {
    return p11_10_2_22;
}

public void setP11_10_2_22(Integer p11_10_2_22) {
    this.p11_10_2_22 = p11_10_2_22;
}

public Integer getP11_10_2_23() {
    return p11_10_2_23;
}

public void setP11_10_2_23(Integer p11_10_2_23) {
    this.p11_10_2_23 = p11_10_2_23;
}

public Integer getP11_10_2_24() {
    return p11_10_2_24;
}

public void setP11_10_2_24(Integer p11_10_2_24) {
    this.p11_10_2_24 = p11_10_2_24;
}

public Integer getP11_10_2_25() {
    return p11_10_2_25;
}

public void setP11_10_2_25(Integer p11_10_2_25) {
    this.p11_10_2_25 = p11_10_2_25;
}

public Integer getP11_10_2_26() {
    return p11_10_2_26;
}

public void setP11_10_2_26(Integer p11_10_2_26) {
    this.p11_10_2_26 = p11_10_2_26;
}

public Integer getP11_10_2_27() {
    return p11_10_2_27;
}

public void setP11_10_2_27(Integer p11_10_2_27) {
    this.p11_10_2_27 = p11_10_2_27;
}

public Integer getP11_10_total() {
    return p11_10_total;
}

public void setP11_10_total(Integer p11_10_total) {
    this.p11_10_total = p11_10_total;
}

public String getComentario_final() {
    return comentario_final;
}

public void setComentario_final(String comentario_final) {
    this.comentario_final = comentario_final;
}

public String getDeclaracion() {
    return declaracion;
}

public void setDeclaracion(String declaracion) {
    this.declaracion = declaracion;
}


}
