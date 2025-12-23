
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
@Table(name = "JUVENILES_FICHA_S2", schema = "SIGA")
public class Ficha2Entity {

   @Id
    @Column(name = "ID_FICHA_S2")
    private Long idFichas2;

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


    @Column(name = "ESTADO_S2", length = 1)
    private String estado_s2;


    @Column(name = "USU_VALIDA", length = 30)
    private String usuValida;

    @Column(name = "FCH_VALIDA")
    private LocalDate fchValida;
    /////// KENNER

    @Column(name = "P2_6_A_A")
    private String p2_6_a_a;

    @Column(name = "P2_6_A_B")
    private String p2_6_a_b;

    @Column(name = "P2_6_A_C")
    private String p2_6_a_c;

    @Column(name = "P2_6_A_D")
    private Integer p2_6_a_d;

    @Column(name = "P2_6_A_E")
    private String p2_6_a_e;

    @Column(name = "P2_6_B_A")
    private String p2_6_b_a;

    @Column(name = "P2_6_B_B")
    private String p2_6_b_b;

    @Column(name = "P2_6_B_C")
    private String p2_6_b_c;

    @Column(name = "P2_6_B_D")
    private Integer p2_6_b_d;

    @Column(name = "P2_6_B_E")
    private String p2_6_b_e;

    @Column(name = "P2_6_C_A")
    private String p2_6_c_a;

    @Column(name = "P2_6_C_B")
    private String p2_6_c_b;

    @Column(name = "P2_6_C_C")
    private String p2_6_c_c;

    @Column(name = "P2_6_C_D")
    private Integer p2_6_c_d;

    @Column(name = "P2_6_C_E")
    private String p2_6_c_e;

    @Column(name = "P2_6_D_A")
    private String p2_6_d_a;

    @Column(name = "P2_6_D_B")
    private String p2_6_d_b;

    @Column(name = "P2_6_D_C")
    private String p2_6_d_c;

    @Column(name = "P2_6_D_D")
    private Integer p2_6_d_d;

    @Column(name = "P2_6_D_E")
    private String p2_6_d_e;

    @Column(name = "P2_6_E_A")
    private String p2_6_e_a;

    @Column(name = "P2_6_E_B")
    private String p2_6_e_b;

    @Column(name = "P2_6_E_C")
    private String p2_6_e_c;

    @Column(name = "P2_6_E_D")
    private Integer p2_6_e_d;

    @Column(name = "P2_6_E_E")
    private String p2_6_e_e;

    @Column(name = "P2_6_F_A")
    private String p2_6_f_a;

    @Column(name = "P2_6_F_B")
    private String p2_6_f_b;

    @Column(name = "P2_6_F_C")
    private String p2_6_f_c;

    @Column(name = "P2_6_F_D")
    private Integer p2_6_f_d;

    @Column(name = "P2_6_F_E")
    private String p2_6_f_e;

    @Column(name = "P2_6_G_A")
    private String p2_6_g_a;

    @Column(name = "P2_6_G_B")
    private String p2_6_g_b;

    @Column(name = "P2_6_G_C")
    private String p2_6_g_c;

    @Column(name = "P2_6_G_D")
    private Integer p2_6_g_d;

    @Column(name = "P2_6_G_E")
    private String p2_6_g_e;

    @Column(name = "P2_6_H_A")
    private String p2_6_h_a;

    @Column(name = "P2_6_H_B")
    private String p2_6_h_b;

    @Column(name = "P2_6_H_C")
    private String p2_6_h_c;

    @Column(name = "P2_6_H_D")
    private Integer p2_6_h_d;

    @Column(name = "P2_6_H_E")
    private String p2_6_h_e;

    @Column(name = "P2_6_I_A")
    private String p2_6_i_a;

    @Column(name = "P2_6_I_B")
    private String p2_6_i_b;

    @Column(name = "P2_6_I_C")
    private String p2_6_i_c;

    @Column(name = "P2_6_I_D")
    private Integer p2_6_i_d;

    @Column(name = "P2_6_I_E")
    private String p2_6_i_e;

    @Column(name = "P2_6_J_A")
    private String p2_6_j_a;

    @Column(name = "P2_6_J_B")
    private String p2_6_j_b;

    @Column(name = "P2_6_J_C")
    private String p2_6_j_c;

    @Column(name = "P2_6_J_D")
    private Integer p2_6_j_d;

    @Column(name = "P2_6_J_E")
    private String p2_6_j_e;

    @Column(name = "P2_6_K_A")
    private String p2_6_k_a;

    @Column(name = "P2_6_K_B")
    private String p2_6_k_b;

    @Column(name = "P2_6_K_C")
    private String p2_6_k_c;

    @Column(name = "P2_6_K_D")
    private Integer p2_6_k_d;

    @Column(name = "P2_6_K_E")
    private String p2_6_k_e;

    @Column(name = "P2_6_L_A")
    private String p2_6_l_a;

    @Column(name = "P2_6_L_B")
    private String p2_6_l_b;

    @Column(name = "P2_6_L_C")
    private String p2_6_l_c;

    @Column(name = "P2_6_L_D")
    private Integer p2_6_l_d;

    @Column(name = "P2_6_L_E")
    private String p2_6_l_e;

    @Column(name = "P2_6_M_A")
    private String p2_6_m_a;

    @Column(name = "P2_6_M_B")
    private String p2_6_m_b;

    @Column(name = "P2_6_M_C")
    private String p2_6_m_c;

    @Column(name = "P2_6_M_D")
    private Integer p2_6_m_d;

    @Column(name = "P2_6_M_E")
    private String p2_6_m_e;

    @Column(name = "P2_6_N_A")
    private String p2_6_n_a;

    @Column(name = "P2_6_N_B")
    private String p2_6_n_b;

    @Column(name = "P2_6_N_C")
    private String p2_6_n_c;

    @Column(name = "P2_6_N_D")
    private Integer p2_6_n_d;

    @Column(name = "P2_6_N_E")
    private String p2_6_n_e;

    @Column(name = "P2_6_O_A")
    private String p2_6_o_a;

    @Column(name = "P2_6_O_B")
    private String p2_6_o_b;

    @Column(name = "P2_6_O_C")
    private String p2_6_o_c;

    @Column(name = "P2_6_O_D")
    private Integer p2_6_o_d;

    @Column(name = "P2_6_O_E")
    private String p2_6_o_e;

    @Column(name = "P2_6_P_A")
    private String p2_6_p_a;

    @Column(name = "P2_6_P_B")
    private String p2_6_p_b;

    @Column(name = "P2_6_P_C")
    private String p2_6_p_c;

    @Column(name = "P2_6_P_D")
    private Integer p2_6_p_d;

    @Column(name = "P2_6_P_E")
    private String p2_6_p_e;

    @Column(name = "P2_6_Q_A")
    private String p2_6_q_a;

    @Column(name = "P2_6_Q_B")
    private String p2_6_q_b;

    @Column(name = "P2_6_Q_C")
    private String p2_6_q_c;

    @Column(name = "P2_6_Q_D")
    private Integer p2_6_q_d;

    @Column(name = "P2_6_Q_E")
    private String p2_6_q_e;

    @Column(name = "P2_6_R_A")
    private String p2_6_r_a;

    @Column(name = "P2_6_R_B")
    private String p2_6_r_b;

    @Column(name = "P2_6_R_C")
    private String p2_6_r_c;

    @Column(name = "P2_6_R_D")
    private Integer p2_6_r_d;

    @Column(name = "P2_6_R_E")
    private String p2_6_r_e;

    @Column(name = "P2_6_S_A")
    private String p2_6_s_a;

    @Column(name = "P2_6_S_B")
    private String p2_6_s_b;

    @Column(name = "P2_6_S_C")
    private String p2_6_s_c;

    @Column(name = "P2_6_S_D")
    private Integer p2_6_s_d;

    @Column(name = "P2_6_S_E")
    private String p2_6_s_e;

    @Column(name = "P2_6_T_A")
    private String p2_6_t_a;

    @Column(name = "P2_6_T_B")
    private String p2_6_t_b;

    @Column(name = "P2_6_T_C")
    private String p2_6_t_c;

    @Column(name = "P2_6_T_D")
    private Integer p2_6_t_d;

    @Column(name = "P2_6_T_E")
    private String p2_6_t_e;
////

    @Column(name = "P2_6_U_A")
    private String p2_6_u_a;

    @Column(name = "P2_6_U_B")
    private String p2_6_u_b;

    @Column(name = "P2_6_U_C")
    private String p2_6_u_c;

    @Column(name = "P2_6_U_D")
    private Integer p2_6_u_d;

    @Column(name = "P2_6_U_E")
    private String p2_6_u_e;

/// 
    @Column(name = "P2_6_V_A")
    private String p2_6_v_a;

    @Column(name = "P2_6_V_B")
    private String p2_6_v_b;

    @Column(name = "P2_6_V_C")
    private String p2_6_v_c;

    @Column(name = "P2_6_V_D")
    private Integer p2_6_v_d;

    @Column(name = "P2_6_V_E")
    private String p2_6_v_e;

    @Column(name = "P2_7_1A")
    private String p2_7_1a;

    @Column(name = "P2_7_2A")
    private String p2_7_2a;

    @Column(name = "P2_7_3A")
    private String p2_7_3a;

    @Column(name = "P2_7_4A")
    private String p2_7_4a;

    @Column(name = "P2_7_5A")
    private String p2_7_5a;

    @Column(name = "P2_7_6A")
    private String p2_7_6a;

    @Column(name = "P2_7_7A")
    private String p2_7_7a;

    @Column(name = "P2_7_8A")
    private String p2_7_8a;

    @Column(name = "P2_7_9A")
    private String p2_7_9a;

    @Column(name = "P2_7_1B")
    private String p2_7_1b;

    @Column(name = "P2_7_2B")
    private String p2_7_2b;

    @Column(name = "P2_7_3B")
    private String p2_7_3b;

    @Column(name = "P2_7_4B")
    private String p2_7_4b;

    @Column(name = "P2_7_5B")
    private String p2_7_5b;

    @Column(name = "P2_7_6B")
    private String p2_7_6b;

    @Column(name = "P2_7_7B")
    private String p2_7_7b;

    @Column(name = "P2_7_8B")
    private String p2_7_8b;

    @Column(name = "P2_7_9B")
    private String p2_7_9b;

    @Column(name = "P2_7_1C")
    private String p2_7_1c;

    @Column(name = "P2_7_2C")
    private String p2_7_2c;

    @Column(name = "P2_7_3C")
    private String p2_7_3c;

    @Column(name = "P2_7_4C")
    private String p2_7_4c;

    @Column(name = "P2_7_5C")
    private String p2_7_5c;

    @Column(name = "P2_7_6C")
    private String p2_7_6c;

    @Column(name = "P2_7_7C")
    private String p2_7_7c;

    @Column(name = "P2_7_8C")
    private String p2_7_8c;

    @Column(name = "P2_7_9C")
    private String p2_7_9c;

    @Column(name = "P2_7_1D")
    private String p2_7_1d;

    @Column(name = "P2_7_2D")
    private String p2_7_2d;

    @Column(name = "P2_7_3D")
    private String p2_7_3d;

    @Column(name = "P2_7_4D")
    private String p2_7_4d;

    @Column(name = "P2_7_5D")
    private String p2_7_5d;

    @Column(name = "P2_7_6D")
    private String p2_7_6d;

    @Column(name = "P2_7_7D")
    private String p2_7_7d;

    @Column(name = "P2_7_8D")
    private String p2_7_8d;

    @Column(name = "P2_7_9D")
    private String p2_7_9d;

    @Column(name = "P2_7_1E")
    private String p2_7_1e;

    @Column(name = "P2_7_2E")
    private String p2_7_2e;

    @Column(name = "P2_7_3E")
    private String p2_7_3e;

    @Column(name = "P2_7_4E")
    private String p2_7_4e;

    @Column(name = "P2_7_5E")
    private String p2_7_5e;

    @Column(name = "P2_7_6E")
    private String p2_7_6e;

    @Column(name = "P2_7_7E")
    private String p2_7_7e;

    @Column(name = "P2_7_8E")
    private String p2_7_8e;

    @Column(name = "P2_7_9E")
    private String p2_7_9e;

    @Column(name = "P2_7_1F")
    private String p2_7_1f;

    @Column(name = "P2_7_2F")
    private String p2_7_2f;

    @Column(name = "P2_7_3F")
    private String p2_7_3f;

    @Column(name = "P2_7_4F")
    private String p2_7_4f;

    @Column(name = "P2_7_5F")
    private String p2_7_5f;

    @Column(name = "P2_7_6F")
    private String p2_7_6f;

    @Column(name = "P2_7_7F")
    private String p2_7_7f;

    @Column(name = "P2_7_8F")
    private String p2_7_8f;

    @Column(name = "P2_7_9F")
    private String p2_7_9f;

    @Column(name = "P2_8_A1")
    private String p2_8_a1;

    @Column(name = "P2_8_A2")
    private String p2_8_a2;

    @Column(name = "P2_8_A3")
    private String p2_8_a3;

    @Column(name = "P2_8_A4")
    private String p2_8_a4;

    @Column(name = "P2_8_A5")
    private String p2_8_a5;

    @Column(name = "P2_8_B1")
    private String p2_8_b1;

    @Column(name = "P2_8_B2")
    private String p2_8_b2;

    @Column(name = "P2_8_B3")
    private String p2_8_b3;

    @Column(name = "P2_8_B4")
    private String p2_8_b4;

    @Column(name = "P2_8_B5")
    private String p2_8_b5;

    @Column(name = "P2_8_C1")
    private String p2_8_c1;

    @Column(name = "P2_8_C2")
    private String p2_8_c2;

    @Column(name = "P2_8_C3")
    private String p2_8_c3;

    @Column(name = "P2_8_C4")
    private String p2_8_c4;

    @Column(name = "P2_8_C5")
    private String p2_8_c5;

    @Column(name = "P2_8_D1")
    private String p2_8_d1;

    @Column(name = "P2_8_D2")
    private String p2_8_d2;

    @Column(name = "P2_8_D3")
    private String p2_8_d3;

    @Column(name = "P2_8_D4")
    private String p2_8_d4;

    @Column(name = "P2_8_D5")
    private String p2_8_d5;

    @Column(name = "P2_8_E1")
    private String p2_8_e1;

    @Column(name = "P2_8_E2")
    private String p2_8_e2;

    @Column(name = "P2_8_E3")
    private String p2_8_e3;

    @Column(name = "P2_8_E4")
    private String p2_8_e4;

    @Column(name = "P2_8_E5")
    private String p2_8_e5;


    /////


    @Column(name = "P2_7_1", length = 1)
    private String p2_7_1;

    @Column(name = "P2_7_2", length = 1010)
    private String p2_7_2;

    //////
////KENNER

    //////////

    @Column(name = "P2_9_OBSERVACIONES", length = 1010)
    private String p2_9_observaciones;

    @Column(name = "P2_10_1", length = 1)
    private String p2_10_1;

    @Column(name = "P2_10_2", length = 1)
    private String p2_10_2;

    @Column(name = "P2_10_3", length = 1)
    private String p2_10_3;

    @Column(name = "P2_11_1", length = 1)
    private String p2_11_1;

    @Column(name = "P2_11_2", length = 1)
    private String p2_11_2;

    @Column(name = "P2_11_3", length = 1)
    private String p2_11_3;

    
    @Column(name = "p2_12_fuente", length = 1)
    private String p2_12_fuente;


    @Column(name = "P2_12_A_OBSER", length = 1010)
    private String p2_12_a_obser;


    @Column(name = "P2_12_B_OBSER", length = 1010)
    private String p2_12_b_obser;


    @Column(name = "P2_12_C_OBSER", length = 1010)
    private String p2_12_c_obser;


    @Column(name = "P2_12_OTRO", length = 1010)
    private String p2_12_otro;


    @Column(name = "P2_12_OTRO_OBSER", length = 1010)
    private String p2_12_otro_obser;

    @Column(name = "P2_13_1_A", length = 1)
    private String p2_13_1_a;

    @Column(name = "P2_13A_2", length = 1)
    private String p2_13a_2;

    @Column(name = "P2_13A_3", length = 1)
    private String p2_13a_3;

    @Column(name = "P2_13A_4", length = 1)
    private String p2_13a_4;

    @Column(name = "P2_13A_5", length = 1)
    private String p2_13a_5;

    @Column(name = "P2_13_1_B", length = 1)
    private String p2_13_1_b;

    @Column(name = "P2_13B_2", length = 1)
    private String p2_13b_2;

    @Column(name = "P2_13B_3", length = 1)
    private String p2_13b_3;

    @Column(name = "P2_13B_4", length = 1)
    private String p2_13b_4;

    @Column(name = "P2_13B_5", length = 1)
    private String p2_13b_5;

    @Column(name = "P2_13_1_C", length = 1)
    private String p2_13_1_c;

    @Column(name = "P2_13C_2", length = 1)
    private String p2_13c_2;

    @Column(name = "P2_13C_3", length = 1)
    private String p2_13c_3;

    @Column(name = "P2_13C_4", length = 1)
    private String p2_13c_4;

    @Column(name = "P2_13C_5", length = 1)
    private String p2_13c_5;

    @Column(name = "P2_14_1", length = 1)
    private String p2_14_1;

    @Column(name = "P2_14_2", length = 1)
    private String p2_14_2;

    @Column(name = "P2_14_3_A", length = 1)
    private String p2_14_3_a;

    @Column(name = "P2_14_3_B", length = 1)
    private String p2_14_3_b;

    @Column(name = "P2_14_3_C", length = 1)
    private String p2_14_3_c;

    @Column(name = "P2_14_3_D", length = 1)
    private String p2_14_3_d;

    @Column(name = "P2_14_3_D_DETALLE", length = 1010)
    private String p2_14_3_d_detalle;

    @Column(name = "P2_14_4", length = 1)
    private String p2_14_4;

    @Column(name = "P2_14_5", length = 1)
    private String p2_14_5;

    @Column(name = "P2_14_6", length = 1)
    private String p2_14_6;

    @Column(name = "P2_14_7", length = 1)
    private String p2_14_7;


     @Column(name = "VALIDA_S2", length = 1)
    private String valida_s2;


     public Long getIdFichas2() {
         return idFichas2;
     }


     public void setIdFichas2(Long idFichas2) {
         this.idFichas2 = idFichas2;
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


     public String getEstado_s2() {
         return estado_s2;
     }


     public void setEstado_s2(String estado_s2) {
         this.estado_s2 = estado_s2;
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


     public String getP2_6_a_a() {
         return p2_6_a_a;
     }


     public void setP2_6_a_a(String p2_6_a_a) {
         this.p2_6_a_a = p2_6_a_a;
     }


     public String getP2_6_a_b() {
         return p2_6_a_b;
     }


     public void setP2_6_a_b(String p2_6_a_b) {
         this.p2_6_a_b = p2_6_a_b;
     }


     public String getP2_6_a_c() {
         return p2_6_a_c;
     }


     public void setP2_6_a_c(String p2_6_a_c) {
         this.p2_6_a_c = p2_6_a_c;
     }


     public Integer getP2_6_a_d() {
         return p2_6_a_d;
     }


     public void setP2_6_a_d(Integer p2_6_a_d) {
         this.p2_6_a_d = p2_6_a_d;
     }


     public String getP2_6_a_e() {
         return p2_6_a_e;
     }


     public void setP2_6_a_e(String p2_6_a_e) {
         this.p2_6_a_e = p2_6_a_e;
     }


     public String getP2_6_b_a() {
         return p2_6_b_a;
     }


     public void setP2_6_b_a(String p2_6_b_a) {
         this.p2_6_b_a = p2_6_b_a;
     }


     public String getP2_6_b_b() {
         return p2_6_b_b;
     }


     public void setP2_6_b_b(String p2_6_b_b) {
         this.p2_6_b_b = p2_6_b_b;
     }


     public String getP2_6_b_c() {
         return p2_6_b_c;
     }


     public void setP2_6_b_c(String p2_6_b_c) {
         this.p2_6_b_c = p2_6_b_c;
     }


     public Integer getP2_6_b_d() {
         return p2_6_b_d;
     }


     public void setP2_6_b_d(Integer p2_6_b_d) {
         this.p2_6_b_d = p2_6_b_d;
     }


     public String getP2_6_b_e() {
         return p2_6_b_e;
     }


     public void setP2_6_b_e(String p2_6_b_e) {
         this.p2_6_b_e = p2_6_b_e;
     }


     public String getP2_6_c_a() {
         return p2_6_c_a;
     }


     public void setP2_6_c_a(String p2_6_c_a) {
         this.p2_6_c_a = p2_6_c_a;
     }


     public String getP2_6_c_b() {
         return p2_6_c_b;
     }


     public void setP2_6_c_b(String p2_6_c_b) {
         this.p2_6_c_b = p2_6_c_b;
     }


     public String getP2_6_c_c() {
         return p2_6_c_c;
     }


     public void setP2_6_c_c(String p2_6_c_c) {
         this.p2_6_c_c = p2_6_c_c;
     }


     public Integer getP2_6_c_d() {
         return p2_6_c_d;
     }


     public void setP2_6_c_d(Integer p2_6_c_d) {
         this.p2_6_c_d = p2_6_c_d;
     }


     public String getP2_6_c_e() {
         return p2_6_c_e;
     }


     public void setP2_6_c_e(String p2_6_c_e) {
         this.p2_6_c_e = p2_6_c_e;
     }


     public String getP2_6_d_a() {
         return p2_6_d_a;
     }


     public void setP2_6_d_a(String p2_6_d_a) {
         this.p2_6_d_a = p2_6_d_a;
     }


     public String getP2_6_d_b() {
         return p2_6_d_b;
     }


     public void setP2_6_d_b(String p2_6_d_b) {
         this.p2_6_d_b = p2_6_d_b;
     }


     public String getP2_6_d_c() {
         return p2_6_d_c;
     }


     public void setP2_6_d_c(String p2_6_d_c) {
         this.p2_6_d_c = p2_6_d_c;
     }


     public Integer getP2_6_d_d() {
         return p2_6_d_d;
     }


     public void setP2_6_d_d(Integer p2_6_d_d) {
         this.p2_6_d_d = p2_6_d_d;
     }


     public String getP2_6_d_e() {
         return p2_6_d_e;
     }


     public void setP2_6_d_e(String p2_6_d_e) {
         this.p2_6_d_e = p2_6_d_e;
     }


     public String getP2_6_e_a() {
         return p2_6_e_a;
     }


     public void setP2_6_e_a(String p2_6_e_a) {
         this.p2_6_e_a = p2_6_e_a;
     }


     public String getP2_6_e_b() {
         return p2_6_e_b;
     }


     public void setP2_6_e_b(String p2_6_e_b) {
         this.p2_6_e_b = p2_6_e_b;
     }


     public String getP2_6_e_c() {
         return p2_6_e_c;
     }


     public void setP2_6_e_c(String p2_6_e_c) {
         this.p2_6_e_c = p2_6_e_c;
     }


     public Integer getP2_6_e_d() {
         return p2_6_e_d;
     }


     public void setP2_6_e_d(Integer p2_6_e_d) {
         this.p2_6_e_d = p2_6_e_d;
     }


     public String getP2_6_e_e() {
         return p2_6_e_e;
     }


     public void setP2_6_e_e(String p2_6_e_e) {
         this.p2_6_e_e = p2_6_e_e;
     }


     public String getP2_6_f_a() {
         return p2_6_f_a;
     }


     public void setP2_6_f_a(String p2_6_f_a) {
         this.p2_6_f_a = p2_6_f_a;
     }


     public String getP2_6_f_b() {
         return p2_6_f_b;
     }


     public void setP2_6_f_b(String p2_6_f_b) {
         this.p2_6_f_b = p2_6_f_b;
     }


     public String getP2_6_f_c() {
         return p2_6_f_c;
     }


     public void setP2_6_f_c(String p2_6_f_c) {
         this.p2_6_f_c = p2_6_f_c;
     }


     public Integer getP2_6_f_d() {
         return p2_6_f_d;
     }


     public void setP2_6_f_d(Integer p2_6_f_d) {
         this.p2_6_f_d = p2_6_f_d;
     }


     public String getP2_6_f_e() {
         return p2_6_f_e;
     }


     public void setP2_6_f_e(String p2_6_f_e) {
         this.p2_6_f_e = p2_6_f_e;
     }


     public String getP2_6_g_a() {
         return p2_6_g_a;
     }


     public void setP2_6_g_a(String p2_6_g_a) {
         this.p2_6_g_a = p2_6_g_a;
     }


     public String getP2_6_g_b() {
         return p2_6_g_b;
     }


     public void setP2_6_g_b(String p2_6_g_b) {
         this.p2_6_g_b = p2_6_g_b;
     }


     public String getP2_6_g_c() {
         return p2_6_g_c;
     }


     public void setP2_6_g_c(String p2_6_g_c) {
         this.p2_6_g_c = p2_6_g_c;
     }


     public Integer getP2_6_g_d() {
         return p2_6_g_d;
     }


     public void setP2_6_g_d(Integer p2_6_g_d) {
         this.p2_6_g_d = p2_6_g_d;
     }


     public String getP2_6_g_e() {
         return p2_6_g_e;
     }


     public void setP2_6_g_e(String p2_6_g_e) {
         this.p2_6_g_e = p2_6_g_e;
     }


     public String getP2_6_h_a() {
         return p2_6_h_a;
     }


     public void setP2_6_h_a(String p2_6_h_a) {
         this.p2_6_h_a = p2_6_h_a;
     }


     public String getP2_6_h_b() {
         return p2_6_h_b;
     }


     public void setP2_6_h_b(String p2_6_h_b) {
         this.p2_6_h_b = p2_6_h_b;
     }


     public String getP2_6_h_c() {
         return p2_6_h_c;
     }


     public void setP2_6_h_c(String p2_6_h_c) {
         this.p2_6_h_c = p2_6_h_c;
     }


     public Integer getP2_6_h_d() {
         return p2_6_h_d;
     }


     public void setP2_6_h_d(Integer p2_6_h_d) {
         this.p2_6_h_d = p2_6_h_d;
     }


     public String getP2_6_h_e() {
         return p2_6_h_e;
     }


     public void setP2_6_h_e(String p2_6_h_e) {
         this.p2_6_h_e = p2_6_h_e;
     }


     public String getP2_6_i_a() {
         return p2_6_i_a;
     }


     public void setP2_6_i_a(String p2_6_i_a) {
         this.p2_6_i_a = p2_6_i_a;
     }


     public String getP2_6_i_b() {
         return p2_6_i_b;
     }


     public void setP2_6_i_b(String p2_6_i_b) {
         this.p2_6_i_b = p2_6_i_b;
     }


     public String getP2_6_i_c() {
         return p2_6_i_c;
     }


     public void setP2_6_i_c(String p2_6_i_c) {
         this.p2_6_i_c = p2_6_i_c;
     }


     public Integer getP2_6_i_d() {
         return p2_6_i_d;
     }


     public void setP2_6_i_d(Integer p2_6_i_d) {
         this.p2_6_i_d = p2_6_i_d;
     }


     public String getP2_6_i_e() {
         return p2_6_i_e;
     }


     public void setP2_6_i_e(String p2_6_i_e) {
         this.p2_6_i_e = p2_6_i_e;
     }


     public String getP2_6_j_a() {
         return p2_6_j_a;
     }


     public void setP2_6_j_a(String p2_6_j_a) {
         this.p2_6_j_a = p2_6_j_a;
     }


     public String getP2_6_j_b() {
         return p2_6_j_b;
     }


     public void setP2_6_j_b(String p2_6_j_b) {
         this.p2_6_j_b = p2_6_j_b;
     }


     public String getP2_6_j_c() {
         return p2_6_j_c;
     }


     public void setP2_6_j_c(String p2_6_j_c) {
         this.p2_6_j_c = p2_6_j_c;
     }


     public Integer getP2_6_j_d() {
         return p2_6_j_d;
     }


     public void setP2_6_j_d(Integer p2_6_j_d) {
         this.p2_6_j_d = p2_6_j_d;
     }


     public String getP2_6_j_e() {
         return p2_6_j_e;
     }


     public void setP2_6_j_e(String p2_6_j_e) {
         this.p2_6_j_e = p2_6_j_e;
     }


     public String getP2_6_k_a() {
         return p2_6_k_a;
     }


     public void setP2_6_k_a(String p2_6_k_a) {
         this.p2_6_k_a = p2_6_k_a;
     }


     public String getP2_6_k_b() {
         return p2_6_k_b;
     }


     public void setP2_6_k_b(String p2_6_k_b) {
         this.p2_6_k_b = p2_6_k_b;
     }


     public String getP2_6_k_c() {
         return p2_6_k_c;
     }


     public void setP2_6_k_c(String p2_6_k_c) {
         this.p2_6_k_c = p2_6_k_c;
     }


     public Integer getP2_6_k_d() {
         return p2_6_k_d;
     }


     public void setP2_6_k_d(Integer p2_6_k_d) {
         this.p2_6_k_d = p2_6_k_d;
     }


     public String getP2_6_k_e() {
         return p2_6_k_e;
     }


     public void setP2_6_k_e(String p2_6_k_e) {
         this.p2_6_k_e = p2_6_k_e;
     }


     public String getP2_6_l_a() {
         return p2_6_l_a;
     }


     public void setP2_6_l_a(String p2_6_l_a) {
         this.p2_6_l_a = p2_6_l_a;
     }


     public String getP2_6_l_b() {
         return p2_6_l_b;
     }


     public void setP2_6_l_b(String p2_6_l_b) {
         this.p2_6_l_b = p2_6_l_b;
     }


     public String getP2_6_l_c() {
         return p2_6_l_c;
     }


     public void setP2_6_l_c(String p2_6_l_c) {
         this.p2_6_l_c = p2_6_l_c;
     }


     public Integer getP2_6_l_d() {
         return p2_6_l_d;
     }


     public void setP2_6_l_d(Integer p2_6_l_d) {
         this.p2_6_l_d = p2_6_l_d;
     }


     public String getP2_6_l_e() {
         return p2_6_l_e;
     }


     public void setP2_6_l_e(String p2_6_l_e) {
         this.p2_6_l_e = p2_6_l_e;
     }


     public String getP2_6_m_a() {
         return p2_6_m_a;
     }


     public void setP2_6_m_a(String p2_6_m_a) {
         this.p2_6_m_a = p2_6_m_a;
     }


     public String getP2_6_m_b() {
         return p2_6_m_b;
     }


     public void setP2_6_m_b(String p2_6_m_b) {
         this.p2_6_m_b = p2_6_m_b;
     }


     public String getP2_6_m_c() {
         return p2_6_m_c;
     }


     public void setP2_6_m_c(String p2_6_m_c) {
         this.p2_6_m_c = p2_6_m_c;
     }


     public Integer getP2_6_m_d() {
         return p2_6_m_d;
     }


     public void setP2_6_m_d(Integer p2_6_m_d) {
         this.p2_6_m_d = p2_6_m_d;
     }


     public String getP2_6_m_e() {
         return p2_6_m_e;
     }


     public void setP2_6_m_e(String p2_6_m_e) {
         this.p2_6_m_e = p2_6_m_e;
     }


     public String getP2_6_n_a() {
         return p2_6_n_a;
     }


     public void setP2_6_n_a(String p2_6_n_a) {
         this.p2_6_n_a = p2_6_n_a;
     }


     public String getP2_6_n_b() {
         return p2_6_n_b;
     }


     public void setP2_6_n_b(String p2_6_n_b) {
         this.p2_6_n_b = p2_6_n_b;
     }


     public String getP2_6_n_c() {
         return p2_6_n_c;
     }


     public void setP2_6_n_c(String p2_6_n_c) {
         this.p2_6_n_c = p2_6_n_c;
     }


     public Integer getP2_6_n_d() {
         return p2_6_n_d;
     }


     public void setP2_6_n_d(Integer p2_6_n_d) {
         this.p2_6_n_d = p2_6_n_d;
     }


     public String getP2_6_n_e() {
         return p2_6_n_e;
     }


     public void setP2_6_n_e(String p2_6_n_e) {
         this.p2_6_n_e = p2_6_n_e;
     }


     public String getP2_6_o_a() {
         return p2_6_o_a;
     }


     public void setP2_6_o_a(String p2_6_o_a) {
         this.p2_6_o_a = p2_6_o_a;
     }


     public String getP2_6_o_b() {
         return p2_6_o_b;
     }


     public void setP2_6_o_b(String p2_6_o_b) {
         this.p2_6_o_b = p2_6_o_b;
     }


     public String getP2_6_o_c() {
         return p2_6_o_c;
     }


     public void setP2_6_o_c(String p2_6_o_c) {
         this.p2_6_o_c = p2_6_o_c;
     }


     public Integer getP2_6_o_d() {
         return p2_6_o_d;
     }


     public void setP2_6_o_d(Integer p2_6_o_d) {
         this.p2_6_o_d = p2_6_o_d;
     }


     public String getP2_6_o_e() {
         return p2_6_o_e;
     }


     public void setP2_6_o_e(String p2_6_o_e) {
         this.p2_6_o_e = p2_6_o_e;
     }


     public String getP2_6_p_a() {
         return p2_6_p_a;
     }


     public void setP2_6_p_a(String p2_6_p_a) {
         this.p2_6_p_a = p2_6_p_a;
     }


     public String getP2_6_p_b() {
         return p2_6_p_b;
     }


     public void setP2_6_p_b(String p2_6_p_b) {
         this.p2_6_p_b = p2_6_p_b;
     }


     public String getP2_6_p_c() {
         return p2_6_p_c;
     }


     public void setP2_6_p_c(String p2_6_p_c) {
         this.p2_6_p_c = p2_6_p_c;
     }


     public Integer getP2_6_p_d() {
         return p2_6_p_d;
     }


     public void setP2_6_p_d(Integer p2_6_p_d) {
         this.p2_6_p_d = p2_6_p_d;
     }


     public String getP2_6_p_e() {
         return p2_6_p_e;
     }


     public void setP2_6_p_e(String p2_6_p_e) {
         this.p2_6_p_e = p2_6_p_e;
     }


     public String getP2_6_q_a() {
         return p2_6_q_a;
     }


     public void setP2_6_q_a(String p2_6_q_a) {
         this.p2_6_q_a = p2_6_q_a;
     }


     public String getP2_6_q_b() {
         return p2_6_q_b;
     }


     public void setP2_6_q_b(String p2_6_q_b) {
         this.p2_6_q_b = p2_6_q_b;
     }


     public String getP2_6_q_c() {
         return p2_6_q_c;
     }


     public void setP2_6_q_c(String p2_6_q_c) {
         this.p2_6_q_c = p2_6_q_c;
     }


     public Integer getP2_6_q_d() {
         return p2_6_q_d;
     }


     public void setP2_6_q_d(Integer p2_6_q_d) {
         this.p2_6_q_d = p2_6_q_d;
     }


     public String getP2_6_q_e() {
         return p2_6_q_e;
     }


     public void setP2_6_q_e(String p2_6_q_e) {
         this.p2_6_q_e = p2_6_q_e;
     }


     public String getP2_6_r_a() {
         return p2_6_r_a;
     }


     public void setP2_6_r_a(String p2_6_r_a) {
         this.p2_6_r_a = p2_6_r_a;
     }


     public String getP2_6_r_b() {
         return p2_6_r_b;
     }


     public void setP2_6_r_b(String p2_6_r_b) {
         this.p2_6_r_b = p2_6_r_b;
     }


     public String getP2_6_r_c() {
         return p2_6_r_c;
     }


     public void setP2_6_r_c(String p2_6_r_c) {
         this.p2_6_r_c = p2_6_r_c;
     }


     public Integer getP2_6_r_d() {
         return p2_6_r_d;
     }


     public void setP2_6_r_d(Integer p2_6_r_d) {
         this.p2_6_r_d = p2_6_r_d;
     }


     public String getP2_6_r_e() {
         return p2_6_r_e;
     }


     public void setP2_6_r_e(String p2_6_r_e) {
         this.p2_6_r_e = p2_6_r_e;
     }


     public String getP2_6_s_a() {
         return p2_6_s_a;
     }


     public void setP2_6_s_a(String p2_6_s_a) {
         this.p2_6_s_a = p2_6_s_a;
     }


     public String getP2_6_s_b() {
         return p2_6_s_b;
     }


     public void setP2_6_s_b(String p2_6_s_b) {
         this.p2_6_s_b = p2_6_s_b;
     }


     public String getP2_6_s_c() {
         return p2_6_s_c;
     }


     public void setP2_6_s_c(String p2_6_s_c) {
         this.p2_6_s_c = p2_6_s_c;
     }


     public Integer getP2_6_s_d() {
         return p2_6_s_d;
     }


     public void setP2_6_s_d(Integer p2_6_s_d) {
         this.p2_6_s_d = p2_6_s_d;
     }


     public String getP2_6_s_e() {
         return p2_6_s_e;
     }


     public void setP2_6_s_e(String p2_6_s_e) {
         this.p2_6_s_e = p2_6_s_e;
     }


     public String getP2_6_t_a() {
         return p2_6_t_a;
     }


     public void setP2_6_t_a(String p2_6_t_a) {
         this.p2_6_t_a = p2_6_t_a;
     }


     public String getP2_6_t_b() {
         return p2_6_t_b;
     }


     public void setP2_6_t_b(String p2_6_t_b) {
         this.p2_6_t_b = p2_6_t_b;
     }


     public String getP2_6_t_c() {
         return p2_6_t_c;
     }


     public void setP2_6_t_c(String p2_6_t_c) {
         this.p2_6_t_c = p2_6_t_c;
     }


     public Integer getP2_6_t_d() {
         return p2_6_t_d;
     }


     public void setP2_6_t_d(Integer p2_6_t_d) {
         this.p2_6_t_d = p2_6_t_d;
     }


     public String getP2_6_t_e() {
         return p2_6_t_e;
     }


     public void setP2_6_t_e(String p2_6_t_e) {
         this.p2_6_t_e = p2_6_t_e;
     }


     public String getP2_6_u_a() {
         return p2_6_u_a;
     }


     public void setP2_6_u_a(String p2_6_u_a) {
         this.p2_6_u_a = p2_6_u_a;
     }


     public String getP2_6_u_b() {
         return p2_6_u_b;
     }


     public void setP2_6_u_b(String p2_6_u_b) {
         this.p2_6_u_b = p2_6_u_b;
     }


     public String getP2_6_u_c() {
         return p2_6_u_c;
     }


     public void setP2_6_u_c(String p2_6_u_c) {
         this.p2_6_u_c = p2_6_u_c;
     }


     public Integer getP2_6_u_d() {
         return p2_6_u_d;
     }


     public void setP2_6_u_d(Integer p2_6_u_d) {
         this.p2_6_u_d = p2_6_u_d;
     }


     public String getP2_6_u_e() {
         return p2_6_u_e;
     }


     public void setP2_6_u_e(String p2_6_u_e) {
         this.p2_6_u_e = p2_6_u_e;
     }


     public String getP2_6_v_a() {
         return p2_6_v_a;
     }


     public void setP2_6_v_a(String p2_6_v_a) {
         this.p2_6_v_a = p2_6_v_a;
     }


     public String getP2_6_v_b() {
         return p2_6_v_b;
     }


     public void setP2_6_v_b(String p2_6_v_b) {
         this.p2_6_v_b = p2_6_v_b;
     }


     public String getP2_6_v_c() {
         return p2_6_v_c;
     }


     public void setP2_6_v_c(String p2_6_v_c) {
         this.p2_6_v_c = p2_6_v_c;
     }


     public Integer getP2_6_v_d() {
         return p2_6_v_d;
     }


     public void setP2_6_v_d(Integer p2_6_v_d) {
         this.p2_6_v_d = p2_6_v_d;
     }


     public String getP2_6_v_e() {
         return p2_6_v_e;
     }


     public void setP2_6_v_e(String p2_6_v_e) {
         this.p2_6_v_e = p2_6_v_e;
     }


     public String getP2_7_1a() {
         return p2_7_1a;
     }


     public void setP2_7_1a(String p2_7_1a) {
         this.p2_7_1a = p2_7_1a;
     }


     public String getP2_7_2a() {
         return p2_7_2a;
     }


     public void setP2_7_2a(String p2_7_2a) {
         this.p2_7_2a = p2_7_2a;
     }


     public String getP2_7_3a() {
         return p2_7_3a;
     }


     public void setP2_7_3a(String p2_7_3a) {
         this.p2_7_3a = p2_7_3a;
     }


     public String getP2_7_4a() {
         return p2_7_4a;
     }


     public void setP2_7_4a(String p2_7_4a) {
         this.p2_7_4a = p2_7_4a;
     }


     public String getP2_7_5a() {
         return p2_7_5a;
     }


     public void setP2_7_5a(String p2_7_5a) {
         this.p2_7_5a = p2_7_5a;
     }


     public String getP2_7_6a() {
         return p2_7_6a;
     }


     public void setP2_7_6a(String p2_7_6a) {
         this.p2_7_6a = p2_7_6a;
     }


     public String getP2_7_7a() {
         return p2_7_7a;
     }


     public void setP2_7_7a(String p2_7_7a) {
         this.p2_7_7a = p2_7_7a;
     }


     public String getP2_7_8a() {
         return p2_7_8a;
     }


     public void setP2_7_8a(String p2_7_8a) {
         this.p2_7_8a = p2_7_8a;
     }


     public String getP2_7_9a() {
         return p2_7_9a;
     }


     public void setP2_7_9a(String p2_7_9a) {
         this.p2_7_9a = p2_7_9a;
     }


     public String getP2_7_1b() {
         return p2_7_1b;
     }


     public void setP2_7_1b(String p2_7_1b) {
         this.p2_7_1b = p2_7_1b;
     }


     public String getP2_7_2b() {
         return p2_7_2b;
     }


     public void setP2_7_2b(String p2_7_2b) {
         this.p2_7_2b = p2_7_2b;
     }


     public String getP2_7_3b() {
         return p2_7_3b;
     }


     public void setP2_7_3b(String p2_7_3b) {
         this.p2_7_3b = p2_7_3b;
     }


     public String getP2_7_4b() {
         return p2_7_4b;
     }


     public void setP2_7_4b(String p2_7_4b) {
         this.p2_7_4b = p2_7_4b;
     }


     public String getP2_7_5b() {
         return p2_7_5b;
     }


     public void setP2_7_5b(String p2_7_5b) {
         this.p2_7_5b = p2_7_5b;
     }


     public String getP2_7_6b() {
         return p2_7_6b;
     }


     public void setP2_7_6b(String p2_7_6b) {
         this.p2_7_6b = p2_7_6b;
     }


     public String getP2_7_7b() {
         return p2_7_7b;
     }


     public void setP2_7_7b(String p2_7_7b) {
         this.p2_7_7b = p2_7_7b;
     }


     public String getP2_7_8b() {
         return p2_7_8b;
     }


     public void setP2_7_8b(String p2_7_8b) {
         this.p2_7_8b = p2_7_8b;
     }


     public String getP2_7_9b() {
         return p2_7_9b;
     }


     public void setP2_7_9b(String p2_7_9b) {
         this.p2_7_9b = p2_7_9b;
     }


     public String getP2_7_1c() {
         return p2_7_1c;
     }


     public void setP2_7_1c(String p2_7_1c) {
         this.p2_7_1c = p2_7_1c;
     }


     public String getP2_7_2c() {
         return p2_7_2c;
     }


     public void setP2_7_2c(String p2_7_2c) {
         this.p2_7_2c = p2_7_2c;
     }


     public String getP2_7_3c() {
         return p2_7_3c;
     }


     public void setP2_7_3c(String p2_7_3c) {
         this.p2_7_3c = p2_7_3c;
     }


     public String getP2_7_4c() {
         return p2_7_4c;
     }


     public void setP2_7_4c(String p2_7_4c) {
         this.p2_7_4c = p2_7_4c;
     }


     public String getP2_7_5c() {
         return p2_7_5c;
     }


     public void setP2_7_5c(String p2_7_5c) {
         this.p2_7_5c = p2_7_5c;
     }


     public String getP2_7_6c() {
         return p2_7_6c;
     }


     public void setP2_7_6c(String p2_7_6c) {
         this.p2_7_6c = p2_7_6c;
     }


     public String getP2_7_7c() {
         return p2_7_7c;
     }


     public void setP2_7_7c(String p2_7_7c) {
         this.p2_7_7c = p2_7_7c;
     }


     public String getP2_7_8c() {
         return p2_7_8c;
     }


     public void setP2_7_8c(String p2_7_8c) {
         this.p2_7_8c = p2_7_8c;
     }


     public String getP2_7_9c() {
         return p2_7_9c;
     }


     public void setP2_7_9c(String p2_7_9c) {
         this.p2_7_9c = p2_7_9c;
     }


     public String getP2_7_1d() {
         return p2_7_1d;
     }


     public void setP2_7_1d(String p2_7_1d) {
         this.p2_7_1d = p2_7_1d;
     }


     public String getP2_7_2d() {
         return p2_7_2d;
     }


     public void setP2_7_2d(String p2_7_2d) {
         this.p2_7_2d = p2_7_2d;
     }


     public String getP2_7_3d() {
         return p2_7_3d;
     }


     public void setP2_7_3d(String p2_7_3d) {
         this.p2_7_3d = p2_7_3d;
     }


     public String getP2_7_4d() {
         return p2_7_4d;
     }


     public void setP2_7_4d(String p2_7_4d) {
         this.p2_7_4d = p2_7_4d;
     }


     public String getP2_7_5d() {
         return p2_7_5d;
     }


     public void setP2_7_5d(String p2_7_5d) {
         this.p2_7_5d = p2_7_5d;
     }


     public String getP2_7_6d() {
         return p2_7_6d;
     }


     public void setP2_7_6d(String p2_7_6d) {
         this.p2_7_6d = p2_7_6d;
     }


     public String getP2_7_7d() {
         return p2_7_7d;
     }


     public void setP2_7_7d(String p2_7_7d) {
         this.p2_7_7d = p2_7_7d;
     }


     public String getP2_7_8d() {
         return p2_7_8d;
     }


     public void setP2_7_8d(String p2_7_8d) {
         this.p2_7_8d = p2_7_8d;
     }


     public String getP2_7_9d() {
         return p2_7_9d;
     }


     public void setP2_7_9d(String p2_7_9d) {
         this.p2_7_9d = p2_7_9d;
     }


     public String getP2_7_1e() {
         return p2_7_1e;
     }


     public void setP2_7_1e(String p2_7_1e) {
         this.p2_7_1e = p2_7_1e;
     }


     public String getP2_7_2e() {
         return p2_7_2e;
     }


     public void setP2_7_2e(String p2_7_2e) {
         this.p2_7_2e = p2_7_2e;
     }


     public String getP2_7_3e() {
         return p2_7_3e;
     }


     public void setP2_7_3e(String p2_7_3e) {
         this.p2_7_3e = p2_7_3e;
     }


     public String getP2_7_4e() {
         return p2_7_4e;
     }


     public void setP2_7_4e(String p2_7_4e) {
         this.p2_7_4e = p2_7_4e;
     }


     public String getP2_7_5e() {
         return p2_7_5e;
     }


     public void setP2_7_5e(String p2_7_5e) {
         this.p2_7_5e = p2_7_5e;
     }


     public String getP2_7_6e() {
         return p2_7_6e;
     }


     public void setP2_7_6e(String p2_7_6e) {
         this.p2_7_6e = p2_7_6e;
     }


     public String getP2_7_7e() {
         return p2_7_7e;
     }


     public void setP2_7_7e(String p2_7_7e) {
         this.p2_7_7e = p2_7_7e;
     }


     public String getP2_7_8e() {
         return p2_7_8e;
     }


     public void setP2_7_8e(String p2_7_8e) {
         this.p2_7_8e = p2_7_8e;
     }


     public String getP2_7_9e() {
         return p2_7_9e;
     }


     public void setP2_7_9e(String p2_7_9e) {
         this.p2_7_9e = p2_7_9e;
     }


     public String getP2_7_1f() {
         return p2_7_1f;
     }


     public void setP2_7_1f(String p2_7_1f) {
         this.p2_7_1f = p2_7_1f;
     }


     public String getP2_7_2f() {
         return p2_7_2f;
     }


     public void setP2_7_2f(String p2_7_2f) {
         this.p2_7_2f = p2_7_2f;
     }


     public String getP2_7_3f() {
         return p2_7_3f;
     }


     public void setP2_7_3f(String p2_7_3f) {
         this.p2_7_3f = p2_7_3f;
     }


     public String getP2_7_4f() {
         return p2_7_4f;
     }


     public void setP2_7_4f(String p2_7_4f) {
         this.p2_7_4f = p2_7_4f;
     }


     public String getP2_7_5f() {
         return p2_7_5f;
     }


     public void setP2_7_5f(String p2_7_5f) {
         this.p2_7_5f = p2_7_5f;
     }


     public String getP2_7_6f() {
         return p2_7_6f;
     }


     public void setP2_7_6f(String p2_7_6f) {
         this.p2_7_6f = p2_7_6f;
     }


     public String getP2_7_7f() {
         return p2_7_7f;
     }


     public void setP2_7_7f(String p2_7_7f) {
         this.p2_7_7f = p2_7_7f;
     }


     public String getP2_7_8f() {
         return p2_7_8f;
     }


     public void setP2_7_8f(String p2_7_8f) {
         this.p2_7_8f = p2_7_8f;
     }


     public String getP2_7_9f() {
         return p2_7_9f;
     }


     public void setP2_7_9f(String p2_7_9f) {
         this.p2_7_9f = p2_7_9f;
     }


     public String getP2_8_a1() {
         return p2_8_a1;
     }


     public void setP2_8_a1(String p2_8_a1) {
         this.p2_8_a1 = p2_8_a1;
     }


     public String getP2_8_a2() {
         return p2_8_a2;
     }


     public void setP2_8_a2(String p2_8_a2) {
         this.p2_8_a2 = p2_8_a2;
     }


     public String getP2_8_a3() {
         return p2_8_a3;
     }


     public void setP2_8_a3(String p2_8_a3) {
         this.p2_8_a3 = p2_8_a3;
     }


     public String getP2_8_a4() {
         return p2_8_a4;
     }


     public void setP2_8_a4(String p2_8_a4) {
         this.p2_8_a4 = p2_8_a4;
     }


     public String getP2_8_a5() {
         return p2_8_a5;
     }


     public void setP2_8_a5(String p2_8_a5) {
         this.p2_8_a5 = p2_8_a5;
     }


     public String getP2_8_b1() {
         return p2_8_b1;
     }


     public void setP2_8_b1(String p2_8_b1) {
         this.p2_8_b1 = p2_8_b1;
     }


     public String getP2_8_b2() {
         return p2_8_b2;
     }


     public void setP2_8_b2(String p2_8_b2) {
         this.p2_8_b2 = p2_8_b2;
     }


     public String getP2_8_b3() {
         return p2_8_b3;
     }


     public void setP2_8_b3(String p2_8_b3) {
         this.p2_8_b3 = p2_8_b3;
     }


     public String getP2_8_b4() {
         return p2_8_b4;
     }


     public void setP2_8_b4(String p2_8_b4) {
         this.p2_8_b4 = p2_8_b4;
     }


     public String getP2_8_b5() {
         return p2_8_b5;
     }


     public void setP2_8_b5(String p2_8_b5) {
         this.p2_8_b5 = p2_8_b5;
     }


     public String getP2_8_c1() {
         return p2_8_c1;
     }


     public void setP2_8_c1(String p2_8_c1) {
         this.p2_8_c1 = p2_8_c1;
     }


     public String getP2_8_c2() {
         return p2_8_c2;
     }


     public void setP2_8_c2(String p2_8_c2) {
         this.p2_8_c2 = p2_8_c2;
     }


     public String getP2_8_c3() {
         return p2_8_c3;
     }


     public void setP2_8_c3(String p2_8_c3) {
         this.p2_8_c3 = p2_8_c3;
     }


     public String getP2_8_c4() {
         return p2_8_c4;
     }


     public void setP2_8_c4(String p2_8_c4) {
         this.p2_8_c4 = p2_8_c4;
     }


     public String getP2_8_c5() {
         return p2_8_c5;
     }


     public void setP2_8_c5(String p2_8_c5) {
         this.p2_8_c5 = p2_8_c5;
     }


     public String getP2_8_d1() {
         return p2_8_d1;
     }


     public void setP2_8_d1(String p2_8_d1) {
         this.p2_8_d1 = p2_8_d1;
     }


     public String getP2_8_d2() {
         return p2_8_d2;
     }


     public void setP2_8_d2(String p2_8_d2) {
         this.p2_8_d2 = p2_8_d2;
     }


     public String getP2_8_d3() {
         return p2_8_d3;
     }


     public void setP2_8_d3(String p2_8_d3) {
         this.p2_8_d3 = p2_8_d3;
     }


     public String getP2_8_d4() {
         return p2_8_d4;
     }


     public void setP2_8_d4(String p2_8_d4) {
         this.p2_8_d4 = p2_8_d4;
     }


     public String getP2_8_d5() {
         return p2_8_d5;
     }


     public void setP2_8_d5(String p2_8_d5) {
         this.p2_8_d5 = p2_8_d5;
     }


     public String getP2_8_e1() {
         return p2_8_e1;
     }


     public void setP2_8_e1(String p2_8_e1) {
         this.p2_8_e1 = p2_8_e1;
     }


     public String getP2_8_e2() {
         return p2_8_e2;
     }


     public void setP2_8_e2(String p2_8_e2) {
         this.p2_8_e2 = p2_8_e2;
     }


     public String getP2_8_e3() {
         return p2_8_e3;
     }


     public void setP2_8_e3(String p2_8_e3) {
         this.p2_8_e3 = p2_8_e3;
     }


     public String getP2_8_e4() {
         return p2_8_e4;
     }


     public void setP2_8_e4(String p2_8_e4) {
         this.p2_8_e4 = p2_8_e4;
     }


     public String getP2_8_e5() {
         return p2_8_e5;
     }


     public void setP2_8_e5(String p2_8_e5) {
         this.p2_8_e5 = p2_8_e5;
     }


     public String getP2_7_1() {
         return p2_7_1;
     }


     public void setP2_7_1(String p2_7_1) {
         this.p2_7_1 = p2_7_1;
     }


     public String getP2_7_2() {
         return p2_7_2;
     }


     public void setP2_7_2(String p2_7_2) {
         this.p2_7_2 = p2_7_2;
     }


     public String getP2_9_observaciones() {
         return p2_9_observaciones;
     }


     public void setP2_9_observaciones(String p2_9_observaciones) {
         this.p2_9_observaciones = p2_9_observaciones;
     }


     public String getP2_10_1() {
         return p2_10_1;
     }


     public void setP2_10_1(String p2_10_1) {
         this.p2_10_1 = p2_10_1;
     }


     public String getP2_10_2() {
         return p2_10_2;
     }


     public void setP2_10_2(String p2_10_2) {
         this.p2_10_2 = p2_10_2;
     }


     public String getP2_10_3() {
         return p2_10_3;
     }


     public void setP2_10_3(String p2_10_3) {
         this.p2_10_3 = p2_10_3;
     }


     public String getP2_11_1() {
         return p2_11_1;
     }


     public void setP2_11_1(String p2_11_1) {
         this.p2_11_1 = p2_11_1;
     }


     public String getP2_11_2() {
         return p2_11_2;
     }


     public void setP2_11_2(String p2_11_2) {
         this.p2_11_2 = p2_11_2;
     }


     public String getP2_11_3() {
         return p2_11_3;
     }


     public void setP2_11_3(String p2_11_3) {
         this.p2_11_3 = p2_11_3;
     }


     public String getP2_12_fuente() {
         return p2_12_fuente;
     }


     public void setP2_12_fuente(String p2_12_fuente) {
         this.p2_12_fuente = p2_12_fuente;
     }


     public String getP2_12_a_obser() {
         return p2_12_a_obser;
     }


     public void setP2_12_a_obser(String p2_12_a_obser) {
         this.p2_12_a_obser = p2_12_a_obser;
     }


     public String getP2_12_b_obser() {
         return p2_12_b_obser;
     }


     public void setP2_12_b_obser(String p2_12_b_obser) {
         this.p2_12_b_obser = p2_12_b_obser;
     }


     public String getP2_12_c_obser() {
         return p2_12_c_obser;
     }


     public void setP2_12_c_obser(String p2_12_c_obser) {
         this.p2_12_c_obser = p2_12_c_obser;
     }


     public String getP2_12_otro() {
         return p2_12_otro;
     }


     public void setP2_12_otro(String p2_12_otro) {
         this.p2_12_otro = p2_12_otro;
     }


     public String getP2_12_otro_obser() {
         return p2_12_otro_obser;
     }


     public void setP2_12_otro_obser(String p2_12_otro_obser) {
         this.p2_12_otro_obser = p2_12_otro_obser;
     }


     public String getP2_13_1_a() {
         return p2_13_1_a;
     }


     public void setP2_13_1_a(String p2_13_1_a) {
         this.p2_13_1_a = p2_13_1_a;
     }


     public String getP2_13a_2() {
         return p2_13a_2;
     }


     public void setP2_13a_2(String p2_13a_2) {
         this.p2_13a_2 = p2_13a_2;
     }


     public String getP2_13a_3() {
         return p2_13a_3;
     }


     public void setP2_13a_3(String p2_13a_3) {
         this.p2_13a_3 = p2_13a_3;
     }


     public String getP2_13a_4() {
         return p2_13a_4;
     }


     public void setP2_13a_4(String p2_13a_4) {
         this.p2_13a_4 = p2_13a_4;
     }


     public String getP2_13a_5() {
         return p2_13a_5;
     }


     public void setP2_13a_5(String p2_13a_5) {
         this.p2_13a_5 = p2_13a_5;
     }


     public String getP2_13_1_b() {
         return p2_13_1_b;
     }


     public void setP2_13_1_b(String p2_13_1_b) {
         this.p2_13_1_b = p2_13_1_b;
     }


     public String getP2_13b_2() {
         return p2_13b_2;
     }


     public void setP2_13b_2(String p2_13b_2) {
         this.p2_13b_2 = p2_13b_2;
     }


     public String getP2_13b_3() {
         return p2_13b_3;
     }


     public void setP2_13b_3(String p2_13b_3) {
         this.p2_13b_3 = p2_13b_3;
     }


     public String getP2_13b_4() {
         return p2_13b_4;
     }


     public void setP2_13b_4(String p2_13b_4) {
         this.p2_13b_4 = p2_13b_4;
     }


     public String getP2_13b_5() {
         return p2_13b_5;
     }


     public void setP2_13b_5(String p2_13b_5) {
         this.p2_13b_5 = p2_13b_5;
     }


     public String getP2_13_1_c() {
         return p2_13_1_c;
     }


     public void setP2_13_1_c(String p2_13_1_c) {
         this.p2_13_1_c = p2_13_1_c;
     }


     public String getP2_13c_2() {
         return p2_13c_2;
     }


     public void setP2_13c_2(String p2_13c_2) {
         this.p2_13c_2 = p2_13c_2;
     }


     public String getP2_13c_3() {
         return p2_13c_3;
     }


     public void setP2_13c_3(String p2_13c_3) {
         this.p2_13c_3 = p2_13c_3;
     }


     public String getP2_13c_4() {
         return p2_13c_4;
     }


     public void setP2_13c_4(String p2_13c_4) {
         this.p2_13c_4 = p2_13c_4;
     }


     public String getP2_13c_5() {
         return p2_13c_5;
     }


     public void setP2_13c_5(String p2_13c_5) {
         this.p2_13c_5 = p2_13c_5;
     }


     public String getP2_14_1() {
         return p2_14_1;
     }


     public void setP2_14_1(String p2_14_1) {
         this.p2_14_1 = p2_14_1;
     }


     public String getP2_14_2() {
         return p2_14_2;
     }


     public void setP2_14_2(String p2_14_2) {
         this.p2_14_2 = p2_14_2;
     }


     public String getP2_14_3_a() {
         return p2_14_3_a;
     }


     public void setP2_14_3_a(String p2_14_3_a) {
         this.p2_14_3_a = p2_14_3_a;
     }


     public String getP2_14_3_b() {
         return p2_14_3_b;
     }


     public void setP2_14_3_b(String p2_14_3_b) {
         this.p2_14_3_b = p2_14_3_b;
     }


     public String getP2_14_3_c() {
         return p2_14_3_c;
     }


     public void setP2_14_3_c(String p2_14_3_c) {
         this.p2_14_3_c = p2_14_3_c;
     }


     public String getP2_14_3_d() {
         return p2_14_3_d;
     }


     public void setP2_14_3_d(String p2_14_3_d) {
         this.p2_14_3_d = p2_14_3_d;
     }


     public String getP2_14_3_d_detalle() {
         return p2_14_3_d_detalle;
     }


     public void setP2_14_3_d_detalle(String p2_14_3_d_detalle) {
         this.p2_14_3_d_detalle = p2_14_3_d_detalle;
     }


     public String getP2_14_4() {
         return p2_14_4;
     }


     public void setP2_14_4(String p2_14_4) {
         this.p2_14_4 = p2_14_4;
     }


     public String getP2_14_5() {
         return p2_14_5;
     }


     public void setP2_14_5(String p2_14_5) {
         this.p2_14_5 = p2_14_5;
     }


     public String getP2_14_6() {
         return p2_14_6;
     }


     public void setP2_14_6(String p2_14_6) {
         this.p2_14_6 = p2_14_6;
     }


     public String getP2_14_7() {
         return p2_14_7;
     }


     public void setP2_14_7(String p2_14_7) {
         this.p2_14_7 = p2_14_7;
     }


     public String getValida_s2() {
         return valida_s2;
     }


     public void setValida_s2(String valida_s2) {
         this.valida_s2 = valida_s2;
     }





}
