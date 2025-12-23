
package com.dp.ficha.entity;

import java.math.BigDecimal;
import java.util.Date;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;


@Entity
@Table(name = "JUVENILES_EDIFICA_P2_2", schema = "SIGA")
public class EdificaEntity1 {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_EDIFICA")
    private Long idEdifica;

    @Column(name = "ID_FICHA", nullable = false)
    private Long idFicha;

     @Column(name = "TERRENOCODIGO", nullable = false)
    private String terrenoCodigo;

    
    @Column(name = "EDIFICA", length = 100)
    private String edifica;

    @Column(name = "ANIO")
    private Long anio;

    @Column(name = "AREA_TECHADA", precision = 10, scale = 2)
    private BigDecimal areaTechada;

    @Column(name = "NPISOS")
    private Long npisos;

    @Column(name = "ESTADO", length = 100)
    private String estado;

    @Column(name = "P7", length = 1)
    private String p7;

    @Column(name = "P8", length = 1)
    private String p8;

    @Column(name = "P9", length = 1)
    private String p9;


    @Column(name = "P10", length = 1)
    private String p10; 

    @Column(name = "P10_OTROS",length = 500 )
    private String p10_otros; 

    @Column(name = "P11", length = 1)
    private String p11;

    @Column(name = "P12", length = 1)
    private String p12;

    @Column(name = "P13", length = 1)
    private String p13;

    @Column(name = "P14", length = 1)
    private String p14;

    @Column(name = "P15", length = 1)
    private String p15;

    @Column(name = "P16", length = 1)
    private String p16;

    @Column(name = "P17", length = 1)
    private String p17;

    @Column(name = "P18", length = 1)
    private String p18;

    @Column(name = "P19", length = 1)
    private String p19;

    @Column(name = "P20", length = 1)
    private String p20;

    @Column(name = "P21", length = 1)
    private String p21;

    @Column(name = "P22", length = 1)
    private String p22;

    @Column(name = "P23", length = 1000)
    private String p23;



     @Column(name = "P24", length = 1)
    private String p24;

    @Column(name = "P25", length = 1)
    private String p25;

    @Column(name = "P26", length = 1)
    private String p26;

    @Column(name = "P27")
    private Long p27;

    @Column(name = "P28", length = 1)
    private String p28;

    @Column(name = "P29")
    private Long p29;

    @Column(name = "P30", length = 1)
    private String p30;

    @Column(name = "P31")
    private Long p31;

    @Column(name = "P32", length = 1)
    private String p32;

    @Column(name = "P33")
    private Long p33;

    @Column(name = "USU_REGISTRO", length = 50)
    private String usuRegistro;

    @Column(name = "USU_ACTUALIZA", length = 50)
    private String usuActualiza;

    @Column(name = "FCH_REGISTRO")
    private Date fchRegistro;

    @Column(name = "FCH_ACTUALIZA")
    private Date fchActualiza;

 

    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_TERRENO", nullable = false)
    private TerrenoEntity terreno;



    public Long getIdEdifica() {
        return idEdifica;
    }



    public void setIdEdifica(Long idEdifica) {
        this.idEdifica = idEdifica;
    }



    public Long getIdFicha() {
        return idFicha;
    }



    public void setIdFicha(Long idFicha) {
        this.idFicha = idFicha;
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



    public Long getAnio() {
        return anio;
    }



    public void setAnio(Long anio) {
        this.anio = anio;
    }



    public BigDecimal getAreaTechada() {
        return areaTechada;
    }



    public void setAreaTechada(BigDecimal areaTechada) {
        this.areaTechada = areaTechada;
    }



    public Long getNpisos() {
        return npisos;
    }



    public void setNpisos(Long npisos) {
        this.npisos = npisos;
    }



    public String getEstado() {
        return estado;
    }



    public void setEstado(String estado) {
        this.estado = estado;
    }



    public String getP7() {
        return p7;
    }



    public void setP7(String p7) {
        this.p7 = p7;
    }



    public String getP8() {
        return p8;
    }



    public void setP8(String p8) {
        this.p8 = p8;
    }



    public String getP9() {
        return p9;
    }



    public void setP9(String p9) {
        this.p9 = p9;
    }



    public String getP10() {
        return p10;
    }



    public void setP10(String p10) {
        this.p10 = p10;
    }



    public String getP10_otros() {
        return p10_otros;
    }



    public void setP10_otros(String p10_otros) {
        this.p10_otros = p10_otros;
    }



    public String getP11() {
        return p11;
    }



    public void setP11(String p11) {
        this.p11 = p11;
    }



    public String getP12() {
        return p12;
    }



    public void setP12(String p12) {
        this.p12 = p12;
    }



    public String getP13() {
        return p13;
    }



    public void setP13(String p13) {
        this.p13 = p13;
    }



    public String getP14() {
        return p14;
    }



    public void setP14(String p14) {
        this.p14 = p14;
    }



    public String getP15() {
        return p15;
    }



    public void setP15(String p15) {
        this.p15 = p15;
    }



    public String getP16() {
        return p16;
    }



    public void setP16(String p16) {
        this.p16 = p16;
    }



    public String getP17() {
        return p17;
    }



    public void setP17(String p17) {
        this.p17 = p17;
    }



    public String getP18() {
        return p18;
    }



    public void setP18(String p18) {
        this.p18 = p18;
    }



    public String getP19() {
        return p19;
    }



    public void setP19(String p19) {
        this.p19 = p19;
    }



    public String getP20() {
        return p20;
    }



    public void setP20(String p20) {
        this.p20 = p20;
    }



    public String getP21() {
        return p21;
    }



    public void setP21(String p21) {
        this.p21 = p21;
    }



    public String getP22() {
        return p22;
    }



    public void setP22(String p22) {
        this.p22 = p22;
    }



    public String getP23() {
        return p23;
    }



    public void setP23(String p23) {
        this.p23 = p23;
    }



    public String getP24() {
        return p24;
    }



    public void setP24(String p24) {
        this.p24 = p24;
    }



    public String getP25() {
        return p25;
    }



    public void setP25(String p25) {
        this.p25 = p25;
    }



    public String getP26() {
        return p26;
    }



    public void setP26(String p26) {
        this.p26 = p26;
    }



    public Long getP27() {
        return p27;
    }



    public void setP27(Long p27) {
        this.p27 = p27;
    }



    public String getP28() {
        return p28;
    }



    public void setP28(String p28) {
        this.p28 = p28;
    }



    public Long getP29() {
        return p29;
    }



    public void setP29(Long p29) {
        this.p29 = p29;
    }



    public String getP30() {
        return p30;
    }



    public void setP30(String p30) {
        this.p30 = p30;
    }



    public Long getP31() {
        return p31;
    }



    public void setP31(Long p31) {
        this.p31 = p31;
    }



    public String getP32() {
        return p32;
    }



    public void setP32(String p32) {
        this.p32 = p32;
    }



    public Long getP33() {
        return p33;
    }



    public void setP33(Long p33) {
        this.p33 = p33;
    }



    public String getUsuRegistro() {
        return usuRegistro;
    }



    public void setUsuRegistro(String usuRegistro) {
        this.usuRegistro = usuRegistro;
    }



    public String getUsuActualiza() {
        return usuActualiza;
    }



    public void setUsuActualiza(String usuActualiza) {
        this.usuActualiza = usuActualiza;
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



    public TerrenoEntity getTerreno() {
        return terreno;
    }



    public void setTerreno(TerrenoEntity terreno) {
        this.terreno = terreno;
    }




    


   
    
}


    
    

