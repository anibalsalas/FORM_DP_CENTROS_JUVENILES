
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
@Table(name = "JUVENILES_FICHA_S8", schema = "SIGA")
public class Ficha8Entity {

    @Id
    @Column(name = "ID_FICHA_S8")
    private Long idFichas8;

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

    @Column(name = "ESTADO_S8", length = 1)
    private String estado_s8;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;

     @Column(name = "VALIDA_S8")
    private String valida_s8;
    /////////
    
    
    @Column(name = "P8_1A_REALIZAN", length = 1)
    private String p8_1a_realizan;

    @Column(name = "P8_1A_VARON")
    private Long p8_1a_varon;

    @Column(name = "P8_1A_MUJER")
    private Long p8_1a_mujer;

    @Column(name = "P8_1A_DIA")
    private String p8_1a_dia;

    @Column(name = "P8_1A_NOCHE")
    private String p8_1a_noche;

    @Column(name = "P8_1A_INCETIVOS", length = 1)
    private String p8_1a_incetivos;

    @Column(name = "P8_1B_REALIZAN", length = 1)
    private String p8_1b_realizan;

    @Column(name = "P8_1B_VARON")
    private Long p8_1b_varon;

    @Column(name = "P8_1B_MUJER")
    private Long p8_1b_mujer;

    @Column(name = "P8_1B_DIA")
    private String p8_1b_dia;

    @Column(name = "P8_1B_NOCHE")
    private String p8_1b_noche;

    @Column(name = "P8_1B_INCETIVOS", length = 1)
    private String p8_1b_incetivos;

    @Column(name = "P8_2", length = 1)
    private String p8_2;

    @Column(name = "P8_3_1", length = 1)
    private String p8_3_1;

    @Column(name = "P8_3_1A_PUBLICA")
    private Long p8_3_1a_publica;

    @Column(name = "P8_3_1A_PRIVADA")
    private Long p8_3_1a_privada;

    @Column(name = "P8_3_1B_PUBLICA")
    private Long p8_3_1b_publica;

    @Column(name = "P8_3_1B_PRIVADA")
    private Long p8_3_1b_privada;

    @Column(name = "P8_3_1C_PUBLICA")
    private Long p8_3_1c_publica;

    @Column(name = "P8_3_1C_PRIVADA")
    private Long p8_3_1c_privada;

    @Column(name = "P8_4_1A_BASICA")
    private Long p8_4_1a_basica;

    @Column(name = "P8_4_1A_PRESENCIAL")
    private Long p8_4_1a_presencial;

    @Column(name = "P8_4_1A_VIRTUAL")
    private Long p8_4_1a_virtual;

    @Column(name = "P8_4_1A_MIXTA")
    private Long p8_4_1a_mixta;

    @Column(name = "P8_4_1B_BASICA")
    private Long p8_4_1b_basica;

    @Column(name = "P8_4_1B_PRESENCIAL")
    private Long p8_4_1b_presencial;

    @Column(name = "P8_4_1B_VIRTUAL")
    private Long p8_4_1b_virtual;

    @Column(name = "P8_4_1B_MIXTA")
    private Long p8_4_1b_mixta;

    @Column(name = "P8_4_1TOTAL_BASICA")
    private Long p8_4_1total_basica;

    @Column(name = "P8_4_1TOTAL_PRESEN")
    private Long p8_4_1total_presen;

    @Column(name = "P8_4_1TOTAL_VIRTUAL")
    private Long p8_4_1total_virtual;

    @Column(name = "P8_4_1TOTAL_MIXTA")
    private Long p8_4_1total_mixta;

    ////
    
@Column(name = "P8_4_2_1", length = 1)
private String p8_4_2_1;

@Column(name = "P8_4_2_1CANTIDA")
private Long p8_4_2_1cantida;

@Column(name = "P8_4_2_2", length = 1)
private String p8_4_2_2;

@Column(name = "P8_4_2_2CANTIDA")
private Long p8_4_2_2cantida;

@Column(name = "P8_4_2_3", length = 1)
private String p8_4_2_3;

@Column(name = "P8_4_2_3CANTIDA")
private Long p8_4_2_3cantida;

@Column(name = "P8_4_2_4", length = 1)
private String p8_4_2_4;

@Column(name = "P8_4_2_4_TEXTO", length = 1010)
private String p8_4_2_4_texto;

@Column(name = "P8_4_2_4CANTIDA")
private Long p8_4_2_4cantida;

@Column(name = "P8_4_2_5", length = 1)
private String p8_4_2_5;

@Column(name = "P8_4_2_5_TEXTO", length = 1010)
private String p8_4_2_5_texto;

@Column(name = "P8_4_2_5CANTIDA")
private Long p8_4_2_5cantida;

@Column(name = "P8_4_2_6", length = 1)
private String p8_4_2_6;

@Column(name = "P8_4_2_6_TEXTO", length = 1010)
private String p8_4_2_6_texto;

@Column(name = "P8_4_2_6CANTIDA")
private Long p8_4_2_6cantida;

@Column(name = "P8_4_2_7", length = 1)
private String p8_4_2_7;

@Column(name = "P8_4_2_7_TEXTO", length = 1010)
private String p8_4_2_7_texto;

@Column(name = "P8_4_2_7CANTIDA")
private Long p8_4_2_7cantida;

@Column(name = "P8_4_2_8", length = 1)
private String p8_4_2_8;

@Column(name = "P8_4_2_8_TEXTO", length = 1010)
private String p8_4_2_8_texto;

@Column(name = "P8_4_2_8CANTIDA")
private Long p8_4_2_8cantida;

@Column(name = "P8_4_2_9", length = 1)
private String p8_4_2_9;

@Column(name = "P8_4_2_9_TEXTO", length = 1010)
private String p8_4_2_9_texto;

@Column(name = "P8_4_2_9CANTIDA")
private Long p8_4_2_9cantida;

@Column(name = "P8_4_2_10", length = 1)
private String p8_4_2_10;

@Column(name = "P8_4_2_10_TEXTO", length = 1010)
private String p8_4_2_10_texto;

@Column(name = "P8_4_2_10CANTIDA")
private Long p8_4_2_10cantida;


@Column(name = "P8_4_3_1UNI", length = 1010)
private String p8_4_3_1uni;

@Column(name = "P8_4_3_1CARRERA", length = 1010)
private String p8_4_3_1carrera;

@Column(name = "P8_4_3_1DOCENTES")
private Long p8_4_3_1docentes;

@Column(name = "P8_4_3_2UNI", length = 1010)
private String p8_4_3_2uni;

@Column(name = "P8_4_3_2CARRERA", length = 1010)
private String p8_4_3_2carrera;

@Column(name = "P8_4_3_2DOCENTES")
private Long p8_4_3_2docentes;

@Column(name = "P8_4_3_3UNI", length = 1010)
private String p8_4_3_3uni;

@Column(name = "P8_4_3_3CARRERA", length = 1010)
private String p8_4_3_3carrera;

@Column(name = "P8_4_3_3DOCENTES")
private Long p8_4_3_3docentes;

@Column(name = "P8_4_3_4UNI", length = 1010)
private String p8_4_3_4uni;

@Column(name = "P8_4_3_4CARRERA", length = 1010)
private String p8_4_3_4carrera;

@Column(name = "P8_4_3_4DOCENTES")
private Long p8_4_3_4docentes;

@Column(name = "P8_4_3_5UNI", length = 1010)
private String p8_4_3_5uni;

@Column(name = "P8_4_3_5CARRERA", length = 1010)
private String p8_4_3_5carrera;

@Column(name = "P8_4_3_5DOCENTES")
private Long p8_4_3_5docentes;

@Column(name = "P8_4_3_6UNI", length = 1010)
private String p8_4_3_6uni;

@Column(name = "P8_4_3_6CARRERA", length = 1010)
private String p8_4_3_6carrera;

@Column(name = "P8_4_3_6DOCENTES")
private Long p8_4_3_6docentes;

@Column(name = "P8_4_3_7UNI", length = 1010)
private String p8_4_3_7uni;

@Column(name = "P8_4_3_7CARRERA", length = 1010)
private String p8_4_3_7carrera;

@Column(name = "P8_4_3_7DOCENTES")
private Long p8_4_3_7docentes;

@Column(name = "P8_4_3_8UNI", length = 1010)
private String p8_4_3_8uni;

@Column(name = "P8_4_3_8CARRERA", length = 1010)
private String p8_4_3_8carrera;

@Column(name = "P8_4_3_8DOCENTES")
private Long p8_4_3_8docentes;

@Column(name = "P8_4_3_9UNI", length = 1010)
private String p8_4_3_9uni;

@Column(name = "P8_4_3_9CARRERA", length = 1010)
private String p8_4_3_9carrera;

@Column(name = "P8_4_3_9DOCENTES")
private Long p8_4_3_9docentes;

@Column(name = "P8_4_3_10UNI", length = 1010)
private String p8_4_3_10uni;

@Column(name = "P8_4_3_10CARRERA", length = 1010)
private String p8_4_3_10carrera;

@Column(name = "P8_4_3_10DOCENTES")
private Long p8_4_3_10docentes;

@Column(name = "P8_4_4_1", length = 1010)
private String p8_4_4_1;

@Column(name = "P8_4_4_1_CANTIDAD")
private Long p8_4_4_1_cantidad;

@Column(name = "P8_4_4_2", length = 1010)
private String p8_4_4_2;

@Column(name = "P8_4_4_2_CANTIDAD")
private Long p8_4_4_2_cantidad;

@Column(name = "P8_4_4_3", length = 1010)
private String p8_4_4_3;

@Column(name = "P8_4_4_3_CANTIDAD")
private Long p8_4_4_3_cantidad;

@Column(name = "P8_4_5", length = 1)
private String p8_4_5;

@Column(name = "P8_4_6", length = 1)
private String p8_4_6;

@Column(name = "P8_4_6_RESULTA", length = 1010)
private String p8_4_6_resulta;

@Column(name = "P8_4_7A_OPERATIVO")
private Long p8_4_7a_operativo;

@Column(name = "P8_4_7A_INOPERATIVO")
private Long p8_4_7a_inoperativo;

@Column(name = "P8_4_7A_ADICIONAL")
private Long p8_4_7a_adicional;

@Column(name = "P8_4_7A_GESTION", length = 1010)
private String p8_4_7a_gestion;

@Column(name = "P8_4_7B_OPERATIVO")
private Long p8_4_7b_operativo;

@Column(name = "P8_4_7B_INOPERATIVO")
private Long p8_4_7b_inoperativo;

@Column(name = "P8_4_7B_ADICIONAL")
private Long p8_4_7b_adicional;

@Column(name = "P8_4_7B_GESTION", length = 1010)
private String p8_4_7b_gestion;

@Column(name = "P8_4_7C_OPERATIVO")
private Long p8_4_7c_operativo;

@Column(name = "P8_4_7C_INOPERATIVO")
private Long p8_4_7c_inoperativo;

@Column(name = "P8_4_7C_ADICION")
private Long p8_4_7c_adicion;

@Column(name = "P8_4_7C_GESTION", length = 1010)
private String p8_4_7c_gestion;

@Column(name = "P8_4_7D_OPERATIVO")
private Long p8_4_7d_operativo;

@Column(name = "P8_4_7D_INOPERATIVO")
private Long p8_4_7d_inoperativo;

@Column(name = "P8_4_7D_ADICION")
private Long p8_4_7d_adicion;

@Column(name = "P8_4_7D_GESTION", length = 1010)
private String p8_4_7d_gestion;

@Column(name = "P8_4_7E_OPERATIVO")
private Long p8_4_7e_operativo;

@Column(name = "P8_4_7E_INOPERATIVO")
private Long p8_4_7e_inoperativo;

@Column(name = "P8_4_7E_ADICION")
private Long p8_4_7e_adicion;

@Column(name = "P8_4_7E_GESTION", length = 1010)
private String p8_4_7e_gestion;

@Column(name = "P8_4_7F_TEXTO", length = 1010)
private String p8_4_7f_texto;

@Column(name = "P8_4_7F_OPERATIVO")
private Long p8_4_7f_operativo;

@Column(name = "P8_4_7F_INOPERATIVO")
private Long p8_4_7f_inoperativo;

@Column(name = "P8_4_7F_ADICION")
private Long p8_4_7f_adicion;

@Column(name = "P8_4_7F_GESTION", length = 1010)
private String p8_4_7f_gestion;

    @Column(name = "P8_5_1", length = 1)
    private String p8_5_1;

    @Column(name = "P8_5_2", length = 1)
    private String p8_5_2;

    @Column(name = "P8_5_3", length = 1)
    private String p8_5_3;

    @Column(name = "P8_5_4", length = 1)
    private String p8_5_4;

    @Column(name = "P8_5_5", length = 1)
    private String p8_5_5;

    @Column(name = "P8_5_6", length = 1)
    private String p8_5_6;

    @Column(name = "P8_5_6_1A_ACCION", length = 1010)
    private String p8_5_6_1a_accion;

    @Column(name = "P8_5_6_1A_RESULT", length = 1010)
    private String p8_5_6_1a_result;

    @Column(name = "P8_5_6_1B_ACCION", length = 1010)
    private String p8_5_6_1b_accion;

    @Column(name = "P8_5_6_1B_RESULT", length = 1010)
    private String p8_5_6_1b_result;

    @Column(name = "P8_5_6_1C_ACCION", length = 1010)
    private String p8_5_6_1c_accion;

    @Column(name = "P8_5_6_1C_RESULT", length = 1010)
    private String p8_5_6_1c_result;

    @Column(name = "P8_5_6_1D_ACCION", length = 1010)
    private String p8_5_6_1d_accion;

    @Column(name = "P8_5_6_1D_RESULT", length = 1010)
    private String p8_5_6_1d_result;

    @Column(name = "P8_5_6_1E_ACCION", length = 1010)
    private String p8_5_6_1e_accion;

    @Column(name = "P8_5_6_1E_RESULT", length = 1010)
    private String p8_5_6_1e_result;

    @Column(name = "P8_5_7", length = 1)
    private String p8_5_7;

    @Column(name = "P8_5_7_MOTIVO", length = 1010)
    private String p8_5_7_motivo;

    @Column(name = "P8_5_8", length = 1)
    private String p8_5_8;

    @Column(name = "P8_5_8_MOTIVO", length = 1010)
    private String p8_5_8_motivo;

    @Column(name = "P8_5_9", length = 1)
    private String p8_5_9;

    @Column(name = "P8_5_9_MOTIVO", length = 1010)
    private String p8_5_9_motivo;

    @Column(name = "P8_5_10", length = 1)
    private String p8_5_10;

    @Column(name = "P8_5_10_MOTIVO", length = 1010)
    private String p8_5_10_motivo;

    @Column(name = "P8_5_11", length = 1)
    private String p8_5_11;

    @Column(name = "P8_5_11_MOTIVO", length = 1010)
    private String p8_5_11_motivo;

    @Column(name = "P8_5_12", length = 1)
    private String p8_5_12;

    @Column(name = "P8_5_12_MOTIVO", length = 1010)
    private String p8_5_12_motivo;

    @Column(name = "P8_5_13", length = 1)
    private String p8_5_13;

    @Column(name = "P8_5_13_MOTIVO", length = 1010)
    private String p8_5_13_motivo;

    @Column(name = "P8_5_14", length = 1)
    private String p8_5_14;

    @Column(name = "P8_5_14_MOTIVO", length = 1010)
    private String p8_5_14_motivo;

    @Column(name = "P8_5_15", length = 1)
    private String p8_5_15;

    @Column(name = "P8_5_15_MOTIVO", length = 1010)
    private String p8_5_15_motivo;

    @Column(name = "P8_6_1", length = 1)
private String p861;

@Column(name = "P8_6_2", length = 1)
private String p862;

@Column(name = "P8_6_3", length = 1)
private String p863;

@Column(name = "P8_6_4", length = 1)
private String p864;

@Column(name = "P8_6_5", length = 1)
private String p865;

@Column(name = "P8_6_5_MOTIVO", length = 1010)
private String p865Motivo;

@Column(name = "P8_6_6", length = 1)
private String p866;

@Column(name = "P8_6_6_MOTIVO", length = 1010)
private String p866Motivo;

@Column(name = "P8_6_7", length = 1)
private String p867;

@Column(name = "P8_6_7_MOTIVO", length = 1010)
private String p867Motivo;

@Column(name = "P8_6_8", length = 1)
private String p868;

@Column(name = "P8_6_8_MOTIVO", length = 1010)
private String p868Motivo;

@Column(name = "P8_6_9", length = 1)
private String p869;

@Column(name = "P8_6_9_MOTIVO", length = 1010)
private String p869Motivo;

@Column(name = "P8_6_10", length = 1)
private String p8610;

@Column(name = "P8_6_10_MOTIVO", length = 1010)
private String p8610Motivo;

@Column(name = "P8_6_11", length = 1)
private String p8611;

@Column(name = "P8_6_11_MOTIVO", length = 1010)
private String p8611Motivo;

@Column(name = "P8_7_1", length = 1)
private String p871;

@Column(name = "P8_7_1_MOTIVO", length = 1010)
private String p871Motivo;

@Column(name = "P8_7_2", length = 1)
private String p872;

@Column(name = "P8_7_2_MOTIVO", length = 1010)
private String p872Motivo;

@Column(name = "P8_7_3", length = 1)
private String p873;

@Column(name = "P8_7_3_MOTIVO", length = 1010)
private String p873Motivo;

@Column(name = "P8_7_4", length = 1)
private String p874;

@Column(name = "P8_7_4_MOTIVO", length = 1010)
private String p874Motivo;

@Column(name = "P8_7_5", length = 1)
private String p875;

@Column(name = "P8_7_5_MOTIVO", length = 1010)
private String p875Motivo;

@Column(name = "P8_7_6", length = 1)
private String p876;

@Column(name = "P8_7_6_MOTIVO", length = 1010)
private String p876Motivo;

@Column(name = "P8_7_7", length = 1)
private String p877;

@Column(name = "P8_7_7_MOTIVO", length = 1010)
private String p877Motivo;

@Column(name = "P8_7_8", length = 1)
private String p878;

@Column(name = "P8_7_8_MOTIVO", length = 1010)
private String p878Motivo;

@Column(name = "P8_7_9", length = 1)
private String p879;

@Column(name = "P8_7_9_MOTIVO", length = 1010)
private String p879Motivo;

@Column(name = "P8_7_10", length = 1)
private String p8710;

@Column(name = "P8_7_10_MOTIVO", length = 1010)
private String p8710Motivo;

@Column(name = "P8_7_10_1_1", length = 1)
private String p871011;

@Column(name = "P8_7_10_1_1DETALLE", length = 1010)
private String p871011Detalle;

@Column(name = "P8_7_10_1_2", length = 1)
private String p871012;

@Column(name = "P8_7_10_1_2DETALLE", length = 1010)
private String p871012Detalle;

@Column(name = "P8_7_11_A", length = 1)
private String p8711A;

@Column(name = "P8_7_11_B", length = 1)
private String p8711B;

@Column(name = "P8_7_11_C", length = 1)
private String p8711C;

@Column(name = "P8_7_11_D", length = 1)
private String p8711D;

@Column(name = "P8_7_11_DETALLE", length = 1010)
private String p8711Detalle;

@Column(name = "P8_7_12", length = 1)
private String p8712;

@Column(name = "P8_7_12_1", length = 1)
private String p87121;

@Column(name = "P8_7_13", length = 1)
private String p8713;

@Column(name = "P8_7_13_DETALLE", length = 1010)
private String p8713Detalle;

@Column(name = "P8_7_14_1", length = 1)
private String p87141;

@Column(name = "P8_7_14_1DETALLE", length = 1010)
private String p87141Detalle;

@Column(name = "P8_7_14_2", length = 1)
private String p87142;

@Column(name = "P8_7_14_2DETALLE", length = 1010)
private String p87142Detalle;

@Column(name = "P8_7_14_3", length = 1)
private String p87143;

@Column(name = "P8_7_14_3DETALLE", length = 1010)
private String p87143Detalle;

@Column(name = "P8_8_1A", length = 1)
private String p881a;

@Column(name = "P8_8_1B", length = 1)
private String p881b;

@Column(name = "P8_8_1C", length = 1)
private String p881c;

@Column(name = "P8_8_1D", length = 1)
private String p881d;

@Column(name = "P8_8_1E", length = 1)
private String p881e;

@Column(name = "P8_9_1", length = 1)
private String p891;

@Column(name = "P8_9_2A", length = 1)
private String p892a;

@Column(name = "P8_9_2B", length = 1)
private String p892b;

@Column(name = "P8_9_2C", length = 1)
private String p892c;

@Column(name = "P8_9_2D", length = 1)
private String p892d;

@Column(name = "P8_9_2E", length = 1)
private String p892e;

@Column(name = "P8_9_3A", length = 1)
private String p893a;

@Column(name = "P8_9_3B", length = 1)
private String p893b;

@Column(name = "P8_9_3C", length = 1)
private String p893c;

@Column(name = "P8_9_3D", length = 1)
private String p893d;

@Column(name = "P8_9_3E", length = 1)
private String p893e;

@Column(name = "P8_9_3E_DETALLE", length = 1010)
private String p893eDetalle;

@Column(name = "P8_9_4A", length = 1)
private String p894a;

@Column(name = "P8_9_4B", length = 1)
private String p894b;

@Column(name = "P8_9_4C", length = 1)
private String p894c;

@Column(name = "P8_9_4D", length = 1)
private String p894d;

@Column(name = "P8_10A", length = 1)
private String p810a;

@Column(name = "P8_10B", length = 1)
private String p810b;

@Column(name = "P8_10C", length = 1)
private String p810c;

@Column(name = "P8_10D", length = 1)
private String p810d;

@Column(name = "P8_10E", length = 1)
private String p810e;

@Column(name = "P8_10E_DETALLE", length = 1010)
private String p810eDetalle;


@Column(name = "P8_4_3_TOTAL", length = 1010)
private String p8_4_3_total;


public Long getIdFichas8() {
    return idFichas8;
}


public void setIdFichas8(Long idFichas8) {
    this.idFichas8 = idFichas8;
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


public String getEstado_s8() {
    return estado_s8;
}


public void setEstado_s8(String estado_s8) {
    this.estado_s8 = estado_s8;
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


public String getValida_s8() {
    return valida_s8;
}


public void setValida_s8(String valida_s8) {
    this.valida_s8 = valida_s8;
}


public String getP8_1a_realizan() {
    return p8_1a_realizan;
}


public void setP8_1a_realizan(String p8_1a_realizan) {
    this.p8_1a_realizan = p8_1a_realizan;
}


public Long getP8_1a_varon() {
    return p8_1a_varon;
}


public void setP8_1a_varon(Long p8_1a_varon) {
    this.p8_1a_varon = p8_1a_varon;
}


public Long getP8_1a_mujer() {
    return p8_1a_mujer;
}


public void setP8_1a_mujer(Long p8_1a_mujer) {
    this.p8_1a_mujer = p8_1a_mujer;
}


public String getP8_1a_dia() {
    return p8_1a_dia;
}


public void setP8_1a_dia(String p8_1a_dia) {
    this.p8_1a_dia = p8_1a_dia;
}


public String getP8_1a_noche() {
    return p8_1a_noche;
}


public void setP8_1a_noche(String p8_1a_noche) {
    this.p8_1a_noche = p8_1a_noche;
}


public String getP8_1a_incetivos() {
    return p8_1a_incetivos;
}


public void setP8_1a_incetivos(String p8_1a_incetivos) {
    this.p8_1a_incetivos = p8_1a_incetivos;
}


public String getP8_1b_realizan() {
    return p8_1b_realizan;
}


public void setP8_1b_realizan(String p8_1b_realizan) {
    this.p8_1b_realizan = p8_1b_realizan;
}


public Long getP8_1b_varon() {
    return p8_1b_varon;
}


public void setP8_1b_varon(Long p8_1b_varon) {
    this.p8_1b_varon = p8_1b_varon;
}


public Long getP8_1b_mujer() {
    return p8_1b_mujer;
}


public void setP8_1b_mujer(Long p8_1b_mujer) {
    this.p8_1b_mujer = p8_1b_mujer;
}


public String getP8_1b_dia() {
    return p8_1b_dia;
}


public void setP8_1b_dia(String p8_1b_dia) {
    this.p8_1b_dia = p8_1b_dia;
}


public String getP8_1b_noche() {
    return p8_1b_noche;
}


public void setP8_1b_noche(String p8_1b_noche) {
    this.p8_1b_noche = p8_1b_noche;
}


public String getP8_1b_incetivos() {
    return p8_1b_incetivos;
}


public void setP8_1b_incetivos(String p8_1b_incetivos) {
    this.p8_1b_incetivos = p8_1b_incetivos;
}


public String getP8_2() {
    return p8_2;
}


public void setP8_2(String p8_2) {
    this.p8_2 = p8_2;
}


public String getP8_3_1() {
    return p8_3_1;
}


public void setP8_3_1(String p8_3_1) {
    this.p8_3_1 = p8_3_1;
}


public Long getP8_3_1a_publica() {
    return p8_3_1a_publica;
}


public void setP8_3_1a_publica(Long p8_3_1a_publica) {
    this.p8_3_1a_publica = p8_3_1a_publica;
}


public Long getP8_3_1a_privada() {
    return p8_3_1a_privada;
}


public void setP8_3_1a_privada(Long p8_3_1a_privada) {
    this.p8_3_1a_privada = p8_3_1a_privada;
}


public Long getP8_3_1b_publica() {
    return p8_3_1b_publica;
}


public void setP8_3_1b_publica(Long p8_3_1b_publica) {
    this.p8_3_1b_publica = p8_3_1b_publica;
}


public Long getP8_3_1b_privada() {
    return p8_3_1b_privada;
}


public void setP8_3_1b_privada(Long p8_3_1b_privada) {
    this.p8_3_1b_privada = p8_3_1b_privada;
}


public Long getP8_3_1c_publica() {
    return p8_3_1c_publica;
}


public void setP8_3_1c_publica(Long p8_3_1c_publica) {
    this.p8_3_1c_publica = p8_3_1c_publica;
}


public Long getP8_3_1c_privada() {
    return p8_3_1c_privada;
}


public void setP8_3_1c_privada(Long p8_3_1c_privada) {
    this.p8_3_1c_privada = p8_3_1c_privada;
}


public Long getP8_4_1a_basica() {
    return p8_4_1a_basica;
}


public void setP8_4_1a_basica(Long p8_4_1a_basica) {
    this.p8_4_1a_basica = p8_4_1a_basica;
}


public Long getP8_4_1a_presencial() {
    return p8_4_1a_presencial;
}


public void setP8_4_1a_presencial(Long p8_4_1a_presencial) {
    this.p8_4_1a_presencial = p8_4_1a_presencial;
}


public Long getP8_4_1a_virtual() {
    return p8_4_1a_virtual;
}


public void setP8_4_1a_virtual(Long p8_4_1a_virtual) {
    this.p8_4_1a_virtual = p8_4_1a_virtual;
}


public Long getP8_4_1a_mixta() {
    return p8_4_1a_mixta;
}


public void setP8_4_1a_mixta(Long p8_4_1a_mixta) {
    this.p8_4_1a_mixta = p8_4_1a_mixta;
}


public Long getP8_4_1b_basica() {
    return p8_4_1b_basica;
}


public void setP8_4_1b_basica(Long p8_4_1b_basica) {
    this.p8_4_1b_basica = p8_4_1b_basica;
}


public Long getP8_4_1b_presencial() {
    return p8_4_1b_presencial;
}


public void setP8_4_1b_presencial(Long p8_4_1b_presencial) {
    this.p8_4_1b_presencial = p8_4_1b_presencial;
}


public Long getP8_4_1b_virtual() {
    return p8_4_1b_virtual;
}


public void setP8_4_1b_virtual(Long p8_4_1b_virtual) {
    this.p8_4_1b_virtual = p8_4_1b_virtual;
}


public Long getP8_4_1b_mixta() {
    return p8_4_1b_mixta;
}


public void setP8_4_1b_mixta(Long p8_4_1b_mixta) {
    this.p8_4_1b_mixta = p8_4_1b_mixta;
}


public Long getP8_4_1total_basica() {
    return p8_4_1total_basica;
}


public void setP8_4_1total_basica(Long p8_4_1total_basica) {
    this.p8_4_1total_basica = p8_4_1total_basica;
}


public Long getP8_4_1total_presen() {
    return p8_4_1total_presen;
}


public void setP8_4_1total_presen(Long p8_4_1total_presen) {
    this.p8_4_1total_presen = p8_4_1total_presen;
}


public Long getP8_4_1total_virtual() {
    return p8_4_1total_virtual;
}


public void setP8_4_1total_virtual(Long p8_4_1total_virtual) {
    this.p8_4_1total_virtual = p8_4_1total_virtual;
}


public Long getP8_4_1total_mixta() {
    return p8_4_1total_mixta;
}


public void setP8_4_1total_mixta(Long p8_4_1total_mixta) {
    this.p8_4_1total_mixta = p8_4_1total_mixta;
}


public String getP8_4_2_1() {
    return p8_4_2_1;
}


public void setP8_4_2_1(String p8_4_2_1) {
    this.p8_4_2_1 = p8_4_2_1;
}


public Long getP8_4_2_1cantida() {
    return p8_4_2_1cantida;
}


public void setP8_4_2_1cantida(Long p8_4_2_1cantida) {
    this.p8_4_2_1cantida = p8_4_2_1cantida;
}


public String getP8_4_2_2() {
    return p8_4_2_2;
}


public void setP8_4_2_2(String p8_4_2_2) {
    this.p8_4_2_2 = p8_4_2_2;
}


public Long getP8_4_2_2cantida() {
    return p8_4_2_2cantida;
}


public void setP8_4_2_2cantida(Long p8_4_2_2cantida) {
    this.p8_4_2_2cantida = p8_4_2_2cantida;
}


public String getP8_4_2_3() {
    return p8_4_2_3;
}


public void setP8_4_2_3(String p8_4_2_3) {
    this.p8_4_2_3 = p8_4_2_3;
}


public Long getP8_4_2_3cantida() {
    return p8_4_2_3cantida;
}


public void setP8_4_2_3cantida(Long p8_4_2_3cantida) {
    this.p8_4_2_3cantida = p8_4_2_3cantida;
}


public String getP8_4_2_4() {
    return p8_4_2_4;
}


public void setP8_4_2_4(String p8_4_2_4) {
    this.p8_4_2_4 = p8_4_2_4;
}


public String getP8_4_2_4_texto() {
    return p8_4_2_4_texto;
}


public void setP8_4_2_4_texto(String p8_4_2_4_texto) {
    this.p8_4_2_4_texto = p8_4_2_4_texto;
}


public Long getP8_4_2_4cantida() {
    return p8_4_2_4cantida;
}


public void setP8_4_2_4cantida(Long p8_4_2_4cantida) {
    this.p8_4_2_4cantida = p8_4_2_4cantida;
}


public String getP8_4_2_5() {
    return p8_4_2_5;
}


public void setP8_4_2_5(String p8_4_2_5) {
    this.p8_4_2_5 = p8_4_2_5;
}


public String getP8_4_2_5_texto() {
    return p8_4_2_5_texto;
}


public void setP8_4_2_5_texto(String p8_4_2_5_texto) {
    this.p8_4_2_5_texto = p8_4_2_5_texto;
}


public Long getP8_4_2_5cantida() {
    return p8_4_2_5cantida;
}


public void setP8_4_2_5cantida(Long p8_4_2_5cantida) {
    this.p8_4_2_5cantida = p8_4_2_5cantida;
}


public String getP8_4_2_6() {
    return p8_4_2_6;
}


public void setP8_4_2_6(String p8_4_2_6) {
    this.p8_4_2_6 = p8_4_2_6;
}


public String getP8_4_2_6_texto() {
    return p8_4_2_6_texto;
}


public void setP8_4_2_6_texto(String p8_4_2_6_texto) {
    this.p8_4_2_6_texto = p8_4_2_6_texto;
}


public Long getP8_4_2_6cantida() {
    return p8_4_2_6cantida;
}


public void setP8_4_2_6cantida(Long p8_4_2_6cantida) {
    this.p8_4_2_6cantida = p8_4_2_6cantida;
}


public String getP8_4_2_7() {
    return p8_4_2_7;
}


public void setP8_4_2_7(String p8_4_2_7) {
    this.p8_4_2_7 = p8_4_2_7;
}


public String getP8_4_2_7_texto() {
    return p8_4_2_7_texto;
}


public void setP8_4_2_7_texto(String p8_4_2_7_texto) {
    this.p8_4_2_7_texto = p8_4_2_7_texto;
}


public Long getP8_4_2_7cantida() {
    return p8_4_2_7cantida;
}


public void setP8_4_2_7cantida(Long p8_4_2_7cantida) {
    this.p8_4_2_7cantida = p8_4_2_7cantida;
}


public String getP8_4_2_8() {
    return p8_4_2_8;
}


public void setP8_4_2_8(String p8_4_2_8) {
    this.p8_4_2_8 = p8_4_2_8;
}


public String getP8_4_2_8_texto() {
    return p8_4_2_8_texto;
}


public void setP8_4_2_8_texto(String p8_4_2_8_texto) {
    this.p8_4_2_8_texto = p8_4_2_8_texto;
}


public Long getP8_4_2_8cantida() {
    return p8_4_2_8cantida;
}


public void setP8_4_2_8cantida(Long p8_4_2_8cantida) {
    this.p8_4_2_8cantida = p8_4_2_8cantida;
}


public String getP8_4_2_9() {
    return p8_4_2_9;
}


public void setP8_4_2_9(String p8_4_2_9) {
    this.p8_4_2_9 = p8_4_2_9;
}


public String getP8_4_2_9_texto() {
    return p8_4_2_9_texto;
}


public void setP8_4_2_9_texto(String p8_4_2_9_texto) {
    this.p8_4_2_9_texto = p8_4_2_9_texto;
}


public Long getP8_4_2_9cantida() {
    return p8_4_2_9cantida;
}


public void setP8_4_2_9cantida(Long p8_4_2_9cantida) {
    this.p8_4_2_9cantida = p8_4_2_9cantida;
}


public String getP8_4_2_10() {
    return p8_4_2_10;
}


public void setP8_4_2_10(String p8_4_2_10) {
    this.p8_4_2_10 = p8_4_2_10;
}


public String getP8_4_2_10_texto() {
    return p8_4_2_10_texto;
}


public void setP8_4_2_10_texto(String p8_4_2_10_texto) {
    this.p8_4_2_10_texto = p8_4_2_10_texto;
}


public Long getP8_4_2_10cantida() {
    return p8_4_2_10cantida;
}


public void setP8_4_2_10cantida(Long p8_4_2_10cantida) {
    this.p8_4_2_10cantida = p8_4_2_10cantida;
}


public String getP8_4_3_1uni() {
    return p8_4_3_1uni;
}


public void setP8_4_3_1uni(String p8_4_3_1uni) {
    this.p8_4_3_1uni = p8_4_3_1uni;
}


public String getP8_4_3_1carrera() {
    return p8_4_3_1carrera;
}


public void setP8_4_3_1carrera(String p8_4_3_1carrera) {
    this.p8_4_3_1carrera = p8_4_3_1carrera;
}


public Long getP8_4_3_1docentes() {
    return p8_4_3_1docentes;
}


public void setP8_4_3_1docentes(Long p8_4_3_1docentes) {
    this.p8_4_3_1docentes = p8_4_3_1docentes;
}


public String getP8_4_3_2uni() {
    return p8_4_3_2uni;
}


public void setP8_4_3_2uni(String p8_4_3_2uni) {
    this.p8_4_3_2uni = p8_4_3_2uni;
}


public String getP8_4_3_2carrera() {
    return p8_4_3_2carrera;
}


public void setP8_4_3_2carrera(String p8_4_3_2carrera) {
    this.p8_4_3_2carrera = p8_4_3_2carrera;
}


public Long getP8_4_3_2docentes() {
    return p8_4_3_2docentes;
}


public void setP8_4_3_2docentes(Long p8_4_3_2docentes) {
    this.p8_4_3_2docentes = p8_4_3_2docentes;
}


public String getP8_4_3_3uni() {
    return p8_4_3_3uni;
}


public void setP8_4_3_3uni(String p8_4_3_3uni) {
    this.p8_4_3_3uni = p8_4_3_3uni;
}


public String getP8_4_3_3carrera() {
    return p8_4_3_3carrera;
}


public void setP8_4_3_3carrera(String p8_4_3_3carrera) {
    this.p8_4_3_3carrera = p8_4_3_3carrera;
}


public Long getP8_4_3_3docentes() {
    return p8_4_3_3docentes;
}


public void setP8_4_3_3docentes(Long p8_4_3_3docentes) {
    this.p8_4_3_3docentes = p8_4_3_3docentes;
}


public String getP8_4_3_4uni() {
    return p8_4_3_4uni;
}


public void setP8_4_3_4uni(String p8_4_3_4uni) {
    this.p8_4_3_4uni = p8_4_3_4uni;
}


public String getP8_4_3_4carrera() {
    return p8_4_3_4carrera;
}


public void setP8_4_3_4carrera(String p8_4_3_4carrera) {
    this.p8_4_3_4carrera = p8_4_3_4carrera;
}


public Long getP8_4_3_4docentes() {
    return p8_4_3_4docentes;
}


public void setP8_4_3_4docentes(Long p8_4_3_4docentes) {
    this.p8_4_3_4docentes = p8_4_3_4docentes;
}


public String getP8_4_3_5uni() {
    return p8_4_3_5uni;
}


public void setP8_4_3_5uni(String p8_4_3_5uni) {
    this.p8_4_3_5uni = p8_4_3_5uni;
}


public String getP8_4_3_5carrera() {
    return p8_4_3_5carrera;
}


public void setP8_4_3_5carrera(String p8_4_3_5carrera) {
    this.p8_4_3_5carrera = p8_4_3_5carrera;
}


public Long getP8_4_3_5docentes() {
    return p8_4_3_5docentes;
}


public void setP8_4_3_5docentes(Long p8_4_3_5docentes) {
    this.p8_4_3_5docentes = p8_4_3_5docentes;
}


public String getP8_4_3_6uni() {
    return p8_4_3_6uni;
}


public void setP8_4_3_6uni(String p8_4_3_6uni) {
    this.p8_4_3_6uni = p8_4_3_6uni;
}


public String getP8_4_3_6carrera() {
    return p8_4_3_6carrera;
}


public void setP8_4_3_6carrera(String p8_4_3_6carrera) {
    this.p8_4_3_6carrera = p8_4_3_6carrera;
}


public Long getP8_4_3_6docentes() {
    return p8_4_3_6docentes;
}


public void setP8_4_3_6docentes(Long p8_4_3_6docentes) {
    this.p8_4_3_6docentes = p8_4_3_6docentes;
}


public String getP8_4_3_7uni() {
    return p8_4_3_7uni;
}


public void setP8_4_3_7uni(String p8_4_3_7uni) {
    this.p8_4_3_7uni = p8_4_3_7uni;
}


public String getP8_4_3_7carrera() {
    return p8_4_3_7carrera;
}


public void setP8_4_3_7carrera(String p8_4_3_7carrera) {
    this.p8_4_3_7carrera = p8_4_3_7carrera;
}


public Long getP8_4_3_7docentes() {
    return p8_4_3_7docentes;
}


public void setP8_4_3_7docentes(Long p8_4_3_7docentes) {
    this.p8_4_3_7docentes = p8_4_3_7docentes;
}


public String getP8_4_3_8uni() {
    return p8_4_3_8uni;
}


public void setP8_4_3_8uni(String p8_4_3_8uni) {
    this.p8_4_3_8uni = p8_4_3_8uni;
}


public String getP8_4_3_8carrera() {
    return p8_4_3_8carrera;
}


public void setP8_4_3_8carrera(String p8_4_3_8carrera) {
    this.p8_4_3_8carrera = p8_4_3_8carrera;
}


public Long getP8_4_3_8docentes() {
    return p8_4_3_8docentes;
}


public void setP8_4_3_8docentes(Long p8_4_3_8docentes) {
    this.p8_4_3_8docentes = p8_4_3_8docentes;
}


public String getP8_4_3_9uni() {
    return p8_4_3_9uni;
}


public void setP8_4_3_9uni(String p8_4_3_9uni) {
    this.p8_4_3_9uni = p8_4_3_9uni;
}


public String getP8_4_3_9carrera() {
    return p8_4_3_9carrera;
}


public void setP8_4_3_9carrera(String p8_4_3_9carrera) {
    this.p8_4_3_9carrera = p8_4_3_9carrera;
}


public Long getP8_4_3_9docentes() {
    return p8_4_3_9docentes;
}


public void setP8_4_3_9docentes(Long p8_4_3_9docentes) {
    this.p8_4_3_9docentes = p8_4_3_9docentes;
}


public String getP8_4_3_10uni() {
    return p8_4_3_10uni;
}


public void setP8_4_3_10uni(String p8_4_3_10uni) {
    this.p8_4_3_10uni = p8_4_3_10uni;
}


public String getP8_4_3_10carrera() {
    return p8_4_3_10carrera;
}


public void setP8_4_3_10carrera(String p8_4_3_10carrera) {
    this.p8_4_3_10carrera = p8_4_3_10carrera;
}


public Long getP8_4_3_10docentes() {
    return p8_4_3_10docentes;
}


public void setP8_4_3_10docentes(Long p8_4_3_10docentes) {
    this.p8_4_3_10docentes = p8_4_3_10docentes;
}


public String getP8_4_4_1() {
    return p8_4_4_1;
}


public void setP8_4_4_1(String p8_4_4_1) {
    this.p8_4_4_1 = p8_4_4_1;
}


public Long getP8_4_4_1_cantidad() {
    return p8_4_4_1_cantidad;
}


public void setP8_4_4_1_cantidad(Long p8_4_4_1_cantidad) {
    this.p8_4_4_1_cantidad = p8_4_4_1_cantidad;
}


public String getP8_4_4_2() {
    return p8_4_4_2;
}


public void setP8_4_4_2(String p8_4_4_2) {
    this.p8_4_4_2 = p8_4_4_2;
}


public Long getP8_4_4_2_cantidad() {
    return p8_4_4_2_cantidad;
}


public void setP8_4_4_2_cantidad(Long p8_4_4_2_cantidad) {
    this.p8_4_4_2_cantidad = p8_4_4_2_cantidad;
}


public String getP8_4_4_3() {
    return p8_4_4_3;
}


public void setP8_4_4_3(String p8_4_4_3) {
    this.p8_4_4_3 = p8_4_4_3;
}


public Long getP8_4_4_3_cantidad() {
    return p8_4_4_3_cantidad;
}


public void setP8_4_4_3_cantidad(Long p8_4_4_3_cantidad) {
    this.p8_4_4_3_cantidad = p8_4_4_3_cantidad;
}


public String getP8_4_5() {
    return p8_4_5;
}


public void setP8_4_5(String p8_4_5) {
    this.p8_4_5 = p8_4_5;
}


public String getP8_4_6() {
    return p8_4_6;
}


public void setP8_4_6(String p8_4_6) {
    this.p8_4_6 = p8_4_6;
}


public String getP8_4_6_resulta() {
    return p8_4_6_resulta;
}


public void setP8_4_6_resulta(String p8_4_6_resulta) {
    this.p8_4_6_resulta = p8_4_6_resulta;
}


public Long getP8_4_7a_operativo() {
    return p8_4_7a_operativo;
}


public void setP8_4_7a_operativo(Long p8_4_7a_operativo) {
    this.p8_4_7a_operativo = p8_4_7a_operativo;
}


public Long getP8_4_7a_inoperativo() {
    return p8_4_7a_inoperativo;
}


public void setP8_4_7a_inoperativo(Long p8_4_7a_inoperativo) {
    this.p8_4_7a_inoperativo = p8_4_7a_inoperativo;
}


public Long getP8_4_7a_adicional() {
    return p8_4_7a_adicional;
}


public void setP8_4_7a_adicional(Long p8_4_7a_adicional) {
    this.p8_4_7a_adicional = p8_4_7a_adicional;
}


public String getP8_4_7a_gestion() {
    return p8_4_7a_gestion;
}


public void setP8_4_7a_gestion(String p8_4_7a_gestion) {
    this.p8_4_7a_gestion = p8_4_7a_gestion;
}


public Long getP8_4_7b_operativo() {
    return p8_4_7b_operativo;
}


public void setP8_4_7b_operativo(Long p8_4_7b_operativo) {
    this.p8_4_7b_operativo = p8_4_7b_operativo;
}


public Long getP8_4_7b_inoperativo() {
    return p8_4_7b_inoperativo;
}


public void setP8_4_7b_inoperativo(Long p8_4_7b_inoperativo) {
    this.p8_4_7b_inoperativo = p8_4_7b_inoperativo;
}


public Long getP8_4_7b_adicional() {
    return p8_4_7b_adicional;
}


public void setP8_4_7b_adicional(Long p8_4_7b_adicional) {
    this.p8_4_7b_adicional = p8_4_7b_adicional;
}


public String getP8_4_7b_gestion() {
    return p8_4_7b_gestion;
}


public void setP8_4_7b_gestion(String p8_4_7b_gestion) {
    this.p8_4_7b_gestion = p8_4_7b_gestion;
}


public Long getP8_4_7c_operativo() {
    return p8_4_7c_operativo;
}


public void setP8_4_7c_operativo(Long p8_4_7c_operativo) {
    this.p8_4_7c_operativo = p8_4_7c_operativo;
}


public Long getP8_4_7c_inoperativo() {
    return p8_4_7c_inoperativo;
}


public void setP8_4_7c_inoperativo(Long p8_4_7c_inoperativo) {
    this.p8_4_7c_inoperativo = p8_4_7c_inoperativo;
}


public Long getP8_4_7c_adicion() {
    return p8_4_7c_adicion;
}


public void setP8_4_7c_adicion(Long p8_4_7c_adicion) {
    this.p8_4_7c_adicion = p8_4_7c_adicion;
}


public String getP8_4_7c_gestion() {
    return p8_4_7c_gestion;
}


public void setP8_4_7c_gestion(String p8_4_7c_gestion) {
    this.p8_4_7c_gestion = p8_4_7c_gestion;
}


public Long getP8_4_7d_operativo() {
    return p8_4_7d_operativo;
}


public void setP8_4_7d_operativo(Long p8_4_7d_operativo) {
    this.p8_4_7d_operativo = p8_4_7d_operativo;
}


public Long getP8_4_7d_inoperativo() {
    return p8_4_7d_inoperativo;
}


public void setP8_4_7d_inoperativo(Long p8_4_7d_inoperativo) {
    this.p8_4_7d_inoperativo = p8_4_7d_inoperativo;
}


public Long getP8_4_7d_adicion() {
    return p8_4_7d_adicion;
}


public void setP8_4_7d_adicion(Long p8_4_7d_adicion) {
    this.p8_4_7d_adicion = p8_4_7d_adicion;
}


public String getP8_4_7d_gestion() {
    return p8_4_7d_gestion;
}


public void setP8_4_7d_gestion(String p8_4_7d_gestion) {
    this.p8_4_7d_gestion = p8_4_7d_gestion;
}


public Long getP8_4_7e_operativo() {
    return p8_4_7e_operativo;
}


public void setP8_4_7e_operativo(Long p8_4_7e_operativo) {
    this.p8_4_7e_operativo = p8_4_7e_operativo;
}


public Long getP8_4_7e_inoperativo() {
    return p8_4_7e_inoperativo;
}


public void setP8_4_7e_inoperativo(Long p8_4_7e_inoperativo) {
    this.p8_4_7e_inoperativo = p8_4_7e_inoperativo;
}


public Long getP8_4_7e_adicion() {
    return p8_4_7e_adicion;
}


public void setP8_4_7e_adicion(Long p8_4_7e_adicion) {
    this.p8_4_7e_adicion = p8_4_7e_adicion;
}


public String getP8_4_7e_gestion() {
    return p8_4_7e_gestion;
}


public void setP8_4_7e_gestion(String p8_4_7e_gestion) {
    this.p8_4_7e_gestion = p8_4_7e_gestion;
}


public String getP8_4_7f_texto() {
    return p8_4_7f_texto;
}


public void setP8_4_7f_texto(String p8_4_7f_texto) {
    this.p8_4_7f_texto = p8_4_7f_texto;
}


public Long getP8_4_7f_operativo() {
    return p8_4_7f_operativo;
}


public void setP8_4_7f_operativo(Long p8_4_7f_operativo) {
    this.p8_4_7f_operativo = p8_4_7f_operativo;
}


public Long getP8_4_7f_inoperativo() {
    return p8_4_7f_inoperativo;
}


public void setP8_4_7f_inoperativo(Long p8_4_7f_inoperativo) {
    this.p8_4_7f_inoperativo = p8_4_7f_inoperativo;
}


public Long getP8_4_7f_adicion() {
    return p8_4_7f_adicion;
}


public void setP8_4_7f_adicion(Long p8_4_7f_adicion) {
    this.p8_4_7f_adicion = p8_4_7f_adicion;
}


public String getP8_4_7f_gestion() {
    return p8_4_7f_gestion;
}


public void setP8_4_7f_gestion(String p8_4_7f_gestion) {
    this.p8_4_7f_gestion = p8_4_7f_gestion;
}


public String getP8_5_1() {
    return p8_5_1;
}


public void setP8_5_1(String p8_5_1) {
    this.p8_5_1 = p8_5_1;
}


public String getP8_5_2() {
    return p8_5_2;
}


public void setP8_5_2(String p8_5_2) {
    this.p8_5_2 = p8_5_2;
}


public String getP8_5_3() {
    return p8_5_3;
}


public void setP8_5_3(String p8_5_3) {
    this.p8_5_3 = p8_5_3;
}


public String getP8_5_4() {
    return p8_5_4;
}


public void setP8_5_4(String p8_5_4) {
    this.p8_5_4 = p8_5_4;
}


public String getP8_5_5() {
    return p8_5_5;
}


public void setP8_5_5(String p8_5_5) {
    this.p8_5_5 = p8_5_5;
}


public String getP8_5_6() {
    return p8_5_6;
}


public void setP8_5_6(String p8_5_6) {
    this.p8_5_6 = p8_5_6;
}


public String getP8_5_6_1a_accion() {
    return p8_5_6_1a_accion;
}


public void setP8_5_6_1a_accion(String p8_5_6_1a_accion) {
    this.p8_5_6_1a_accion = p8_5_6_1a_accion;
}


public String getP8_5_6_1a_result() {
    return p8_5_6_1a_result;
}


public void setP8_5_6_1a_result(String p8_5_6_1a_result) {
    this.p8_5_6_1a_result = p8_5_6_1a_result;
}


public String getP8_5_6_1b_accion() {
    return p8_5_6_1b_accion;
}


public void setP8_5_6_1b_accion(String p8_5_6_1b_accion) {
    this.p8_5_6_1b_accion = p8_5_6_1b_accion;
}


public String getP8_5_6_1b_result() {
    return p8_5_6_1b_result;
}


public void setP8_5_6_1b_result(String p8_5_6_1b_result) {
    this.p8_5_6_1b_result = p8_5_6_1b_result;
}


public String getP8_5_6_1c_accion() {
    return p8_5_6_1c_accion;
}


public void setP8_5_6_1c_accion(String p8_5_6_1c_accion) {
    this.p8_5_6_1c_accion = p8_5_6_1c_accion;
}


public String getP8_5_6_1c_result() {
    return p8_5_6_1c_result;
}


public void setP8_5_6_1c_result(String p8_5_6_1c_result) {
    this.p8_5_6_1c_result = p8_5_6_1c_result;
}


public String getP8_5_6_1d_accion() {
    return p8_5_6_1d_accion;
}


public void setP8_5_6_1d_accion(String p8_5_6_1d_accion) {
    this.p8_5_6_1d_accion = p8_5_6_1d_accion;
}


public String getP8_5_6_1d_result() {
    return p8_5_6_1d_result;
}


public void setP8_5_6_1d_result(String p8_5_6_1d_result) {
    this.p8_5_6_1d_result = p8_5_6_1d_result;
}


public String getP8_5_6_1e_accion() {
    return p8_5_6_1e_accion;
}


public void setP8_5_6_1e_accion(String p8_5_6_1e_accion) {
    this.p8_5_6_1e_accion = p8_5_6_1e_accion;
}


public String getP8_5_6_1e_result() {
    return p8_5_6_1e_result;
}


public void setP8_5_6_1e_result(String p8_5_6_1e_result) {
    this.p8_5_6_1e_result = p8_5_6_1e_result;
}


public String getP8_5_7() {
    return p8_5_7;
}


public void setP8_5_7(String p8_5_7) {
    this.p8_5_7 = p8_5_7;
}


public String getP8_5_7_motivo() {
    return p8_5_7_motivo;
}


public void setP8_5_7_motivo(String p8_5_7_motivo) {
    this.p8_5_7_motivo = p8_5_7_motivo;
}


public String getP8_5_8() {
    return p8_5_8;
}


public void setP8_5_8(String p8_5_8) {
    this.p8_5_8 = p8_5_8;
}


public String getP8_5_8_motivo() {
    return p8_5_8_motivo;
}


public void setP8_5_8_motivo(String p8_5_8_motivo) {
    this.p8_5_8_motivo = p8_5_8_motivo;
}


public String getP8_5_9() {
    return p8_5_9;
}


public void setP8_5_9(String p8_5_9) {
    this.p8_5_9 = p8_5_9;
}


public String getP8_5_9_motivo() {
    return p8_5_9_motivo;
}


public void setP8_5_9_motivo(String p8_5_9_motivo) {
    this.p8_5_9_motivo = p8_5_9_motivo;
}


public String getP8_5_10() {
    return p8_5_10;
}


public void setP8_5_10(String p8_5_10) {
    this.p8_5_10 = p8_5_10;
}


public String getP8_5_10_motivo() {
    return p8_5_10_motivo;
}


public void setP8_5_10_motivo(String p8_5_10_motivo) {
    this.p8_5_10_motivo = p8_5_10_motivo;
}


public String getP8_5_11() {
    return p8_5_11;
}


public void setP8_5_11(String p8_5_11) {
    this.p8_5_11 = p8_5_11;
}


public String getP8_5_11_motivo() {
    return p8_5_11_motivo;
}


public void setP8_5_11_motivo(String p8_5_11_motivo) {
    this.p8_5_11_motivo = p8_5_11_motivo;
}


public String getP8_5_12() {
    return p8_5_12;
}


public void setP8_5_12(String p8_5_12) {
    this.p8_5_12 = p8_5_12;
}


public String getP8_5_12_motivo() {
    return p8_5_12_motivo;
}


public void setP8_5_12_motivo(String p8_5_12_motivo) {
    this.p8_5_12_motivo = p8_5_12_motivo;
}


public String getP8_5_13() {
    return p8_5_13;
}


public void setP8_5_13(String p8_5_13) {
    this.p8_5_13 = p8_5_13;
}


public String getP8_5_13_motivo() {
    return p8_5_13_motivo;
}


public void setP8_5_13_motivo(String p8_5_13_motivo) {
    this.p8_5_13_motivo = p8_5_13_motivo;
}


public String getP8_5_14() {
    return p8_5_14;
}


public void setP8_5_14(String p8_5_14) {
    this.p8_5_14 = p8_5_14;
}


public String getP8_5_14_motivo() {
    return p8_5_14_motivo;
}


public void setP8_5_14_motivo(String p8_5_14_motivo) {
    this.p8_5_14_motivo = p8_5_14_motivo;
}


public String getP8_5_15() {
    return p8_5_15;
}


public void setP8_5_15(String p8_5_15) {
    this.p8_5_15 = p8_5_15;
}


public String getP8_5_15_motivo() {
    return p8_5_15_motivo;
}


public void setP8_5_15_motivo(String p8_5_15_motivo) {
    this.p8_5_15_motivo = p8_5_15_motivo;
}


public String getP861() {
    return p861;
}


public void setP861(String p861) {
    this.p861 = p861;
}


public String getP862() {
    return p862;
}


public void setP862(String p862) {
    this.p862 = p862;
}


public String getP863() {
    return p863;
}


public void setP863(String p863) {
    this.p863 = p863;
}


public String getP864() {
    return p864;
}


public void setP864(String p864) {
    this.p864 = p864;
}


public String getP865() {
    return p865;
}


public void setP865(String p865) {
    this.p865 = p865;
}


public String getP865Motivo() {
    return p865Motivo;
}


public void setP865Motivo(String p865Motivo) {
    this.p865Motivo = p865Motivo;
}


public String getP866() {
    return p866;
}


public void setP866(String p866) {
    this.p866 = p866;
}


public String getP866Motivo() {
    return p866Motivo;
}


public void setP866Motivo(String p866Motivo) {
    this.p866Motivo = p866Motivo;
}


public String getP867() {
    return p867;
}


public void setP867(String p867) {
    this.p867 = p867;
}


public String getP867Motivo() {
    return p867Motivo;
}


public void setP867Motivo(String p867Motivo) {
    this.p867Motivo = p867Motivo;
}


public String getP868() {
    return p868;
}


public void setP868(String p868) {
    this.p868 = p868;
}


public String getP868Motivo() {
    return p868Motivo;
}


public void setP868Motivo(String p868Motivo) {
    this.p868Motivo = p868Motivo;
}


public String getP869() {
    return p869;
}


public void setP869(String p869) {
    this.p869 = p869;
}


public String getP869Motivo() {
    return p869Motivo;
}


public void setP869Motivo(String p869Motivo) {
    this.p869Motivo = p869Motivo;
}


public String getP8610() {
    return p8610;
}


public void setP8610(String p8610) {
    this.p8610 = p8610;
}


public String getP8610Motivo() {
    return p8610Motivo;
}


public void setP8610Motivo(String p8610Motivo) {
    this.p8610Motivo = p8610Motivo;
}


public String getP8611() {
    return p8611;
}


public void setP8611(String p8611) {
    this.p8611 = p8611;
}


public String getP8611Motivo() {
    return p8611Motivo;
}


public void setP8611Motivo(String p8611Motivo) {
    this.p8611Motivo = p8611Motivo;
}


public String getP871() {
    return p871;
}


public void setP871(String p871) {
    this.p871 = p871;
}


public String getP871Motivo() {
    return p871Motivo;
}


public void setP871Motivo(String p871Motivo) {
    this.p871Motivo = p871Motivo;
}


public String getP872() {
    return p872;
}


public void setP872(String p872) {
    this.p872 = p872;
}


public String getP872Motivo() {
    return p872Motivo;
}


public void setP872Motivo(String p872Motivo) {
    this.p872Motivo = p872Motivo;
}


public String getP873() {
    return p873;
}


public void setP873(String p873) {
    this.p873 = p873;
}


public String getP873Motivo() {
    return p873Motivo;
}


public void setP873Motivo(String p873Motivo) {
    this.p873Motivo = p873Motivo;
}


public String getP874() {
    return p874;
}


public void setP874(String p874) {
    this.p874 = p874;
}


public String getP874Motivo() {
    return p874Motivo;
}


public void setP874Motivo(String p874Motivo) {
    this.p874Motivo = p874Motivo;
}


public String getP875() {
    return p875;
}


public void setP875(String p875) {
    this.p875 = p875;
}


public String getP875Motivo() {
    return p875Motivo;
}


public void setP875Motivo(String p875Motivo) {
    this.p875Motivo = p875Motivo;
}


public String getP876() {
    return p876;
}


public void setP876(String p876) {
    this.p876 = p876;
}


public String getP876Motivo() {
    return p876Motivo;
}


public void setP876Motivo(String p876Motivo) {
    this.p876Motivo = p876Motivo;
}


public String getP877() {
    return p877;
}


public void setP877(String p877) {
    this.p877 = p877;
}


public String getP877Motivo() {
    return p877Motivo;
}


public void setP877Motivo(String p877Motivo) {
    this.p877Motivo = p877Motivo;
}


public String getP878() {
    return p878;
}


public void setP878(String p878) {
    this.p878 = p878;
}


public String getP878Motivo() {
    return p878Motivo;
}


public void setP878Motivo(String p878Motivo) {
    this.p878Motivo = p878Motivo;
}


public String getP879() {
    return p879;
}


public void setP879(String p879) {
    this.p879 = p879;
}


public String getP879Motivo() {
    return p879Motivo;
}


public void setP879Motivo(String p879Motivo) {
    this.p879Motivo = p879Motivo;
}


public String getP8710() {
    return p8710;
}


public void setP8710(String p8710) {
    this.p8710 = p8710;
}


public String getP8710Motivo() {
    return p8710Motivo;
}


public void setP8710Motivo(String p8710Motivo) {
    this.p8710Motivo = p8710Motivo;
}


public String getP871011() {
    return p871011;
}


public void setP871011(String p871011) {
    this.p871011 = p871011;
}


public String getP871011Detalle() {
    return p871011Detalle;
}


public void setP871011Detalle(String p871011Detalle) {
    this.p871011Detalle = p871011Detalle;
}


public String getP871012() {
    return p871012;
}


public void setP871012(String p871012) {
    this.p871012 = p871012;
}


public String getP871012Detalle() {
    return p871012Detalle;
}


public void setP871012Detalle(String p871012Detalle) {
    this.p871012Detalle = p871012Detalle;
}


public String getP8711A() {
    return p8711A;
}


public void setP8711A(String p8711a) {
    p8711A = p8711a;
}


public String getP8711B() {
    return p8711B;
}


public void setP8711B(String p8711b) {
    p8711B = p8711b;
}


public String getP8711C() {
    return p8711C;
}


public void setP8711C(String p8711c) {
    p8711C = p8711c;
}


public String getP8711D() {
    return p8711D;
}


public void setP8711D(String p8711d) {
    p8711D = p8711d;
}


public String getP8711Detalle() {
    return p8711Detalle;
}


public void setP8711Detalle(String p8711Detalle) {
    this.p8711Detalle = p8711Detalle;
}


public String getP8712() {
    return p8712;
}


public void setP8712(String p8712) {
    this.p8712 = p8712;
}


public String getP87121() {
    return p87121;
}


public void setP87121(String p87121) {
    this.p87121 = p87121;
}


public String getP8713() {
    return p8713;
}


public void setP8713(String p8713) {
    this.p8713 = p8713;
}


public String getP8713Detalle() {
    return p8713Detalle;
}


public void setP8713Detalle(String p8713Detalle) {
    this.p8713Detalle = p8713Detalle;
}


public String getP87141() {
    return p87141;
}


public void setP87141(String p87141) {
    this.p87141 = p87141;
}


public String getP87141Detalle() {
    return p87141Detalle;
}


public void setP87141Detalle(String p87141Detalle) {
    this.p87141Detalle = p87141Detalle;
}


public String getP87142() {
    return p87142;
}


public void setP87142(String p87142) {
    this.p87142 = p87142;
}


public String getP87142Detalle() {
    return p87142Detalle;
}


public void setP87142Detalle(String p87142Detalle) {
    this.p87142Detalle = p87142Detalle;
}


public String getP87143() {
    return p87143;
}


public void setP87143(String p87143) {
    this.p87143 = p87143;
}


public String getP87143Detalle() {
    return p87143Detalle;
}


public void setP87143Detalle(String p87143Detalle) {
    this.p87143Detalle = p87143Detalle;
}


public String getP881a() {
    return p881a;
}


public void setP881a(String p881a) {
    this.p881a = p881a;
}


public String getP881b() {
    return p881b;
}


public void setP881b(String p881b) {
    this.p881b = p881b;
}


public String getP881c() {
    return p881c;
}


public void setP881c(String p881c) {
    this.p881c = p881c;
}


public String getP881d() {
    return p881d;
}


public void setP881d(String p881d) {
    this.p881d = p881d;
}


public String getP881e() {
    return p881e;
}


public void setP881e(String p881e) {
    this.p881e = p881e;
}


public String getP891() {
    return p891;
}


public void setP891(String p891) {
    this.p891 = p891;
}


public String getP892a() {
    return p892a;
}


public void setP892a(String p892a) {
    this.p892a = p892a;
}


public String getP892b() {
    return p892b;
}


public void setP892b(String p892b) {
    this.p892b = p892b;
}


public String getP892c() {
    return p892c;
}


public void setP892c(String p892c) {
    this.p892c = p892c;
}


public String getP892d() {
    return p892d;
}


public void setP892d(String p892d) {
    this.p892d = p892d;
}


public String getP892e() {
    return p892e;
}


public void setP892e(String p892e) {
    this.p892e = p892e;
}


public String getP893a() {
    return p893a;
}


public void setP893a(String p893a) {
    this.p893a = p893a;
}


public String getP893b() {
    return p893b;
}


public void setP893b(String p893b) {
    this.p893b = p893b;
}


public String getP893c() {
    return p893c;
}


public void setP893c(String p893c) {
    this.p893c = p893c;
}


public String getP893d() {
    return p893d;
}


public void setP893d(String p893d) {
    this.p893d = p893d;
}


public String getP893e() {
    return p893e;
}


public void setP893e(String p893e) {
    this.p893e = p893e;
}


public String getP893eDetalle() {
    return p893eDetalle;
}


public void setP893eDetalle(String p893eDetalle) {
    this.p893eDetalle = p893eDetalle;
}


public String getP894a() {
    return p894a;
}


public void setP894a(String p894a) {
    this.p894a = p894a;
}


public String getP894b() {
    return p894b;
}


public void setP894b(String p894b) {
    this.p894b = p894b;
}


public String getP894c() {
    return p894c;
}


public void setP894c(String p894c) {
    this.p894c = p894c;
}


public String getP894d() {
    return p894d;
}


public void setP894d(String p894d) {
    this.p894d = p894d;
}


public String getP810a() {
    return p810a;
}


public void setP810a(String p810a) {
    this.p810a = p810a;
}


public String getP810b() {
    return p810b;
}


public void setP810b(String p810b) {
    this.p810b = p810b;
}


public String getP810c() {
    return p810c;
}


public void setP810c(String p810c) {
    this.p810c = p810c;
}


public String getP810d() {
    return p810d;
}


public void setP810d(String p810d) {
    this.p810d = p810d;
}


public String getP810e() {
    return p810e;
}


public void setP810e(String p810e) {
    this.p810e = p810e;
}


public String getP810eDetalle() {
    return p810eDetalle;
}


public void setP810eDetalle(String p810eDetalle) {
    this.p810eDetalle = p810eDetalle;
}


public String getP8_4_3_total() {
    return p8_4_3_total;
}


public void setP8_4_3_total(String p8_4_3_total) {
    this.p8_4_3_total = p8_4_3_total;
}



}
