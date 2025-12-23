package com.dp.ficha.dto;


import java.util.Date;

public class TerrenoDetalleDto {

    private Long idTerreno;
    private Long idFicha;
    private String codigo;
    private String condicion;
    private String condicionOtro;
    private String saneamientoLegal;
    private String propietario;
     private String propietarioOtro;
    private String inscritoSunarp;
    private String tipoDocumento;
     private String tipoDocumentoOtro;
    private String cuentaPlano;
    private String usoExclusivo;
    private Double areaTotal;
    private Double areaTechada;
    private Double areaDisponible;
    private String usuRegistro;
    private String usuActualiza;
    private Date fchRegistro;
    private Date fchActualiza;

    // Constructor completo
    public TerrenoDetalleDto(
        Long idTerreno,
        Long idFicha,
        String codigo,
        String condicion,
        String condicionOtro,
        String saneamientoLegal,
        String propietario,
        String propietarioOtro,
        String inscritoSunarp,
        String tipoDocumento,
        String tipoDocumentoOtro,
        String cuentaPlano,
        String usoExclusivo,
        Double areaTotal,
        Double areaTechada,
        Double areaDisponible,
        String usuRegistro,
        String usuActualiza,
        Date fchRegistro,
        Date fchActualiza
    ) {
        this.idTerreno = idTerreno;
        this.idFicha = idFicha;
        this.codigo = codigo;
        this.condicion = condicion;
        this.condicionOtro = condicionOtro;
        this.saneamientoLegal = saneamientoLegal;
        this.propietario = propietario;
        this.propietarioOtro = propietarioOtro;
        this.inscritoSunarp = inscritoSunarp;
        this.tipoDocumento = tipoDocumento;
        this.tipoDocumentoOtro = tipoDocumentoOtro;
        this.cuentaPlano = cuentaPlano;
        this.usoExclusivo = usoExclusivo;
        this.areaTotal = areaTotal;
        this.areaTechada = areaTechada;
        this.areaDisponible = areaDisponible;
        this.usuRegistro = usuRegistro;
        this.usuActualiza = usuActualiza;
        this.fchRegistro = fchRegistro;
        this.fchActualiza = fchActualiza;
    }

    public Long getIdTerreno() {
        return idTerreno;
    }

    public void setIdTerreno(Long idTerreno) {
        this.idTerreno = idTerreno;
    }

    public Long getIdFicha() {
        return idFicha;
    }

    public void setIdFicha(Long idFicha) {
        this.idFicha = idFicha;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public String getCondicion() {
        return condicion;
    }

    public void setCondicion(String condicion) {
        this.condicion = condicion;
    }

    public String getCondicionOtro() {
        return condicionOtro;
    }

    public void setCondicionOtro(String condicionOtro) {
        this.condicionOtro = condicionOtro;
    }

    public String getSaneamientoLegal() {
        return saneamientoLegal;
    }

    public void setSaneamientoLegal(String saneamientoLegal) {
        this.saneamientoLegal = saneamientoLegal;
    }

    public String getPropietario() {
        return propietario;
    }

    public void setPropietario(String propietario) {
        this.propietario = propietario;
    }

    public String getPropietarioOtro() {
        return propietarioOtro;
    }

    public void setPropietarioOtro(String propietarioOtro) {
        this.propietarioOtro = propietarioOtro;
    }

    public String getInscritoSunarp() {
        return inscritoSunarp;
    }

    public void setInscritoSunarp(String inscritoSunarp) {
        this.inscritoSunarp = inscritoSunarp;
    }

    public String getTipoDocumento() {
        return tipoDocumento;
    }

    public void setTipoDocumento(String tipoDocumento) {
        this.tipoDocumento = tipoDocumento;
    }

    public String getTipoDocumentoOtro() {
        return tipoDocumentoOtro;
    }

    public void setTipoDocumentoOtro(String tipoDocumentoOtro) {
        this.tipoDocumentoOtro = tipoDocumentoOtro;
    }

    public String getCuentaPlano() {
        return cuentaPlano;
    }

    public void setCuentaPlano(String cuentaPlano) {
        this.cuentaPlano = cuentaPlano;
    }

    public String getUsoExclusivo() {
        return usoExclusivo;
    }

    public void setUsoExclusivo(String usoExclusivo) {
        this.usoExclusivo = usoExclusivo;
    }

    public Double getAreaTotal() {
        return areaTotal;
    }

    public void setAreaTotal(Double areaTotal) {
        this.areaTotal = areaTotal;
    }

    public Double getAreaTechada() {
        return areaTechada;
    }

    public void setAreaTechada(Double areaTechada) {
        this.areaTechada = areaTechada;
    }

    public Double getAreaDisponible() {
        return areaDisponible;
    }

    public void setAreaDisponible(Double areaDisponible) {
        this.areaDisponible = areaDisponible;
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

   

   
}