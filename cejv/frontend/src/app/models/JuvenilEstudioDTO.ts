export interface JuvenilEstudioDTO {
  idEstudio?: number | null; //  solo para registros existentes
  idFicha: number;
  universidad: string;
  carreraUniversitaria: string; 
  cantidadAdolescentes: number;
}