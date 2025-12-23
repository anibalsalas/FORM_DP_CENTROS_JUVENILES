export interface Servicios1Dto { // Nombre actualizado para mayor claridad
  id29: number | null;     // El ID de la tabla, opcional para nuevos registros
  idFicha: number;
  idTerreno: number;
  terrenoCodigo: string;
  edifica: string;

  // --- CAMPOS CORRESPONDIENTES A LAS PREGUNTAS ---
  p1: string | null;         // ¿Conectados a red pública? (S/N)
  p2: string | null;         // Red de conexión (Código de Tabla 1)
  p3: string | null;         // Descripción de inconvenientes
  p4: number | null;         // ¿Cuántos servicios disponibles?
  p5: string | null;         // ¿Suministro de agua? (S/N)
  p6: string | null;         // ¿Distribución adecuada? (S/N)
  p7: string | null;         // ¿Diferenciados H/M? (S/N)
  p8: number | null;         // Frecuencia de limpieza (Revisar tipo si no es número)
  p9: string | null;         // ¿Ventilación adecuada? (S/N)
}




