package com.dp.ficha.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.dp.ficha.dto.ReporteSeccion2DTO;
import com.dp.ficha.entity.Ficha2Entity;

@Repository
public interface Ficha2Repository extends JpaRepository<Ficha2Entity, Long> {
    Ficha2Entity findByIdFicha(Long idFicha);  



    @Query("SELECT new com.dp.ficha.dto.ReporteSeccion2DTO(" +
           "f.codUnico, f.nomEntidad, " + // Campos de FichaEntity
           // --- Campos de Ficha2Entity ---
           "s2.estado_s2, s2.valida_s2, " +
           // P2.6
           "s2.p2_6_a_a, s2.p2_6_a_b, s2.p2_6_a_c, s2.p2_6_a_d, s2.p2_6_a_e, " +
           "s2.p2_6_b_a, s2.p2_6_b_b, s2.p2_6_b_c, s2.p2_6_b_d, s2.p2_6_b_e, " +
           "s2.p2_6_c_a, s2.p2_6_c_b, s2.p2_6_c_c, s2.p2_6_c_d, s2.p2_6_c_e, " +
           "s2.p2_6_d_a, s2.p2_6_d_b, s2.p2_6_d_c, s2.p2_6_d_d, s2.p2_6_d_e, " +
           "s2.p2_6_e_a, s2.p2_6_e_b, s2.p2_6_e_c, s2.p2_6_e_d, s2.p2_6_e_e, " +
           "s2.p2_6_f_a, s2.p2_6_f_b, s2.p2_6_f_c, s2.p2_6_f_d, s2.p2_6_f_e, " +
           "s2.p2_6_g_a, s2.p2_6_g_b, s2.p2_6_g_c, s2.p2_6_g_d, s2.p2_6_g_e, " +
           "s2.p2_6_h_a, s2.p2_6_h_b, s2.p2_6_h_c, s2.p2_6_h_d, s2.p2_6_h_e, " +
           "s2.p2_6_i_a, s2.p2_6_i_b, s2.p2_6_i_c, s2.p2_6_i_d, s2.p2_6_i_e, " +
           "s2.p2_6_j_a, s2.p2_6_j_b, s2.p2_6_j_c, s2.p2_6_j_d, s2.p2_6_j_e, " +
           "s2.p2_6_k_a, s2.p2_6_k_b, s2.p2_6_k_c, s2.p2_6_k_d, s2.p2_6_k_e, " +
           "s2.p2_6_l_a, s2.p2_6_l_b, s2.p2_6_l_c, s2.p2_6_l_d, s2.p2_6_l_e, " +
           "s2.p2_6_m_a, s2.p2_6_m_b, s2.p2_6_m_c, s2.p2_6_m_d, s2.p2_6_m_e, " +
           "s2.p2_6_n_a, s2.p2_6_n_b, s2.p2_6_n_c, s2.p2_6_n_d, s2.p2_6_n_e, " +
           "s2.p2_6_o_a, s2.p2_6_o_b, s2.p2_6_o_c, s2.p2_6_o_d, s2.p2_6_o_e, " +
           "s2.p2_6_p_a, s2.p2_6_p_b, s2.p2_6_p_c, s2.p2_6_p_d, s2.p2_6_p_e, " +
           "s2.p2_6_q_a, s2.p2_6_q_b, s2.p2_6_q_c, s2.p2_6_q_d, s2.p2_6_q_e, " +
           "s2.p2_6_r_a, s2.p2_6_r_b, s2.p2_6_r_c, s2.p2_6_r_d, s2.p2_6_r_e, " +
           "s2.p2_6_s_a, s2.p2_6_s_b, s2.p2_6_s_c, s2.p2_6_s_d, s2.p2_6_s_e, " +
           "s2.p2_6_t_a, s2.p2_6_t_b, s2.p2_6_t_c, s2.p2_6_t_d, s2.p2_6_t_e, " +
           "s2.p2_6_u_a, s2.p2_6_u_b, s2.p2_6_u_c, s2.p2_6_u_d, s2.p2_6_u_e, " +
           "s2.p2_6_v_a, s2.p2_6_v_b, s2.p2_6_v_c, s2.p2_6_v_d, s2.p2_6_v_e, " +
           // P2.7
           "s2.p2_7_1a, s2.p2_7_2a, s2.p2_7_3a, s2.p2_7_4a, s2.p2_7_5a, s2.p2_7_6a, s2.p2_7_7a, s2.p2_7_8a, s2.p2_7_9a, " +
           "s2.p2_7_1b, s2.p2_7_2b, s2.p2_7_3b, s2.p2_7_4b, s2.p2_7_5b, s2.p2_7_6b, s2.p2_7_7b, s2.p2_7_8b, s2.p2_7_9b, " +
           "s2.p2_7_1c, s2.p2_7_2c, s2.p2_7_3c, s2.p2_7_4c, s2.p2_7_5c, s2.p2_7_6c, s2.p2_7_7c, s2.p2_7_8c, s2.p2_7_9c, " +
           "s2.p2_7_1d, s2.p2_7_2d, s2.p2_7_3d, s2.p2_7_4d, s2.p2_7_5d, s2.p2_7_6d, s2.p2_7_7d, s2.p2_7_8d, s2.p2_7_9d, " +
           "s2.p2_7_1e, s2.p2_7_2e, s2.p2_7_3e, s2.p2_7_4e, s2.p2_7_5e, s2.p2_7_6e, s2.p2_7_7e, s2.p2_7_8e, s2.p2_7_9e, " +
           "s2.p2_7_1f, s2.p2_7_2f, s2.p2_7_3f, s2.p2_7_4f, s2.p2_7_5f, s2.p2_7_6f, s2.p2_7_7f, s2.p2_7_8f, s2.p2_7_9f, " +
           "s2.p2_7_1, s2.p2_7_2, " +
           // P2.8
           "s2.p2_8_a1, s2.p2_8_a2, s2.p2_8_a3, s2.p2_8_a4, s2.p2_8_a5, " +
           "s2.p2_8_b1, s2.p2_8_b2, s2.p2_8_b3, s2.p2_8_b4, s2.p2_8_b5, " +
           "s2.p2_8_c1, s2.p2_8_c2, s2.p2_8_c3, s2.p2_8_c4, s2.p2_8_c5, " +
           "s2.p2_8_d1, s2.p2_8_d2, s2.p2_8_d3, s2.p2_8_d4, s2.p2_8_d5, " +
           "s2.p2_8_e1, s2.p2_8_e2, s2.p2_8_e3, s2.p2_8_e4, s2.p2_8_e5, " +
           // P2.9 a P2.14
           "s2.p2_9_observaciones, " +
           "s2.p2_10_1, s2.p2_10_2, s2.p2_10_3, " +
           "s2.p2_11_1, s2.p2_11_2, s2.p2_11_3, " +
           "s2.p2_12_fuente, s2.p2_12_a_obser, s2.p2_12_b_obser,  s2.p2_12_c_obser, " +
           "s2.p2_12_otro, s2.p2_12_otro_obser, " +
           "s2.p2_13_1_a, s2.p2_13a_2, s2.p2_13a_3, s2.p2_13a_4, s2.p2_13a_5, " +
           "s2.p2_13_1_b, s2.p2_13b_2, s2.p2_13b_3, s2.p2_13b_4, s2.p2_13b_5, " +
           "s2.p2_13_1_c, s2.p2_13c_2, s2.p2_13c_3, s2.p2_13c_4, s2.p2_13c_5, " +
           "s2.p2_14_1, s2.p2_14_2, s2.p2_14_3_a, s2.p2_14_3_b, s2.p2_14_3_c, s2.p2_14_3_d, s2.p2_14_3_d_detalle, " +
           "s2.p2_14_4, s2.p2_14_5, s2.p2_14_6, s2.p2_14_7) " +
           "FROM FichaEntity f JOIN Ficha2Entity s2 ON f.idFicha = s2.idFicha")
    List<ReporteSeccion2DTO> findReporteSeccion2Consolidado();

}
