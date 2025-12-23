import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';

import * as XLSX from 'xlsx';
import { environment } from '../../environments/environment'; 

export interface ReporteGeneralData {
  codUnico: string;
  nomEntidad: string;
  departamento: string;
  provincia: string;
  distrito: string;
  fchSupervision: Date;
  fchSupervisionFin: Date;
  nomComisionado: string;
  dniComisionado: string;
  celComisionado: string;
  correoInstitucional: string;
  telInstitucional: string;
  estado: string;
  nomFuncionario: string;
  dniFuncionario: number;
  cargoFuncionario: string;
  profesionFuncionario: string;
  especialidadFuncionario: string;
  correoFuncionario: string;
  celFuncionario: number;
  fechaInicioCargo: Date;
  direccion: string;
  estudiosFuncionario: string;
  estudiosFuncionarioOtros: string;
}

export interface ReporteSeccion1Data {
  codUnico: string;
  nomEntidad: string;

  // --- Desglose por Edad (P1.1, campos 14-27) ---
  p1_1_14_a: number;
  p1_1_14_b: number;
  p1_1_total_14: number;
  p1_1_15_a: number;
  p1_1_15_b: number;
  p1_1_total_15: number;
  p1_1_16_a: number;
  p1_1_16_b: number;
  p1_1_total_16: number;
  p1_1_17_a: number;
  p1_1_17_b: number;
  p1_1_total_17: number;
  p1_1_18_a: number;
  p1_1_18_b: number;
  p1_1_total_18: number;
  p1_1_19_a: number;
  p1_1_19_b: number;
  p1_1_total_19: number;
  p1_1_20_a: number;
  p1_1_20_b: number;
  p1_1_total_20: number;
  p1_1_21_a: number;
  p1_1_21_b: number;
  p1_1_total_21: number;
  p1_1_22_a: number;
  p1_1_22_b: number;
  p1_1_total_22: number;
  p1_1_23_a: number;
  p1_1_23_b: number;
  p1_1_total_23: number;
  p1_1_24_a: number;
  p1_1_24_b: number;
  p1_1_total_24: number;
  p1_1_25_a: number;
  p1_1_25_b: number;
  p1_1_total_25: number;
  p1_1_26_a: number;
  p1_1_26_b: number;
  p1_1_total_26: number;
  p1_1_27_a: number;
  p1_1_27_b: number;
  p1_1_total_27: number;

  // --- Totales y Comentarios (P1.1) ---
  p1_1_total_a: number;
  p1_1_total_b: number;
  p1_1_total_total: number;
  p1_1_capacidad: number;
  p1_1_comentario: string;

  // --- Totales y Comentarios (P1.2) ---
  p1_2_1_total: number;
  p1_2_2_total: number;
  p1_2_3_total: number;
  p1_2_4_total: number;
  p1_2_5_total: number;
  p1_2_comentarios: string;

  // --- Sección Aspectos ---
  aspectos_a: string;
  a_p1_3: string;
  a_p1_4: string;
  a_p1_5: string;
   a_p1_5_detalle: string;

  aspectos_b: string;
  b_p1_3: string;
  b_p1_4: string;
  b_p1_5: string;
    b_p1_5_detalle: string; 

  aspectos_c: string;
  c_p1_3: string;
  c_p1_4: string;
  c_p1_5: string;
  c_p1_5_detalle: string;

  aspectos_d: string;
  d_p1_3: string;
  d_p1_4: string;
  d_p1_5: string;
  d_p1_5_detalle: string;
  
  aspectos_e: string;
  e_p1_3: string;
  e_p1_4: string;
  e_p1_5: string;
  e_p1_5_detalle: string;
  
  aspectos_comentarios: string;
}




export interface ReporteSeccion2Data {
  // --- Campos de Ficha Principal ---
  codUnico: string;
  nomEntidad: string;

  // --- Campos Generales de la Sección 2 ---
  estado_s2: string;
  valida_s2: string;

  // --- Pregunta 2.6 (A-V) ---
  p2_6_a_a: string; p2_6_a_b: string; p2_6_a_c: string; p2_6_a_d: number; p2_6_a_e: string;
  p2_6_b_a: string; p2_6_b_b: string; p2_6_b_c: string; p2_6_b_d: number; p2_6_b_e: string;
  p2_6_c_a: string; p2_6_c_b: string; p2_6_c_c: string; p2_6_c_d: number; p2_6_c_e: string;
  p2_6_d_a: string; p2_6_d_b: string; p2_6_d_c: string; p2_6_d_d: number; p2_6_d_e: string;
  p2_6_e_a: string; p2_6_e_b: string; p2_6_e_c: string; p2_6_e_d: number; p2_6_e_e: string;
  p2_6_f_a: string; p2_6_f_b: string; p2_6_f_c: string; p2_6_f_d: number; p2_6_f_e: string;
  p2_6_g_a: string; p2_6_g_b: string; p2_6_g_c: string; p2_6_g_d: number; p2_6_g_e: string;
  p2_6_h_a: string; p2_6_h_b: string; p2_6_h_c: string; p2_6_h_d: number; p2_6_h_e: string;
  p2_6_i_a: string; p2_6_i_b: string; p2_6_i_c: string; p2_6_i_d: number; p2_6_i_e: string;
  p2_6_j_a: string; p2_6_j_b: string; p2_6_j_c: string; p2_6_j_d: number; p2_6_j_e: string;
  p2_6_k_a: string; p2_6_k_b: string; p2_6_k_c: string; p2_6_k_d: number; p2_6_k_e: string;
  p2_6_l_a: string; p2_6_l_b: string; p2_6_l_c: string; p2_6_l_d: number; p2_6_l_e: string;
  p2_6_m_a: string; p2_6_m_b: string; p2_6_m_c: string; p2_6_m_d: number; p2_6_m_e: string;
  p2_6_n_a: string; p2_6_n_b: string; p2_6_n_c: string; p2_6_n_d: number; p2_6_n_e: string;
  p2_6_o_a: string; p2_6_o_b: string; p2_6_o_c: string; p2_6_o_d: number; p2_6_o_e: string;
  p2_6_p_a: string; p2_6_p_b: string; p2_6_p_c: string; p2_6_p_d: number; p2_6_p_e: string;
  p2_6_q_a: string; p2_6_q_b: string; p2_6_q_c: string; p2_6_q_d: number; p2_6_q_e: string;
  p2_6_r_a: string; p2_6_r_b: string; p2_6_r_c: string; p2_6_r_d: number; p2_6_r_e: string;
  p2_6_s_a: string; p2_6_s_b: string; p2_6_s_c: string; p2_6_s_d: number; p2_6_s_e: string;
  p2_6_t_a: string; p2_6_t_b: string; p2_6_t_c: string; p2_6_t_d: number; p2_6_t_e: string;
  p2_6_u_a: string; p2_6_u_b: string; p2_6_u_c: string; p2_6_u_d: number; p2_6_u_e: string;
  p2_6_v_a: string; p2_6_v_b: string; p2_6_v_c: string; p2_6_v_d: number; p2_6_v_e: string;

  // --- Pregunta 2.7 ---
  p2_7_1a: string; p2_7_2a: string; p2_7_3a: string; p2_7_4a: string; p2_7_5a: string; p2_7_6a: string; p2_7_7a: string; p2_7_8a: string; p2_7_9a: string;
  p2_7_1b: string; p2_7_2b: string; p2_7_3b: string; p2_7_4b: string; p2_7_5b: string; p2_7_6b: string; p2_7_7b: string; p2_7_8b: string; p2_7_9b: string;
  p2_7_1c: string; p2_7_2c: string; p2_7_3c: string; p2_7_4c: string; p2_7_5c: string; p2_7_6c: string; p2_7_7c: string; p2_7_8c: string; p2_7_9c: string;
  p2_7_1d: string; p2_7_2d: string; p2_7_3d: string; p2_7_4d: string; p2_7_5d: string; p2_7_6d: string; p2_7_7d: string; p2_7_8d: string; p2_7_9d: string;
  p2_7_1e: string; p2_7_2e: string; p2_7_3e: string; p2_7_4e: string; p2_7_5e: string; p2_7_6e: string; p2_7_7e: string; p2_7_8e: string; p2_7_9e: string;
  p2_7_1f: string; p2_7_2f: string; p2_7_3f: string; p2_7_4f: string; p2_7_5f: string; p2_7_6f: string; p2_7_7f: string; p2_7_8f: string; p2_7_9f: string;
  p2_7_1: string; p2_7_2: string;

  // --- Pregunta 2.8 ---
  p2_8_a1: string; p2_8_a2: string; p2_8_a3: string; p2_8_a4: string; p2_8_a5: string;
  p2_8_b1: string; p2_8_b2: string; p2_8_b3: string; p2_8_b4: string; p2_8_b5: string;
  p2_8_c1: string; p2_8_c2: string; p2_8_c3: string; p2_8_c4: string; p2_8_c5: string;
  p2_8_d1: string; p2_8_d2: string; p2_8_d3: string; p2_8_d4: string; p2_8_d5: string;
  p2_8_e1: string; p2_8_e2: string; p2_8_e3: string; p2_8_e4: string; p2_8_e5: string;

  // --- Preguntas 2.9 a 2.14 ---
  p2_9_observaciones: string;
  p2_10_1: string; p2_10_2: string; p2_10_3: string;
  p2_11_1: string; p2_11_2: string; p2_11_3: string;
  p2_12_fuente: string; p2_12_a_obser: string;
  p2_12_b_obser: string;
   p2_12_c_obser: string;
  p2_12_otro: string; p2_12_otro_obser: string;
  p2_13_1_a: string; p2_13a_2: string; p2_13a_3: string; p2_13a_4: string; p2_13a_5: string;
  p2_13_1_b: string; p2_13b_2: string; p2_13b_3: string; p2_13b_4: string; p2_13b_5: string;
  p2_13_1_c: string; p2_13c_2: string; p2_13c_3: string; p2_13c_4: string; p2_13c_5: string;
  p2_14_1: string; p2_14_2: string;
  p2_14_3_a: string; p2_14_3_b: string; p2_14_3_c: string; p2_14_3_d: string; p2_14_3_d_detalle: string;
  p2_14_4: string; p2_14_5: string; p2_14_6: string; p2_14_7: string;
}

@Injectable({ providedIn: 'root' })
export class ReporteService {
  private apiUrl = environment.api_url + '/api/reportes';

    edificaciones: any[] = [];
    terrenos: any[] = []; 
    empresasAgua: any[] = []; 
  constructor(private http: HttpClient) {}

  async generarYDescargarExcel(tipoReporte: string): Promise<void> {
    const datos = await lastValueFrom(this.http.get<any[]>(`${this.apiUrl}/${tipoReporte}`));
    switch (tipoReporte) {
      case 'reporteGeneral':
        this.construirExcelReporteGeneral(datos);
        break;
        
        case 'reporteSeccion1':
        this.construirExcelReporteSeccion1(datos);
        break;

         case 'reporteSeccion2':
            this.construirExcelReporteSeccion2(datos, this.terrenos);
        break;

      default:
        console.error('Tipo de reporte no reconocido:', tipoReporte);
    }
  }

  
  private construirExcelReporteGeneral(datos: ReporteGeneralData[]): void {
    // --- 1. CABECERA Y CUERPO ---
    const cabecera = [
      ["Reporte Consolidado General de Fichas de Supervisión", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      ["DATOS DE LA ENTIDAD", null, null, null, null, null, "DATOS DE LA SUPERVISIÓN", null, null, null, null, null, "DATOS DEL FUNCIONARIO", null, null, null, null, null, null, null, null, null, null, null],
      [
        "Código Único", "Nombre Entidad", "Departamento", "Provincia", "Distrito", "Dirección",
        "Fecha Inicio", "Fecha Fin", "Nombre Comisionado", "DNI Comisionado", "Celular Comisionado", "Estado",
        "Nombre Funcionario", "DNI Funcionario", "Cargo", "Profesión", "Especialidad", "Correo Funcionario", "Celular Funcionario", "Fecha Inicio Cargo", "Correo Institucional", "Teléfono Institucional",
        "Nivel de Estudios", "Otros Estudios"
      ]
    ];

    const cuerpo = datos.map(fila => [
      fila.codUnico, fila.nomEntidad, fila.departamento, fila.provincia, fila.distrito, fila.direccion,
      this.formatDate(fila.fchSupervision), this.formatDate(fila.fchSupervisionFin),
      fila.nomComisionado, fila.dniComisionado, fila.celComisionado, fila.estado,
      fila.nomFuncionario, fila.dniFuncionario, fila.cargoFuncionario, fila.profesionFuncionario,
      fila.especialidadFuncionario, fila.correoFuncionario, fila.celFuncionario,
      this.formatDate(fila.fechaInicioCargo), fila.correoInstitucional, fila.telInstitucional,
      fila.estudiosFuncionario, fila.estudiosFuncionarioOtros,
    ]);

    // --- 2. HOJA DE CÁLCULO ---
    const datosCompletos = [...cabecera, ...cuerpo];
    const worksheet = XLSX.utils.aoa_to_sheet(datosCompletos);

    // --- 3. FUSIONES, ANCHOS Y ESTILOS ---
    worksheet['!merges'] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 23 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 5 } },
      { s: { r: 1, c: 6 }, e: { r: 1, c: 11 } },
      { s: { r: 1, c: 12 }, e: { r: 1, c: 23 } }
    ];

    worksheet['!cols'] = [
        { wch: 15 }, { wch: 40 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 40 },
        { wch: 15 }, { wch: 15 }, { wch: 30 }, { wch: 15 }, { wch: 15 }, { wch: 10 },
        { wch: 30 }, { wch: 15 }, { wch: 25 }, { wch: 25 }, { wch: 25 }, { wch: 30 }, { wch: 15 }, { wch: 15 }, { wch: 30 }, { wch: 20 },
        { wch: 25 }, { wch: 30 }
    ];

    const estilos = {
      titulo: { font: { name: 'Calibri', sz: 18, bold: true, color: { rgb: "FFFFFF" } }, fill: { fgColor: { rgb: "003366" } }, alignment: { vertical: 'center', horizontal: 'center' } },
      subtitulo: { font: { name: 'Calibri', sz: 14, bold: true, color: { rgb: "FFFFFF" } }, fill: { fgColor: { rgb: "004C99" } }, alignment: { vertical: 'center', horizontal: 'center' } },
      cabeceraColumna: { font: { name: 'Calibri', sz: 11, bold: true }, fill: { fgColor: { rgb: "E7E6E6" } }, alignment: { wrapText: true, vertical: 'center', horizontal: 'center' }, border: { top: { style: 'thin' }, bottom: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' } } },
      celdaDatos: { font: { name: 'Calibri', sz: 10 }, border: { top: { style: 'thin' }, bottom: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' } } }
    };
    
    // --- 4. ESTILOS A LAS CELDAS ---
    Object.keys(worksheet).forEach(key => {
      if (key[0] === '!') return;
      const celda = worksheet[key];
      const direccion = XLSX.utils.decode_cell(key);
      if (direccion.r === 0) celda.s = estilos.titulo;
      else if (direccion.r === 1) celda.s = estilos.subtitulo;
      else if (direccion.r === 2) celda.s = estilos.cabeceraColumna;
      else if (direccion.r > 2 && celda.v) celda.s = estilos.celdaDatos;
    });

    // --- 5. GENERAR Y DESCARGAR EL ARCHIVO ---
    // const workbook = XLSX.utils.book_new();
    // XLSX.utils.book_append_sheet(workbook, worksheet, 'Reporte General');

    const workbook = (XLSX.utils as any).book_new();
    (XLSX.utils as any).book_append_sheet(workbook, worksheet, 'Reporte General');
    XLSX.writeFile(workbook, 'Reporte_General_Consolidado.xlsx');
  }

  /////////////////////SECCION1/////////////////////////////////
   private construirExcelReporteSeccion1(datos: ReporteSeccion1Data[]): void {
    // --- 1. DEFINIR LA CABECERA COMPLEJA ---
    const cabecera = [
      ["Reporte Consolidado - Sección 1: Población y Aspectos de Transferencia", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      ["IDENTIFICACIÓN", null, "1.1 POBLACIÓN ACTUAL POR EDAD Y SITUACIÓN JURÍDICA", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "1.2 GRUPOS VULNERABLES", null, null, null, null, null, "1.3/1.4/1.5 ASPECTOS DE TRANSFERENCIA", null, null, null, null, null, null, null, null, null, null, null, null, null],
      [
        "Código Único", "Nombre Entidad",
        "14 Años (Sent.)", "14 Años (Proc.)", "14 Años (Total)",
        "15 Años (Sent.)", "15 Años (Proc.)", "15 Años (Total)",
        "16 Años (Sent.)", "16 Años (Proc.)", "16 Años (Total)",
        "17 Años (Sent.)", "17 Años (Proc.)", "17 Años (Total)",
        "18 Años (Sent.)", "18 Años (Proc.)", "18 Años (Total)",
        "19 Años (Sent.)", "19 Años (Proc.)", "19 Años (Total)",
        "20 Años (Sent.)", "20 Años (Proc.)", "20 Años (Total)",
        "21 Años (Sent.)", "21 Años (Proc.)", "21 Años (Total)",
        "22 Años (Sent.)", "22 Años (Proc.)", "22 Años (Total)",
        "23 Años (Sent.)", "23 Años (Proc.)", "23 Años (Total)",
        "24 Años (Sent.)", "24 Años (Proc.)", "24 Años (Total)",
        "25 Años (Sent.)", "25 Años (Proc.)", "25 Años (Total)",
        "26 Años (Sent.)", "26 Años (Proc.)", "26 Años (Total)",
        "27 Años (Sent.)", "27 Años (Proc.)", "27 Años (Total)",
        "Total Sentenciados", "Total Procesados", "Total General", "Capacidad Albergue", "Comentarios P1.1",
        "Extranjeros/as", "Población Indígena", "Población Afroperuana", "Población con Discapacidad", "Población LGTBI", "Comentarios P1.2",
        "Infraestructura: ¿Mejoras?", "Infraestructura: Especifique", "Infraestructura: Motivo No Mejora", "Infraestructura: Otro Detalle",
        "Personal Adm: ¿Mejoras?", "Personal Adm: Especifique", "Personal Adm: Motivo No Mejora", "Personal Adm: Otro Detalle",
        "Educadores: ¿Mejoras?", "Educadores: Especifique", "Educadores: Motivo No Mejora", "Educadores: Otro Detalle",
        "Seguridad: ¿Mejoras?", "Seguridad: Especifique", "Seguridad: Motivo No Mejora", "Seguridad: Otro Detalle",
        "Gestión: ¿Mejoras?", "Gestión: Especifique", "Gestión: Motivo No Mejora", "Gestión: Otro Detalle",
        "Comentarios Aspectos"
      ]
    ];

    // 2. MAPEAR LOS DATOS DEL DTO AL CUERPO DEL EXCEL
    const cuerpo = datos.map(fila => [
      fila.codUnico, fila.nomEntidad,
      fila.p1_1_14_a, fila.p1_1_14_b, fila.p1_1_total_14, fila.p1_1_15_a, fila.p1_1_15_b, fila.p1_1_total_15,
      fila.p1_1_16_a, fila.p1_1_16_b, fila.p1_1_total_16, fila.p1_1_17_a, fila.p1_1_17_b, fila.p1_1_total_17,
      fila.p1_1_18_a, fila.p1_1_18_b, fila.p1_1_total_18, fila.p1_1_19_a, fila.p1_1_19_b, fila.p1_1_total_19,
      fila.p1_1_20_a, fila.p1_1_20_b, fila.p1_1_total_20, fila.p1_1_21_a, fila.p1_1_21_b, fila.p1_1_total_21,
      fila.p1_1_22_a, fila.p1_1_22_b, fila.p1_1_total_22, fila.p1_1_23_a, fila.p1_1_23_b, fila.p1_1_total_23,
      fila.p1_1_24_a, fila.p1_1_24_b, fila.p1_1_total_24, fila.p1_1_25_a, fila.p1_1_25_b, fila.p1_1_total_25,
      fila.p1_1_26_a, fila.p1_1_26_b, fila.p1_1_total_26, fila.p1_1_27_a, fila.p1_1_27_b, fila.p1_1_total_27,
      fila.p1_1_total_a, fila.p1_1_total_b, fila.p1_1_total_total, fila.p1_1_capacidad, fila.p1_1_comentario,
      fila.p1_2_1_total, fila.p1_2_2_total, fila.p1_2_3_total, fila.p1_2_4_total, fila.p1_2_5_total, fila.p1_2_comentarios,
      this.traducirSiNo(fila.a_p1_3), fila.a_p1_4, this.traducirMotivo(fila.a_p1_5), fila.a_p1_5_detalle,
      this.traducirSiNo(fila.b_p1_3), fila.b_p1_4, this.traducirMotivo(fila.b_p1_5), fila.b_p1_5_detalle,
      this.traducirSiNo(fila.c_p1_3), fila.c_p1_4, this.traducirMotivo(fila.c_p1_5), fila.c_p1_5_detalle,
      this.traducirSiNo(fila.d_p1_3), fila.d_p1_4, this.traducirMotivo(fila.d_p1_5), fila.d_p1_5_detalle,
      this.traducirSiNo(fila.e_p1_3), fila.e_p1_4, this.traducirMotivo(fila.e_p1_5), fila.e_p1_5_detalle,
      fila.aspectos_comentarios
    ]);

    // 3. CREAR LA HOJA, DEFINIR FUSIONES Y ANCHOS
    const datosCompletos = [...cabecera, ...cuerpo];
    const worksheet = XLSX.utils.aoa_to_sheet(datosCompletos);

    worksheet['!merges'] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 68 } }, // Título
      { s: { r: 1, c: 0 }, e: { r: 1, c: 1 } },  // IDENTIFICACIÓN
      { s: { r: 1, c: 2 }, e: { r: 1, c: 47 } }, // 1.1 POBLACIÓN
      { s: { r: 1, c: 48 }, e: { r: 1, c: 53 } },// 1.2 GRUPOS VULNERABLES
      { s: { r: 1, c: 54 }, e: { r: 1, c: 68 } } // ASPECTOS
    ];

    worksheet['!cols'] = Array(69).fill({ wch: 20 }); // Ancho base de 20 para todas las columnas
    worksheet['!cols'][1] = { wch: 40 }; // nomEntidad
    worksheet['!cols'][47] = { wch: 40 }; // Comentario P1.1
    worksheet['!cols'][53] = { wch: 40 }; // Comentario P1.2
    worksheet['!cols'][68] = { wch: 40 }; // Comentarios Aspectos

    // 4. DEFINIR Y APLICAR ESTILOS
    const estilos = {
      titulo: { font: { name: 'Calibri', sz: 18, bold: true, color: { rgb: "FFFFFF" } }, fill: { fgColor: { rgb: "003366" } }, alignment: { vertical: 'center', horizontal: 'center' } },
      subtitulo: { font: { name: 'Calibri', sz: 14, bold: true, color: { rgb: "FFFFFF" } }, fill: { fgColor: { rgb: "004C99" } }, alignment: { vertical: 'center', horizontal: 'center' } },
      cabeceraColumna: { font: { name: 'Calibri', sz: 11, bold: true }, fill: { fgColor: { rgb: "E7E6E6" } }, alignment: { wrapText: true, vertical: 'center', horizontal: 'center' }, border: { top: { style: 'thin' }, bottom: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' } } },
      celdaDatos: { font: { name: 'Calibri', sz: 10 }, border: { top: { style: 'thin' }, bottom: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' } } }
    };

    Object.keys(worksheet).forEach(key => {
      if (key[0] === '!') return;
      const celda = worksheet[key];
      const direccion = XLSX.utils.decode_cell(key);
      if (direccion.r === 0) celda.s = estilos.titulo;
      else if (direccion.r === 1) celda.s = estilos.subtitulo;
      else if (direccion.r === 2) celda.s = estilos.cabeceraColumna;
      else if (direccion.r > 2 && celda.v != null) celda.s = estilos.celdaDatos;
    });

    // 5. GENERAR Y DESCARGAR EL ARCHIVO


    const workbook = (XLSX.utils as any).book_new();
    (XLSX.utils as any).book_append_sheet(workbook, worksheet, 'Reporte Sección 1');

    XLSX.writeFile(workbook, 'Reporte_Seccion_1.xlsx');
  }



//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



  private construirExcelReporteSeccion2(datos: ReporteSeccion2Data[], terrenos: any[]): void {
    
    // --- MAPA DE TEXTOS PARA LA CABECERA (basado en el HTML) ---
    const mapaAspectos2_6: { [key: string]: string } = {
        a: "Dirección", b: "Sala de recepción", c: "Oficina equipo técnico", d: "Salas de visita", e: "Espacios comunes",
        f: "Área de llamadas", g: "Programa I: Inducción", h: "Programa II: Preparación", i: "Programa III: Desarrollo Personal",
        j: "Programa IV: Autonomía", k: "Programa Intervención Intensiva", l: "Programa Asistencia Post", m: "Dormitorios",
        n: "Control de seguridad", o: "Aulas de clase", p: "CETPRO o talleres", q: "Infraestructura de Salud",
        r: "Servicio religioso", s: "Comedor o Cocina", t: "Almacén o Logística", v: "Espacios Recreativos"
          
    };

    // --- 1. DEFINIR LA CABECERA COMPLEJA Y COMPLETA ---
 // --- 1. DEFINIR LA CABECERA COMPLEJA Y COMPLETA ---
   const cabecera = [
      // Fila 1: Título Principal (Total 214 columnas)
      ["Reporte Consolidado - Sección 2: Infraestructura, Equipamiento y Servicios", ...Array(220).fill(null)],
      // Fila 2: Subtítulos
      [
        "IDENTIFICACIÓN", null,                                  // 2 columnas
        "2.6 AMBIENTES", ...Array(104).fill(null),              // 105 columnas
        "2.7 SERVICIO DE AGUA", ...Array(50).fill(null),         // 51 columnas <-- CORREGIDO
        "2.8 SERVICIO DE DESAGÜE", ...Array(24).fill(null),     // 25 columnas
        "2.9 a 2.14 OTROS SERVICIOS", ...Array(29).fill(null)  // 30 columnas <-- CORREGIDO
      ],
     
      [
        "Código Único", "Nombre Entidad",
        // 2.6 Ambientes (105 columnas)
        ...Object.values(mapaAspectos2_6).flatMap(aspecto => [`${aspecto}: ¿Cuenta?`, `${aspecto}: Terreno`, `${aspecto}: Edificación`, `${aspecto}: Cantidad`, `${aspecto}: ¿Implementado?`]),
        // 2.7 Agua (51 columnas)
        "1. Abastecimiento",
        ...['a', 'b', 'c', 'd', 'e', 'f'].flatMap(letra => [`2. Potable (${letra})`, `3. Empresa (${letra})`, `4. Disponible 24h (${letra})`, `5. Interrumpido (${letra})`, `6. Tanque (${letra})`, `7. Insuficiente (${letra})`, `8. Gestión (${letra})`, `9. Describa (${letra})`]),
        "2.7.1 ¿Reserva en corte?", "2.7.2 ¿Dónde almacena?",
        // 2.8 Desagüe (25 columnas)
        ...['a', 'b', 'c', 'd', 'e'].flatMap(letra => [`1. Conexión (${letra})`, `2. Estado (${letra})`, `3. Realizó gestiones (${letra})`, `4. Describa gestiones (${letra})`, `5. SSHH Adaptados (${letra})`]),
        // 2.9 a 2.14 Otros (30 columnas)
        "2.9 Observaciones",
        "2.10.1 ¿Pozo a tierra?", "2.10.2 Total", "2.10.3 ¿Mantenimiento?",
        "2.11.1 ¿Pararrayos?", "2.11.2 Total", "2.11.3 ¿Mantenimiento?",
        "2.12.a Red Pública", "Obs.", "2.12.b Grupo Electrógeno", "Obs.", "2.12.c Paneles Solares", "Obs.", "2.12.d (Dup.)", "Obs.", "2.12.otr Otro", "Especifique", "Obs.",
        "2.13.a GLP Doméstico", "Presupuesto", "2.13.a GLP Industrial", "Presupuesto",
        "2.13.b GN Doméstico", "Presupuesto", "2.13.b GN Industrial", "Presupuesto",
        "2.13.c No Adquiere",
        "2.14.1 ¿Internet?", "2.14.2 ¿Personal a cargo?", "2.14.3a Satelital", "2.14.3b Fibra", "2.14.3c Coaxial", "2.14.3d Otro", "Detalle",
        "2.14.4 ¿Acceso Libre?", "2.14.5 ¿Autenticación?", "2.14.6 ¿Áreas no restringidas?", "2.14.7 ¿Inhibidores?"
      ]
    ];

    // --- 2. MAPEAR LOS DATOS DEL DTO AL CUERPO DEL EXCEL ---
    // El cuerpo debe coincidir exactamente con las columnas de la cabecera
    const cuerpo = datos.map(fila => [
        fila.codUnico, fila.nomEntidad,
        // 2.6
        ...Object.keys(mapaAspectos2_6).flatMap(key => [ this.traducirSiNo(fila[`p2_6_${key}_a` as keyof ReporteSeccion2Data]), this.traducirIdACodigo(fila[`p2_6_${key}_b` as keyof ReporteSeccion2Data], terrenos, 'idTerreno', 'codigo'), this.traducirIdACodigo(fila[`p2_6_${key}_c` as keyof ReporteSeccion2Data], this.edificaciones, 'idEdifica', 'edifica'), fila[`p2_6_${key}_d` as keyof ReporteSeccion2Data], this.traducirImplementado(fila[`p2_6_${key}_e` as keyof ReporteSeccion2Data]) ]),
        // 2.7
        this.traducirAbastecimientoAgua(fila.p2_7_1a),
        ...['a', 'b', 'c', 'd', 'e', 'f'].flatMap(letra => [this.traducirSiNo(fila[`p2_7_2${letra}` as keyof ReporteSeccion2Data]), this.traducirIdACodigo(fila[`p2_7_3${letra}` as keyof ReporteSeccion2Data], this.empresasAgua, 'id', 'nombre'), this.traducirSiNo(fila[`p2_7_4${letra}` as keyof ReporteSeccion2Data]), this.traducirSiNo(fila[`p2_7_5${letra}` as keyof ReporteSeccion2Data]), this.traducirSiNo(fila[`p2_7_6${letra}` as keyof ReporteSeccion2Data]), this.traducirSiNo(fila[`p2_7_7${letra}` as keyof ReporteSeccion2Data]), this.traducirSiNo(fila[`p2_7_8${letra}` as keyof ReporteSeccion2Data]), fila[`p2_7_9${letra}` as keyof ReporteSeccion2Data] ]),
        this.traducirSiNo(fila.p2_7_1), fila.p2_7_2,
        // 2.8
        ...['a', 'b', 'c', 'd', 'e'].flatMap(letra => [ this.traducirConexionDesague(fila[`p2_8_${letra}1` as keyof ReporteSeccion2Data]), this.traducirEstadoGeneral(fila[`p2_8_${letra}2` as keyof ReporteSeccion2Data]), this.traducirSiNo(fila[`p2_8_${letra}3` as keyof ReporteSeccion2Data]), fila[`p2_8_${letra}4` as keyof ReporteSeccion2Data], this.traducirSiNo(fila[`p2_8_${letra}5` as keyof ReporteSeccion2Data]) ]),
        // 2.9 a 2.14
        fila.p2_9_observaciones,
        this.traducirSiNo(fila.p2_10_1), this.traducirCantidad(fila.p2_10_2), this.traducirSiNo(fila.p2_10_3),
        this.traducirSiNo(fila.p2_11_1), this.traducirCantidad(fila.p2_11_2), this.traducirSiNo(fila.p2_11_3),
        this.traducirSiNo(fila.p2_12_fuente), fila.p2_12_a_obser, fila.p2_12_b_obser, fila.p2_12_c_obser, fila.p2_12_otro, fila.p2_12_otro_obser,
        this.traducirSiNo(fila.p2_13_1_a), this.traducirSiNo(fila.p2_13a_2), this.traducirSiNo(fila.p2_13a_3), this.traducirSiNo(fila.p2_13a_4), this.traducirSiNo(fila.p2_13a_5),
        this.traducirSiNo(fila.p2_13_1_b), this.traducirSiNo(fila.p2_13b_2), this.traducirSiNo(fila.p2_13b_3), this.traducirSiNo(fila.p2_13b_4), this.traducirSiNo(fila.p2_13b_5),
        this.traducirSiNo(fila.p2_13_1_c),
        this.traducirSiNo(fila.p2_14_1), this.traducirSiNo(fila.p2_14_2), this.traducirSiNo(fila.p2_14_3_a), this.traducirSiNo(fila.p2_14_3_b), this.traducirSiNo(fila.p2_14_3_c), this.traducirSiNo(fila.p2_14_3_d), fila.p2_14_3_d_detalle,
        this.traducirSiNo(fila.p2_14_4), this.traducirSiNo(fila.p2_14_5), this.traducirSiNo(fila.p2_14_6), this.traducirSiNo(fila.p2_14_7)
      ]);

    // --- 3. CREAR LA HOJA, DEFINIR FUSIONES Y ANCHOS ---
  const datosCompletos = [...cabecera, ...cuerpo];
const worksheet = XLSX.utils.aoa_to_sheet(datosCompletos);



 worksheet['!merges'] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 213 } },    // Título Principal
      { s: { r: 1, c: 0 }, e: { r: 1, c: 1 } },      // IDENTIFICACIÓN
      { s: { r: 1, c: 2 }, e: { r: 1, c: 106 } },    // 2.6 AMBIENTES
      { s: { r: 1, c: 107 }, e: { r: 1, c: 157 } },  // 2.7 SERVICIO DE AGUA
      { s: { r: 1, c: 158 }, e: { r: 1, c: 182 } },  // 2.8 SERVICIO DE DESAGÜE
      { s: { r: 1, c: 183 }, e: { r: 1, c: 220 } }   // 2.9 a 2.14 OTROS SERVICIOS
    ];

    worksheet['!cols'] = Array(214).fill({ wch: 25 });
    worksheet['!cols'][1] = { wch: 40 };

    // --- 4. DEFINIR Y APLICAR ESTILOS ---
    const estilos = {
      titulo: { font: { name: 'Calibri', sz: 18, bold: true, color: { rgb: "FFFFFF" } }, fill: { fgColor: { rgb: "003366" } }, alignment: { vertical: 'center', horizontal: 'center' } },
      subtitulo: { font: { name: 'Calibri', sz: 14, bold: true, color: { rgb: "FFFFFF" } }, fill: { fgColor: { rgb: "004C99" } }, alignment: { vertical: 'center', horizontal: 'center', wrapText: true } },
      cabeceraColumna: { font: { name: 'Calibri', sz: 10, bold: true }, fill: { fgColor: { rgb: "E7E6E6" } }, alignment: { wrapText: true, vertical: 'center', horizontal: 'center' }, border: { top: { style: 'thin' }, bottom: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' } } },
      celdaDatos: { font: { name: 'Calibri', sz: 10 }, border: { top: { style: 'thin' }, bottom: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' } }, alignment: { wrapText: true, vertical: 'top' } }
    };
    
    Object.keys(worksheet).forEach(key => {
      if (key[0] === '!') return;
      const celda = worksheet[key];
      const direccion = XLSX.utils.decode_cell(key);
      if (direccion.r === 0) celda.s = estilos.titulo;
      else if (direccion.r === 1) celda.s = estilos.subtitulo;
      else if (direccion.r === 2) celda.s = estilos.cabeceraColumna;
      else if (direccion.r > 2 && celda.v != null) celda.s = estilos.celdaDatos;
    });

    // --- 5. GENERAR Y DESCARGAR EL ARCHIVO ---
    const workbook = (XLSX.utils as any).book_new();
    (XLSX.utils as any).book_append_sheet(workbook, worksheet, 'Reporte Sección 2');
    XLSX.writeFile(workbook, 'Reporte_Seccion_2.xlsx');
      //  XLSX.writeFile(workbook, 'Reporte_Seccion_2.xlsx');
  }

private traducirIdACodigo(id: any, lista: any[], campoId: string, campoValor: string): string {
  if (id === null || id === undefined || !lista) return '';
  const item = lista.find(i => i[campoId] == id);
  return item ? item[campoValor] : String(id); // Si no lo encuentra, muestra el ID
}

  // --- FUNCIONES DE AYUDA---

private traducirCantidad(valor: any): string {
  if (valor === null || valor === undefined) return '';
  const strVal = String(valor);
  const mapa = { 'A': 'Entre 1-3', 'B': 'Entre 3-6', 'C': 'Entre 6-10', 'D': '> a 10' };
  return mapa[strVal as keyof typeof mapa] || '';
}


  // --- FUNCIONES DE AYUDA PARA TRADUCIR CÓDIGOS ---
 private traducirSiNo(valor: any): string {
  if (valor === null || valor === undefined) return '';
  const strVal = String(valor); // Convierte a string
  if (strVal === 'S') return 'Sí';
  if (strVal === 'N') return 'No';
  return '';
}
  
private traducirImplementado(valor: any): string {
  if (valor === null || valor === undefined) return '';
  const strVal = String(valor);
  const mapa = { 'S': 'Sí', 'N': 'No', 'X': 'No aplica' };
  return mapa[strVal as keyof typeof mapa] || '';
}

private traducirAbastecimientoAgua(valor: any): string {
  if (valor === null || valor === undefined) return '';
  const strVal = String(valor);
  const mapa = { 'A': 'Red pública dentro', 'B': 'Red pública fuera', 'C': 'Pilón público', 'D': 'Camión Cisterna', 'E': 'Pozo', 'F': 'Otra' };
  return mapa[strVal as keyof typeof mapa] || '';
}

private traducirConexionDesague(valor: any): string {
  if (valor === null || valor === undefined) return '';
  const strVal = String(valor);
  const mapa = { 'A': 'Red pública', 'B': 'Letrina', 'C': 'Pozo séptico', 'D': 'Pozo ciego', 'E': 'Otro' };
  return mapa[strVal as keyof typeof mapa] || '';
}
  
 /** Traduce los códigos de estado general a texto. */
private traducirEstadoGeneral(valor: any): string {
  if (valor === null || valor === undefined) return '';
  const strVal = String(valor);
  const mapa = { 'A': 'Bueno', 'B': 'Regular', 'C': 'Malo' };
  return mapa[strVal as keyof typeof mapa] || '';
}

  private traducirMotivo(valor: string): string {
    const mapa = {
      'A': 'No lo requiere',
      'B': 'Falta presupuesto',
      'C': 'Desconoce',
      'D': 'Otro'
    };
    return mapa[valor as keyof typeof mapa] || '';
  }


  /** formateo fechas a DD/MM/YYYY */
  private formatDate(date: Date | string | null): string {
    if (!date) return '';
    try {
      const d = new Date(date);
      const day = String(d.getUTCDate()).padStart(2, '0');
      const month = String(d.getUTCMonth() + 1).padStart(2, '0');
      const year = d.getUTCFullYear();
      return `${day}/${month}/${year}`;
    } catch (e) {
      return String(date);
    }
  }
}