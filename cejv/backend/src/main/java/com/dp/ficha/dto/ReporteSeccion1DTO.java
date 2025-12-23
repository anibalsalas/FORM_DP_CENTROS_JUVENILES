package com.dp.ficha.dto;

public class ReporteSeccion1DTO {

    private String codUnico;
    private String nomEntidad;

    // --- Desglose por Edad (P1.1, campos 14-27) ---
    private Integer p1_1_14_a;
    private Integer p1_1_14_b;
    private Integer p1_1_total_14;
    private Integer p1_1_15_a;
    private Integer p1_1_15_b;
    private Integer p1_1_total_15;
    private Integer p1_1_16_a;
    private Integer p1_1_16_b;
    private Integer p1_1_total_16;
    private Integer p1_1_17_a;
    private Integer p1_1_17_b;
    private Integer p1_1_total_17;
    private Integer p1_1_18_a;
    private Integer p1_1_18_b;
    private Integer p1_1_total_18;
    private Integer p1_1_19_a;
    private Integer p1_1_19_b;
    private Integer p1_1_total_19;
    private Integer p1_1_20_a;
    private Integer p1_1_20_b;
    private Integer p1_1_total_20;
    private Integer p1_1_21_a;
    private Integer p1_1_21_b;
    private Integer p1_1_total_21;
    private Integer p1_1_22_a;
    private Integer p1_1_22_b;
    private Integer p1_1_total_22;
    private Integer p1_1_23_a;
    private Integer p1_1_23_b;
    private Integer p1_1_total_23;
    private Integer p1_1_24_a;
    private Integer p1_1_24_b;
    private Integer p1_1_total_24;
    private Integer p1_1_25_a;
    private Integer p1_1_25_b;
    private Integer p1_1_total_25;
    private Integer p1_1_26_a;
    private Integer p1_1_26_b;
    private Integer p1_1_total_26;
    private Integer p1_1_27_a;
    private Integer p1_1_27_b;
    private Integer p1_1_total_27;
    
    // --- Totales de la tabla P1.1 ---
    private Integer p1_1_total_a;
    private Integer p1_1_total_b;
    private Integer p1_1_total_total;
    private Integer p1_1_capacidad;
    private String p1_1_comentario;

    // --- Totales de la tabla P1.2 ---
    private Integer p1_2_1_total;
    private Integer p1_2_2_total;
    private Integer p1_2_3_total;
    private Integer p1_2_4_total;
    private Integer p1_2_5_total;
    private String p1_2_comentarios;

    // --- Campos clave de la sección Aspectos ---
    private String aspectos_a;
    private String a_p1_3;
    private String a_p1_4;
    private String a_p1_5;
    
    private String aspectos_b;
    private String b_p1_3;
    private String b_p1_4;
    private String b_p1_5;
    
    private String aspectos_c;
    private String c_p1_3;
    private String c_p1_4;
    private String c_p1_5;
    
    private String aspectos_d;
    private String d_p1_3;
    private String d_p1_4;
    private String d_p1_5;
    
    private String aspectos_e;
    private String e_p1_3;
    private String e_p1_4;
    private String e_p1_5;
    private String e_p1_5_detalle;
    
    private String aspectos_comentarios;

    // --- Constructor sin argumentos ---
    public ReporteSeccion1DTO() {
    }

    // --- Constructor con todos los argumentos ---
    public ReporteSeccion1DTO(String codUnico, String nomEntidad, Integer p1_1_14_a, Integer p1_1_14_b, Integer p1_1_total_14, Integer p1_1_15_a, Integer p1_1_15_b, Integer p1_1_total_15, Integer p1_1_16_a, Integer p1_1_16_b, Integer p1_1_total_16, Integer p1_1_17_a, Integer p1_1_17_b, Integer p1_1_total_17, Integer p1_1_18_a, Integer p1_1_18_b, Integer p1_1_total_18, Integer p1_1_19_a, Integer p1_1_19_b, Integer p1_1_total_19, Integer p1_1_20_a, Integer p1_1_20_b, Integer p1_1_total_20, Integer p1_1_21_a, Integer p1_1_21_b, Integer p1_1_total_21, Integer p1_1_22_a, Integer p1_1_22_b, Integer p1_1_total_22, Integer p1_1_23_a, Integer p1_1_23_b, Integer p1_1_total_23, Integer p1_1_24_a, Integer p1_1_24_b, Integer p1_1_total_24, Integer p1_1_25_a, Integer p1_1_25_b, Integer p1_1_total_25, Integer p1_1_26_a, Integer p1_1_26_b, Integer p1_1_total_26, Integer p1_1_27_a, Integer p1_1_27_b, Integer p1_1_total_27, Integer p1_1_total_a, Integer p1_1_total_b, Integer p1_1_total_total, Integer p1_1_capacidad, String p1_1_comentario, Integer p1_2_1_total, Integer p1_2_2_total, Integer p1_2_3_total, Integer p1_2_4_total, Integer p1_2_5_total, String p1_2_comentarios, String aspectos_a, String a_p1_3, String a_p1_4, String a_p1_5, String aspectos_b, String b_p1_3, String b_p1_4, String b_p1_5, String aspectos_c, String c_p1_3, String c_p1_4, String c_p1_5, String aspectos_d, String d_p1_3, String d_p1_4, String d_p1_5, String aspectos_e, String e_p1_3, String e_p1_4, String e_p1_5, String e_p1_5_detalle, String aspectos_comentarios) {
        this.codUnico = codUnico;
        this.nomEntidad = nomEntidad;
        this.p1_1_14_a = p1_1_14_a;
        this.p1_1_14_b = p1_1_14_b;
        this.p1_1_total_14 = p1_1_total_14;
        this.p1_1_15_a = p1_1_15_a;
        this.p1_1_15_b = p1_1_15_b;
        this.p1_1_total_15 = p1_1_total_15;
        this.p1_1_16_a = p1_1_16_a;
        this.p1_1_16_b = p1_1_16_b;
        this.p1_1_total_16 = p1_1_total_16;
        this.p1_1_17_a = p1_1_17_a;
        this.p1_1_17_b = p1_1_17_b;
        this.p1_1_total_17 = p1_1_total_17;
        this.p1_1_18_a = p1_1_18_a;
        this.p1_1_18_b = p1_1_18_b;
        this.p1_1_total_18 = p1_1_total_18;
        this.p1_1_19_a = p1_1_19_a;
        this.p1_1_19_b = p1_1_19_b;
        this.p1_1_total_19 = p1_1_total_19;
        this.p1_1_20_a = p1_1_20_a;
        this.p1_1_20_b = p1_1_20_b;
        this.p1_1_total_20 = p1_1_total_20;
        this.p1_1_21_a = p1_1_21_a;
        this.p1_1_21_b = p1_1_21_b;
        this.p1_1_total_21 = p1_1_total_21;
        this.p1_1_22_a = p1_1_22_a;
        this.p1_1_22_b = p1_1_22_b;
        this.p1_1_total_22 = p1_1_total_22;
        this.p1_1_23_a = p1_1_23_a;
        this.p1_1_23_b = p1_1_23_b;
        this.p1_1_total_23 = p1_1_total_23;
        this.p1_1_24_a = p1_1_24_a;
        this.p1_1_24_b = p1_1_24_b;
        this.p1_1_total_24 = p1_1_total_24;
        this.p1_1_25_a = p1_1_25_a;
        this.p1_1_25_b = p1_1_25_b;
        this.p1_1_total_25 = p1_1_total_25;
        this.p1_1_26_a = p1_1_26_a;
        this.p1_1_26_b = p1_1_26_b;
        this.p1_1_total_26 = p1_1_total_26;
        this.p1_1_27_a = p1_1_27_a;
        this.p1_1_27_b = p1_1_27_b;
        this.p1_1_total_27 = p1_1_total_27;
        this.p1_1_total_a = p1_1_total_a;
        this.p1_1_total_b = p1_1_total_b;
        this.p1_1_total_total = p1_1_total_total;
        this.p1_1_capacidad = p1_1_capacidad;
        this.p1_1_comentario = p1_1_comentario;
        this.p1_2_1_total = p1_2_1_total;
        this.p1_2_2_total = p1_2_2_total;
        this.p1_2_3_total = p1_2_3_total;
        this.p1_2_4_total = p1_2_4_total;
        this.p1_2_5_total = p1_2_5_total;
        this.p1_2_comentarios = p1_2_comentarios;
        this.aspectos_a = aspectos_a;
        this.a_p1_3 = a_p1_3;
        this.a_p1_4 = a_p1_4;
        this.a_p1_5 = a_p1_5;
        this.aspectos_b = aspectos_b;
        this.b_p1_3 = b_p1_3;
        this.b_p1_4 = b_p1_4;
        this.b_p1_5 = b_p1_5;
        this.aspectos_c = aspectos_c;
        this.c_p1_3 = c_p1_3;
        this.c_p1_4 = c_p1_4;
        this.c_p1_5 = c_p1_5;
        this.aspectos_d = aspectos_d;
        this.d_p1_3 = d_p1_3;
        this.d_p1_4 = d_p1_4;
        this.d_p1_5 = d_p1_5;
        this.aspectos_e = aspectos_e;
        this.e_p1_3 = e_p1_3;
        this.e_p1_4 = e_p1_4;
        this.e_p1_5 = e_p1_5;
        this.e_p1_5_detalle = e_p1_5_detalle;
        this.aspectos_comentarios = aspectos_comentarios;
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

    public Integer getP1_1_14_a() {
        return p1_1_14_a;
    }

    public void setP1_1_14_a(Integer p1_1_14_a) {
        this.p1_1_14_a = p1_1_14_a;
    }

    public Integer getP1_1_14_b() {
        return p1_1_14_b;
    }

    public void setP1_1_14_b(Integer p1_1_14_b) {
        this.p1_1_14_b = p1_1_14_b;
    }

    public Integer getP1_1_total_14() {
        return p1_1_total_14;
    }

    public void setP1_1_total_14(Integer p1_1_total_14) {
        this.p1_1_total_14 = p1_1_total_14;
    }

    public Integer getP1_1_15_a() {
        return p1_1_15_a;
    }

    public void setP1_1_15_a(Integer p1_1_15_a) {
        this.p1_1_15_a = p1_1_15_a;
    }

    public Integer getP1_1_15_b() {
        return p1_1_15_b;
    }

    public void setP1_1_15_b(Integer p1_1_15_b) {
        this.p1_1_15_b = p1_1_15_b;
    }

    public Integer getP1_1_total_15() {
        return p1_1_total_15;
    }

    public void setP1_1_total_15(Integer p1_1_total_15) {
        this.p1_1_total_15 = p1_1_total_15;
    }

    public Integer getP1_1_16_a() {
        return p1_1_16_a;
    }

    public void setP1_1_16_a(Integer p1_1_16_a) {
        this.p1_1_16_a = p1_1_16_a;
    }

    public Integer getP1_1_16_b() {
        return p1_1_16_b;
    }

    public void setP1_1_16_b(Integer p1_1_16_b) {
        this.p1_1_16_b = p1_1_16_b;
    }

    public Integer getP1_1_total_16() {
        return p1_1_total_16;
    }

    public void setP1_1_total_16(Integer p1_1_total_16) {
        this.p1_1_total_16 = p1_1_total_16;
    }

    public Integer getP1_1_17_a() {
        return p1_1_17_a;
    }

    public void setP1_1_17_a(Integer p1_1_17_a) {
        this.p1_1_17_a = p1_1_17_a;
    }

    public Integer getP1_1_17_b() {
        return p1_1_17_b;
    }

    public void setP1_1_17_b(Integer p1_1_17_b) {
        this.p1_1_17_b = p1_1_17_b;
    }

    public Integer getP1_1_total_17() {
        return p1_1_total_17;
    }

    public void setP1_1_total_17(Integer p1_1_total_17) {
        this.p1_1_total_17 = p1_1_total_17;
    }

    public Integer getP1_1_18_a() {
        return p1_1_18_a;
    }

    public void setP1_1_18_a(Integer p1_1_18_a) {
        this.p1_1_18_a = p1_1_18_a;
    }

    public Integer getP1_1_18_b() {
        return p1_1_18_b;
    }

    public void setP1_1_18_b(Integer p1_1_18_b) {
        this.p1_1_18_b = p1_1_18_b;
    }

    public Integer getP1_1_total_18() {
        return p1_1_total_18;
    }

    public void setP1_1_total_18(Integer p1_1_total_18) {
        this.p1_1_total_18 = p1_1_total_18;
    }

    public Integer getP1_1_19_a() {
        return p1_1_19_a;
    }

    public void setP1_1_19_a(Integer p1_1_19_a) {
        this.p1_1_19_a = p1_1_19_a;
    }

    public Integer getP1_1_19_b() {
        return p1_1_19_b;
    }

    public void setP1_1_19_b(Integer p1_1_19_b) {
        this.p1_1_19_b = p1_1_19_b;
    }

    public Integer getP1_1_total_19() {
        return p1_1_total_19;
    }

    public void setP1_1_total_19(Integer p1_1_total_19) {
        this.p1_1_total_19 = p1_1_total_19;
    }

    public Integer getP1_1_20_a() {
        return p1_1_20_a;
    }

    public void setP1_1_20_a(Integer p1_1_20_a) {
        this.p1_1_20_a = p1_1_20_a;
    }

    public Integer getP1_1_20_b() {
        return p1_1_20_b;
    }

    public void setP1_1_20_b(Integer p1_1_20_b) {
        this.p1_1_20_b = p1_1_20_b;
    }

    public Integer getP1_1_total_20() {
        return p1_1_total_20;
    }

    public void setP1_1_total_20(Integer p1_1_total_20) {
        this.p1_1_total_20 = p1_1_total_20;
    }

    public Integer getP1_1_21_a() {
        return p1_1_21_a;
    }

    public void setP1_1_21_a(Integer p1_1_21_a) {
        this.p1_1_21_a = p1_1_21_a;
    }

    public Integer getP1_1_21_b() {
        return p1_1_21_b;
    }

    public void setP1_1_21_b(Integer p1_1_21_b) {
        this.p1_1_21_b = p1_1_21_b;
    }

    public Integer getP1_1_total_21() {
        return p1_1_total_21;
    }

    public void setP1_1_total_21(Integer p1_1_total_21) {
        this.p1_1_total_21 = p1_1_total_21;
    }

    public Integer getP1_1_22_a() {
        return p1_1_22_a;
    }

    public void setP1_1_22_a(Integer p1_1_22_a) {
        this.p1_1_22_a = p1_1_22_a;
    }

    public Integer getP1_1_22_b() {
        return p1_1_22_b;
    }

    public void setP1_1_22_b(Integer p1_1_22_b) {
        this.p1_1_22_b = p1_1_22_b;
    }

    public Integer getP1_1_total_22() {
        return p1_1_total_22;
    }

    public void setP1_1_total_22(Integer p1_1_total_22) {
        this.p1_1_total_22 = p1_1_total_22;
    }

    public Integer getP1_1_23_a() {
        return p1_1_23_a;
    }

    public void setP1_1_23_a(Integer p1_1_23_a) {
        this.p1_1_23_a = p1_1_23_a;
    }

    public Integer getP1_1_23_b() {
        return p1_1_23_b;
    }

    public void setP1_1_23_b(Integer p1_1_23_b) {
        this.p1_1_23_b = p1_1_23_b;
    }

    public Integer getP1_1_total_23() {
        return p1_1_total_23;
    }

    public void setP1_1_total_23(Integer p1_1_total_23) {
        this.p1_1_total_23 = p1_1_total_23;
    }

    public Integer getP1_1_24_a() {
        return p1_1_24_a;
    }

    public void setP1_1_24_a(Integer p1_1_24_a) {
        this.p1_1_24_a = p1_1_24_a;
    }

    public Integer getP1_1_24_b() {
        return p1_1_24_b;
    }

    public void setP1_1_24_b(Integer p1_1_24_b) {
        this.p1_1_24_b = p1_1_24_b;
    }

    public Integer getP1_1_total_24() {
        return p1_1_total_24;
    }

    public void setP1_1_total_24(Integer p1_1_total_24) {
        this.p1_1_total_24 = p1_1_total_24;
    }

    public Integer getP1_1_25_a() {
        return p1_1_25_a;
    }

    public void setP1_1_25_a(Integer p1_1_25_a) {
        this.p1_1_25_a = p1_1_25_a;
    }

    public Integer getP1_1_25_b() {
        return p1_1_25_b;
    }

    public void setP1_1_25_b(Integer p1_1_25_b) {
        this.p1_1_25_b = p1_1_25_b;
    }

    public Integer getP1_1_total_25() {
        return p1_1_total_25;
    }

    public void setP1_1_total_25(Integer p1_1_total_25) {
        this.p1_1_total_25 = p1_1_total_25;
    }

    public Integer getP1_1_26_a() {
        return p1_1_26_a;
    }

    public void setP1_1_26_a(Integer p1_1_26_a) {
        this.p1_1_26_a = p1_1_26_a;
    }

    public Integer getP1_1_26_b() {
        return p1_1_26_b;
    }

    public void setP1_1_26_b(Integer p1_1_26_b) {
        this.p1_1_26_b = p1_1_26_b;
    }

    public Integer getP1_1_total_26() {
        return p1_1_total_26;
    }

    public void setP1_1_total_26(Integer p1_1_total_26) {
        this.p1_1_total_26 = p1_1_total_26;
    }

    public Integer getP1_1_27_a() {
        return p1_1_27_a;
    }

    public void setP1_1_27_a(Integer p1_1_27_a) {
        this.p1_1_27_a = p1_1_27_a;
    }

    public Integer getP1_1_27_b() {
        return p1_1_27_b;
    }

    public void setP1_1_27_b(Integer p1_1_27_b) {
        this.p1_1_27_b = p1_1_27_b;
    }

    public Integer getP1_1_total_27() {
        return p1_1_total_27;
    }

    public void setP1_1_total_27(Integer p1_1_total_27) {
        this.p1_1_total_27 = p1_1_total_27;
    }

    public Integer getP1_1_total_a() {
        return p1_1_total_a;
    }

    public void setP1_1_total_a(Integer p1_1_total_a) {
        this.p1_1_total_a = p1_1_total_a;
    }

    public Integer getP1_1_total_b() {
        return p1_1_total_b;
    }

    public void setP1_1_total_b(Integer p1_1_total_b) {
        this.p1_1_total_b = p1_1_total_b;
    }

    public Integer getP1_1_total_total() {
        return p1_1_total_total;
    }

    public void setP1_1_total_total(Integer p1_1_total_total) {
        this.p1_1_total_total = p1_1_total_total;
    }

    public Integer getP1_1_capacidad() {
        return p1_1_capacidad;
    }

    public void setP1_1_capacidad(Integer p1_1_capacidad) {
        this.p1_1_capacidad = p1_1_capacidad;
    }

    public String getP1_1_comentario() {
        return p1_1_comentario;
    }

    public void setP1_1_comentario(String p1_1_comentario) {
        this.p1_1_comentario = p1_1_comentario;
    }

    public Integer getP1_2_1_total() {
        return p1_2_1_total;
    }

    public void setP1_2_1_total(Integer p1_2_1_total) {
        this.p1_2_1_total = p1_2_1_total;
    }

    public Integer getP1_2_2_total() {
        return p1_2_2_total;
    }

    public void setP1_2_2_total(Integer p1_2_2_total) {
        this.p1_2_2_total = p1_2_2_total;
    }

    public Integer getP1_2_3_total() {
        return p1_2_3_total;
    }

    public void setP1_2_3_total(Integer p1_2_3_total) {
        this.p1_2_3_total = p1_2_3_total;
    }

    public Integer getP1_2_4_total() {
        return p1_2_4_total;
    }

    public void setP1_2_4_total(Integer p1_2_4_total) {
        this.p1_2_4_total = p1_2_4_total;
    }

    public Integer getP1_2_5_total() {
        return p1_2_5_total;
    }

    public void setP1_2_5_total(Integer p1_2_5_total) {
        this.p1_2_5_total = p1_2_5_total;
    }

    public String getP1_2_comentarios() {
        return p1_2_comentarios;
    }

    public void setP1_2_comentarios(String p1_2_comentarios) {
        this.p1_2_comentarios = p1_2_comentarios;
    }

    public String getAspectos_a() {
        return aspectos_a;
    }

    public void setAspectos_a(String aspectos_a) {
        this.aspectos_a = aspectos_a;
    }

    public String getA_p1_3() {
        return a_p1_3;
    }

    public void setA_p1_3(String a_p1_3) {
        this.a_p1_3 = a_p1_3;
    }

    public String getA_p1_4() {
        return a_p1_4;
    }

    public void setA_p1_4(String a_p1_4) {
        this.a_p1_4 = a_p1_4;
    }

    public String getA_p1_5() {
        return a_p1_5;
    }

    public void setA_p1_5(String a_p1_5) {
        this.a_p1_5 = a_p1_5;
    }

    public String getAspectos_b() {
        return aspectos_b;
    }

    public void setAspectos_b(String aspectos_b) {
        this.aspectos_b = aspectos_b;
    }

    public String getB_p1_3() {
        return b_p1_3;
    }

    public void setB_p1_3(String b_p1_3) {
        this.b_p1_3 = b_p1_3;
    }

    public String getB_p1_4() {
        return b_p1_4;
    }

    public void setB_p1_4(String b_p1_4) {
        this.b_p1_4 = b_p1_4;
    }

    public String getB_p1_5() {
        return b_p1_5;
    }

    public void setB_p1_5(String b_p1_5) {
        this.b_p1_5 = b_p1_5;
    }

    public String getAspectos_c() {
        return aspectos_c;
    }

    public void setAspectos_c(String aspectos_c) {
        this.aspectos_c = aspectos_c;
    }

    public String getC_p1_3() {
        return c_p1_3;
    }

    public void setC_p1_3(String c_p1_3) {
        this.c_p1_3 = c_p1_3;
    }

    public String getC_p1_4() {
        return c_p1_4;
    }

    public void setC_p1_4(String c_p1_4) {
        this.c_p1_4 = c_p1_4;
    }

    public String getC_p1_5() {
        return c_p1_5;
    }

    public void setC_p1_5(String c_p1_5) {
        this.c_p1_5 = c_p1_5;
    }

    public String getAspectos_d() {
        return aspectos_d;
    }

    public void setAspectos_d(String aspectos_d) {
        this.aspectos_d = aspectos_d;
    }

    public String getD_p1_3() {
        return d_p1_3;
    }

    public void setD_p1_3(String d_p1_3) {
        this.d_p1_3 = d_p1_3;
    }

    public String getD_p1_4() {
        return d_p1_4;
    }

    public void setD_p1_4(String d_p1_4) {
        this.d_p1_4 = d_p1_4;
    }

    public String getD_p1_5() {
        return d_p1_5;
    }

    public void setD_p1_5(String d_p1_5) {
        this.d_p1_5 = d_p1_5;
    }

    public String getAspectos_e() {
        return aspectos_e;
    }

    public void setAspectos_e(String aspectos_e) {
        this.aspectos_e = aspectos_e;
    }

    public String getE_p1_3() {
        return e_p1_3;
    }

    public void setE_p1_3(String e_p1_3) {
        this.e_p1_3 = e_p1_3;
    }

    public String getE_p1_4() {
        return e_p1_4;
    }

    public void setE_p1_4(String e_p1_4) {
        this.e_p1_4 = e_p1_4;
    }

    public String getE_p1_5() {
        return e_p1_5;
    }

    public void setE_p1_5(String e_p1_5) {
        this.e_p1_5 = e_p1_5;
    }

    public String getE_p1_5_detalle() {
        return e_p1_5_detalle;
    }

    public void setE_p1_5_detalle(String e_p1_5_detalle) {
        this.e_p1_5_detalle = e_p1_5_detalle;
    }

    public String getAspectos_comentarios() {
        return aspectos_comentarios;
    }

    public void setAspectos_comentarios(String aspectos_comentarios) {
        this.aspectos_comentarios = aspectos_comentarios;
    }

    // --- Getters y Setters ---

  
}