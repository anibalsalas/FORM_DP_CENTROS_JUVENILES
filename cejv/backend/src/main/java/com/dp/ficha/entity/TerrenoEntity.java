package com.dp.ficha.entity;


import java.util.Date;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "JUVENILES_TERRENO_P2_1", schema = "SIGA")
public class TerrenoEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_TERRENO")
    private Long idTerreno;

    @Column(name = "ID_FICHA", nullable = false)
    private Long idFicha;

    @Column(name = "CODIGO", length = 100)
    private String codigo;

    @Column(name = "CONDICION", length = 100)
    private String condicion;

    @Column(name = "CONDICION_OTRO", length = 1000)
    private String condicionOtro;
    

    @Column(name = "SANEAMIENTO_LEGAL", length = 100)
    private String saneamientoLegal;

    @Column(name = "PROPIETARIO", length = 255)
    private String propietario;

    @Column(name = "PROPIETARIO_OTRO", length = 300)
    private String propietarioOtro;

    @Column(name = "INSCRITO_SUNARP", length = 10)
    private String inscritoSunarp;

    @Column(name = "TIPO_DOCUMENTO", length = 100)
    private String tipoDocumento;

    @Column(name = "TIPO_DOCUMENTO_OTRO", length = 1000)
    private String tipoDocumentoOtro;

    @Column(name = "CUENTA_PLANO", length = 10)
    private String cuentaPlano;

    @Column(name = "USO_EXCLUSIVO", length = 10)
    private String usoExclusivo;

    @Column(name = "AREA_TOTAL")
    private Double areaTotal;

    @Column(name = "AREA_TECHADA")
    private Double areaTechada;

    @Column(name = "AREA_DISPONIBLE")
    private Double areaDisponible;

    @Column(name = "USU_REGISTRO", length = 50)
    private String usuRegistro;

    @Column(name = "USU_ACTUALIZA", length = 50)
    private String usuActualiza;

    @Column(name = "FCH_REGISTRO")
    private Date fchRegistro;

    @Column(name = "FCH_ACTUALIZA")
    private Date fchActualiza;

    @OneToMany(mappedBy = "terreno", cascade = CascadeType.ALL)
    private List<EdificaEntity1> edificaciones;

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

    public List<EdificaEntity1> getEdificaciones() {
        return edificaciones;
    }

    public void setEdificaciones(List<EdificaEntity1> edificaciones) {
        this.edificaciones = edificaciones;
    }

    
    
    
}
