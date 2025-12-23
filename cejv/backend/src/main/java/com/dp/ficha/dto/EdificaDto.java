package com.dp.ficha.dto;

import java.math.BigDecimal;

import com.dp.ficha.entity.EdificaEntity1;

public class EdificaDto {

    private Long idEdifica;
    private Long idFicha;
    private String terrenoCodigo;
    private String edifica;
    private Long anio;
    private BigDecimal areaTechada;
    private Long npisos;
    private String estado;
    private String p7;
    private String p8;
    private String p9;
    private String p10;
    private String p10_otros;
    private String p11;
    private String p12;
    private String p13;
    private String p14;
    private String p15;
    private String p16;
    private String p17;
    private String p18;
    private String p19;
    private String p20;
    private String p21;
    private String p22;
    private String p23;
    private Long idTerreno;

    private String p24;
    private String p25;
    private String p26;
    private Long p27;
    private String p28;
    private Long p29;
    private String p30;
    private Long p31;
    private String p32;
    private Long p33;
    
    // Constructor vacío obligatorio
    public EdificaDto() {
    }

    //  Constructor que mapea desde la entidad
    public EdificaDto(EdificaEntity1 e) {
        this.idEdifica = e.getIdEdifica();
        this.idFicha = e.getIdFicha(); 
         this.terrenoCodigo = e.getTerrenoCodigo();
        this.edifica = e.getEdifica();
        this.anio = e.getAnio();
        this.areaTechada = e.getAreaTechada();
        this.npisos = e.getNpisos();
        this.estado = e.getEstado();
        this.p7 = e.getP7();
        this.p8 = e.getP8();
        this.p9 = e.getP9();
          this.p10 = e.getP10();
          this.p10_otros= e.getP10_otros();
            this.p11 = e.getP11();
              this.p12 = e.getP12();
                this.p13 = e.getP13();
                  this.p14 = e.getP14();
                    this.p15 = e.getP15();
                      this.p16 = e.getP16();
                        this.p17 = e.getP17();
                         this.p18 = e.getP18();
                        this.p19 = e.getP19();
                        this.p20 = e.getP20();
                        this.p21 = e.getP21();
                        this.p22 = e.getP22();
                        this.p23 = e.getP23();

                        this.p24 = e.getP24();
                        this.p25 = e.getP25();
                        this.p26 = e.getP26();
                        this.p27 = e.getP27();
                        this.p28 = e.getP28();
                        this.p29 = e.getP29();
                        this.p30 = e.getP30();
                        this.p31 = e.getP31();
                        this.p32 = e.getP32();
                        this.p33 = e.getP33();
        this.idTerreno = (e.getTerreno() != null) ? e.getTerreno().getIdTerreno() : null;
    }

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

    public Long getIdTerreno() {
        return idTerreno;
    }

    public void setIdTerreno(Long idTerreno) {
        this.idTerreno = idTerreno;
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

 
    

   
}
