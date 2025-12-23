package com.dp.ficha.dto;

public class TerrenoDto {
    private Long idTerreno;
    private String codigo;

    public TerrenoDto(Long idTerreno, String codigo) {
        this.idTerreno = idTerreno;
        this.codigo = codigo;
    }

    public Long getIdTerreno() {
        return idTerreno;
    }

    public void setIdTerreno(Long idTerreno) {
        this.idTerreno = idTerreno;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }
}
