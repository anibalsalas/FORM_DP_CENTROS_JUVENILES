export interface JuvenilesPersonalS3Dto {
  // --- CAMPOS DE GESTIÓN ---
    id3?: number | null;
    idFicha: number;

    // --- CAMPOS GENERALES ---
    cargo: string;
    total: number | null;
    personalRequerido: number | null;
    gestionesRealizadas: string;

    // --- CAMPOS NUMÉRICOS DETALLADOS ---
    // Cantidad por Sexo
    cantidadMujeres: number | null;
    cantidadHombres: number | null;
    
    // Cantidad por Régimen Laboral
    regimen728: number | null;
    regimen1057: number | null;
    regimen276: number | null;
    regimenLocacion: number | null;
 
}