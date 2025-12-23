package com.dp.ficha.dto;


public class EdifiDto {
    
    private Long idEdifica;
    private String edifica;

    public EdifiDto(Long idEdifica, String edifica) {
        this.idEdifica = idEdifica;
        this.edifica = edifica;
    }

    public Long getIdEdifica() {
        return idEdifica;
    }

    public void setIdEdifica(Long idEdifica) {
        this.idEdifica = idEdifica;
    }

    public String getCodigo() {
        return edifica;
    }

    public void setCodigo(String edifica) {
        this.edifica = edifica;
    }

    
}
