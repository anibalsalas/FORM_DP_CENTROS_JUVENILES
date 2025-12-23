
package com.dp.ficha.entity;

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
@Table(name = "JUVENILES_FICHA", schema = "SIGA")
public class FichaEntity {



    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "ficha_seq")
    @SequenceGenerator(
    name = "ficha_seq",
    sequenceName = "SIGA.SEQ_JUVENILES_FICHA",  
    allocationSize = 1
    )
    @Column(name = "ID_FICHA")
    private Long idFicha;

    @Column(name = "ID_SESTABLECMNT")
    private Long idSestablecmnt;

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

    @Column(name = "ESTADO", length = 1)
    private String estado;

    @Column(name = "COD_UNICO", length = 20)
    private String codUnico;

    @Column(name = "NOM_COMISIONADO", length = 500)
    private String nomComisionado;

    @Column(name = "DNI_COMISIONADO", length = 20)
    private String dniComisionado;

    @Column(name = "CEL_COMISIONADO", length = 20)
    private String celComisionado;

    @Column(name = "FCH_SUPERVISION")
    private Date fchSupervision;

    @Column(name = "FCH_SUPERVISION_FIN")
    private Date fchSupervisionFin;

    @Column(name = "NOM_ENTIDAD", length = 500)
    private String nomEntidad;

    @Column(name = "DEPARTAMENTO", length = 100)
    private String departamento;

    @Column(name = "PROVINCIA", length = 100)
    private String provincia;

    @Column(name = "DISTRITO", length = 100)
    private String distrito;

    @Column(name = "CORREO_INSTITUCIONAL", length = 200)
    private String correoInstitucional;

    @Column(name = "TEL_INSTITUCIONAL", length = 20)
    private String telInstitucional;

    @Column(name = "ACEPTAR", length = 1)
    private String aceptar;

    @Column(name = "FLAG_VALIDAR", length = 1)
    private String flagValidar;

    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    @Temporal(TemporalType.DATE)
    private Date fchValida;

    @Column(name = "TXT_DESC_DEPE_TDE", length = 500)
    private String txt_desc_depe_tde;


    @Column(name = "CODI_DEPE_TDE", length = 4)
    private String codiDepeTde;

    @Column(name = "CORREO_ENTREVISTADOR", length = 500)
    private String correoEntrevistador;

    @Column(name = "TIPODOC_ENTREVISTADOR", length = 1)
    private String tipodocEntrevistador;

    @Column(name = "CATEGORIA", length = 1)
    private String categoria;

    @Column(name = "NOM_FUNCIONARIO", length = 200)
    private String nomFuncionario;

    @Column(name = "DNI_FUNCIONARIO")
    private Long dniFuncionario;

    @Column(name = "CARGO_FUNCIONARIO", length = 200)
    private String cargoFuncionario;

    @Column(name = "DOC_FUNCIONARIO", length = 100)
    private String docFuncionario;

    @Column(name = "PROFESION_FUNCIONARIO", length = 100)
    private String profesionFuncionario;

    @Column(name = "ESPECIALIDAD_FUNCIONARIO", length = 100)
    private String especialidadFuncionario;

    @Column(name = "CEL_FUNCIONARIO")
    private Long celFuncionario;

    @Column(name = "CORREO_FUNCIONARIO", length = 200)
    private String correoFuncionario;

    @Column(name = "FECHA_INICIOCARGO")
    @Temporal(TemporalType.DATE)
    private Date fechaInicioCargo;

    @Column(name = "ESTUDIOS_FUNCIONARIO", length = 1)
    private String estudiosFuncionario;

    @Column(name = "ESTUDIOS_FUNCIONARIO_OTROS", length = 1000)
    private String estudiosFuncionarioOtros;

    @Column(name = "NOM_UNIDAD", length = 198)
    private String nomUnidad;

    @Column(name = "DIRECCION_ENTIDAD", length = 198)
    private String direccion;

    public Long getIdFicha() {
        return idFicha;
    }

    public void setIdFicha(Long idFicha) {
        this.idFicha = idFicha;
    }

    public Long getIdSestablecmnt() {
        return idSestablecmnt;
    }

    public void setIdSestablecmnt(Long idSestablecmnt) {
        this.idSestablecmnt = idSestablecmnt;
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

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public String getCodUnico() {
        return codUnico;
    }

    public void setCodUnico(String codUnico) {
        this.codUnico = codUnico;
    }

    public String getNomComisionado() {
        return nomComisionado;
    }

    public void setNomComisionado(String nomComisionado) {
        this.nomComisionado = nomComisionado;
    }

    public String getDniComisionado() {
        return dniComisionado;
    }

    public void setDniComisionado(String dniComisionado) {
        this.dniComisionado = dniComisionado;
    }

    public String getCelComisionado() {
        return celComisionado;
    }

    public void setCelComisionado(String celComisionado) {
        this.celComisionado = celComisionado;
    }

    public Date getFchSupervision() {
        return fchSupervision;
    }

    public void setFchSupervision(Date fchSupervision) {
        this.fchSupervision = fchSupervision;
    }

    public Date getFchSupervisionFin() {
        return fchSupervisionFin;
    }

    public void setFchSupervisionFin(Date fchSupervisionFin) {
        this.fchSupervisionFin = fchSupervisionFin;
    }

    public String getNomEntidad() {
        return nomEntidad;
    }

    public void setNomEntidad(String nomEntidad) {
        this.nomEntidad = nomEntidad;
    }

    public String getDepartamento() {
        return departamento;
    }

    public void setDepartamento(String departamento) {
        this.departamento = departamento;
    }

    public String getProvincia() {
        return provincia;
    }

    public void setProvincia(String provincia) {
        this.provincia = provincia;
    }

    public String getDistrito() {
        return distrito;
    }

    public void setDistrito(String distrito) {
        this.distrito = distrito;
    }

    public String getCorreoInstitucional() {
        return correoInstitucional;
    }

    public void setCorreoInstitucional(String correoInstitucional) {
        this.correoInstitucional = correoInstitucional;
    }

    public String getTelInstitucional() {
        return telInstitucional;
    }

    public void setTelInstitucional(String telInstitucional) {
        this.telInstitucional = telInstitucional;
    }

    public String getAceptar() {
        return aceptar;
    }

    public void setAceptar(String aceptar) {
        this.aceptar = aceptar;
    }

    public String getFlagValidar() {
        return flagValidar;
    }

    public void setFlagValidar(String flagValidar) {
        this.flagValidar = flagValidar;
    }

    public String getUsuValida() {
        return usuValida;
    }

    public void setUsuValida(String usuValida) {
        this.usuValida = usuValida;
    }

    public Date getFchValida() {
        return fchValida;
    }

    public void setFchValida(Date fchValida) {
        this.fchValida = fchValida;
    }

    public String getTxt_desc_depe_tde() {
        return txt_desc_depe_tde;
    }

    public void setTxt_desc_depe_tde(String txt_desc_depe_tde) {
        this.txt_desc_depe_tde = txt_desc_depe_tde;
    }

    public String getCodiDepeTde() {
        return codiDepeTde;
    }

    public void setCodiDepeTde(String codiDepeTde) {
        this.codiDepeTde = codiDepeTde;
    }

    public String getCorreoEntrevistador() {
        return correoEntrevistador;
    }

    public void setCorreoEntrevistador(String correoEntrevistador) {
        this.correoEntrevistador = correoEntrevistador;
    }

    public String getTipodocEntrevistador() {
        return tipodocEntrevistador;
    }

    public void setTipodocEntrevistador(String tipodocEntrevistador) {
        this.tipodocEntrevistador = tipodocEntrevistador;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public String getNomFuncionario() {
        return nomFuncionario;
    }

    public void setNomFuncionario(String nomFuncionario) {
        this.nomFuncionario = nomFuncionario;
    }

    public Long getDniFuncionario() {
        return dniFuncionario;
    }

    public void setDniFuncionario(Long dniFuncionario) {
        this.dniFuncionario = dniFuncionario;
    }

    public String getCargoFuncionario() {
        return cargoFuncionario;
    }

    public void setCargoFuncionario(String cargoFuncionario) {
        this.cargoFuncionario = cargoFuncionario;
    }

    public String getDocFuncionario() {
        return docFuncionario;
    }

    public void setDocFuncionario(String docFuncionario) {
        this.docFuncionario = docFuncionario;
    }

    public String getProfesionFuncionario() {
        return profesionFuncionario;
    }

    public void setProfesionFuncionario(String profesionFuncionario) {
        this.profesionFuncionario = profesionFuncionario;
    }

    public String getEspecialidadFuncionario() {
        return especialidadFuncionario;
    }

    public void setEspecialidadFuncionario(String especialidadFuncionario) {
        this.especialidadFuncionario = especialidadFuncionario;
    }

    public Long getCelFuncionario() {
        return celFuncionario;
    }

    public void setCelFuncionario(Long celFuncionario) {
        this.celFuncionario = celFuncionario;
    }

    public String getCorreoFuncionario() {
        return correoFuncionario;
    }

    public void setCorreoFuncionario(String correoFuncionario) {
        this.correoFuncionario = correoFuncionario;
    }

    public Date getFechaInicioCargo() {
        return fechaInicioCargo;
    }

    public void setFechaInicioCargo(Date fechaInicioCargo) {
        this.fechaInicioCargo = fechaInicioCargo;
    }

    public String getEstudiosFuncionario() {
        return estudiosFuncionario;
    }

    public void setEstudiosFuncionario(String estudiosFuncionario) {
        this.estudiosFuncionario = estudiosFuncionario;
    }

    public String getEstudiosFuncionarioOtros() {
        return estudiosFuncionarioOtros;
    }

    public void setEstudiosFuncionarioOtros(String estudiosFuncionarioOtros) {
        this.estudiosFuncionarioOtros = estudiosFuncionarioOtros;
    }

    public String getNomUnidad() {
        return nomUnidad;
    }

    public void setNomUnidad(String nomUnidad) {
        this.nomUnidad = nomUnidad;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    
    
    
}

    
    

