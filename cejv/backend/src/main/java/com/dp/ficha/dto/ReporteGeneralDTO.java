package com.dp.ficha.dto;

import java.util.Date;


public class ReporteGeneralDTO {

    private String codUnico;
    private String nomEntidad;
    private String departamento;
    private String provincia;
    private String distrito;
    private Date fchSupervision;
    private Date fchSupervisionFin;
    private String nomComisionado;
    private String dniComisionado;
    private String celComisionado;
    private String correoInstitucional;
    private String telInstitucional;
    private String estado;
    private String nomFuncionario;
    private Long dniFuncionario;
    private String cargoFuncionario;
    private String profesionFuncionario;
    private String especialidadFuncionario;
    private String correoFuncionario;
    private Long celFuncionario;
    private Date fechaInicioCargo;
    private String direccion;
    private String estudiosFuncionario;
    private String estudiosFuncionarioOtros;

    public ReporteGeneralDTO() {
    }

    public ReporteGeneralDTO(String codUnico, String nomEntidad, String departamento, String provincia, String distrito,
                             Date fchSupervision, Date fchSupervisionFin,
                             String nomComisionado, String dniComisionado, String celComisionado,
                             String correoInstitucional, String telInstitucional,
                             String estado,
                             String nomFuncionario, Long dniFuncionario, String cargoFuncionario,
                             String profesionFuncionario, String especialidadFuncionario,
                             String correoFuncionario, Long celFuncionario, Date fechaInicioCargo,
                             String direccion, String estudiosFuncionario,String estudiosFuncionarioOtros) {
        this.codUnico = codUnico;
        this.nomEntidad = nomEntidad;
        this.departamento = departamento;
        this.provincia = provincia;
        this.distrito = distrito;
        this.fchSupervision = fchSupervision;
        this.fchSupervisionFin = fchSupervisionFin;
        this.nomComisionado = nomComisionado;
        this.dniComisionado = dniComisionado;
        this.celComisionado = celComisionado;
        this.correoInstitucional = correoInstitucional;
        this.telInstitucional = telInstitucional;
        this.estado = estado;
        this.nomFuncionario = nomFuncionario;
        this.dniFuncionario = dniFuncionario;
        this.cargoFuncionario = cargoFuncionario;
        this.profesionFuncionario = profesionFuncionario;
        this.especialidadFuncionario = especialidadFuncionario;
        this.correoFuncionario = correoFuncionario;
        this.celFuncionario = celFuncionario;
        this.fechaInicioCargo = fechaInicioCargo;
        this.direccion = direccion;
        this.estudiosFuncionario = estudiosFuncionario;
        this.estudiosFuncionarioOtros = estudiosFuncionarioOtros;

    }

    public String getCodUnico() {
        return codUnico;
    }

    public void setCodUnico(String codUnico) {
        this.codUnico = codUnico;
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

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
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

    public String getCorreoFuncionario() {
        return correoFuncionario;
    }

    public void setCorreoFuncionario(String correoFuncionario) {
        this.correoFuncionario = correoFuncionario;
    }

    public Long getCelFuncionario() {
        return celFuncionario;
    }

    public void setCelFuncionario(Long celFuncionario) {
        this.celFuncionario = celFuncionario;
    }

    public Date getFechaInicioCargo() {
        return fechaInicioCargo;
    }

    public void setFechaInicioCargo(Date fechaInicioCargo) {
        this.fechaInicioCargo = fechaInicioCargo;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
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



}