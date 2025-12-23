import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

// Define una interfaz para el objeto de reporte para tener tipado fuerte
export interface Reporte {
  valueReporte: string;
  nombreReporte: string;
  tokenReporte: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReporteService1 {
  private apiUrl = environment.api_url +'/api/reportes1'; 

  constructor(private http: HttpClient) { }


    descargarReporteExcel1(valueReporte: string, tokenReporte: string): Observable<Blob> {
    const params = new HttpParams()
      .set('valueReporte', valueReporte)
      .set('tokenReporte', tokenReporte);

    // La clave es 'responseType: blob' para que Angular sepa que espera un archivo.
    return this.http.get(`${this.apiUrl}/descargar-excel1`, {
      params: params,
      responseType: 'blob' 
    });
  }



  getListaReportes1(): Observable<Reporte[]> {
    return this.http.get<Reporte[]>(`${this.apiUrl}/listar1`);

  }
 
}



