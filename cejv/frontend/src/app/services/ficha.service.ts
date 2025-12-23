import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { FichaEntity } from '../models/ficha.model';
import { FichaPadronEntity } from '../models/ficha-padron.model';
import { environment } from '../../environments/environment';
import { UsuarioRol } from './usuario-rol.service';
import { EdificaDto } from '../models/edifica.dto';
import { Edifica3Dto } from '../models/edifica3.dto';
import { Ficha1Dto } from '../models/ficha1.dto';

import { Servicios1Dto } from '../models/servicio1.dto';
import { JuvenilesPersonalS3Dto } from '../models/JuvenilesPersonalS3Dto';
import { JuvenilEstudioDTO } from '../models/JuvenilEstudioDTO';
//Injectable lo uso para que Ficha Service esté disponible desde la raiz root para todo mi proyecto 
@Injectable({
  providedIn: 'root',
})
export class FichaService {
  private apiUrl = environment.api_url +'/api/ficha'; // URL base del backend

  constructor(private http: HttpClient) {}



listarFichas(): Observable<FichaEntity[]> {
    //console.log('🔍 Intentando listar fichas...');
   // console.log('🔑 Token actual:', localStorage.getItem('token'));
    
    return this.http.get<FichaEntity[]>(`${this.apiUrl}/listarFichas`).pipe(
      tap(() => console.log('✅ Listado de fichas exitoso')),
      catchError(error => {
        console.error('❌ Error al listar fichas:', error);
        if (error.status === 403) {
          console.error('⚠️ Posible problema de roles: El usuario no tiene COMISIONADO o ESPECIALISTA');
        }
        return throwError(() => error);
      })
    );
  }

    registrarFicha(ficha: FichaEntity): Observable<FichaEntity> {
    return this.http.post<FichaEntity>(`${this.apiUrl}/guardarFicha`, ficha);
  }

  eliminarFicha(idFicha: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/eliminarFicha/${idFicha}`);
  }

    
    obtenerPadron(): Observable<FichaPadronEntity[]> {
      return this.http.get<FichaPadronEntity[]>(`${this.apiUrl}/padron`).pipe(
        //tap(() => console.log('📥 Padrón cargado')),
        catchError(error => {
          console.error('❌ Error al cargar el padrón:', error);
          return throwError(() => error);
        })
      );
    }

    public obtenerDatosEntrevistador(): Observable<any> {
      const url = `${this.apiUrl}/datosEntrevistador`; 
      return this.http.get<any>(url);
    }

  verificarEntidadExistente(nomEntidad: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/existeEntidad`, {
      params: { nomEntidad }
    });
  }

  obtenerFichaCompletaPorId(id: number): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}/obtenerFichaCompleta/${id}`);
}


subirArchivos(formData: FormData): Observable<any> {
  return this.http.post(`${this.apiUrl}/adjuntar-archivo`, formData, {
    observe: 'events',
    reportProgress: true
  });
}


eliminarArchivo(idArchivo: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/archivo/eliminar/${idArchivo}`);
}

// listarArchivos(idFicha: number, idInputFile: string, codUnico: string): Observable<any[]> {
//   return this.http.get<any[]>(`${this.apiUrl}/archivo/listar`, {
//     params: {
//       id_ficha: idFicha,
//       id_input_file: idInputFile,
//       cod_unico: codUnico
//     }
//   });
// }

getResumenPorRegion() {
 // return this.http.get<any[]>('/api/ficha/resumen-por-region');
  
    return this.http.get<any>(`${this.apiUrl}/resumen-por-region`);

}


  obtenerFichasSeccion1(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/seccion1/listar`);
}


marcarFichaComoValidada(idFicha: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/marcar-validada/${idFicha}`, {});

}
  
/////////////////TERRENOS SECCION2/////////////////
  guardarTerreno(terreno: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/guardarTerreno`, terreno);
  }

  listarTerrenosPorFicha(idFicha: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/terrenos/${idFicha}`);
  }

  actualizarTerreno(terreno: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/guardarTerreno`, terreno);
  }



eliminarTerreno(idTerreno: number, idFicha: number) {
  const url = `${this.apiUrl}/terreno/${idTerreno}?idFicha=${idFicha}`;
  return this.http.delete(url);
}


/////////////////TERRENOS-EDIFICA1 - SECCION2/////////////////



guardarTerrenoE(edifica: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/guardarTerrenoE`, edifica);
}


guardarServicio1(edifica: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/guardarServicio1`, edifica);
}
  
//   listarTerrenosPorFichaE(idFicha: number): Observable<any[]> {
//     return this.http.get<any[]>(`${this.apiUrl}/terrenosE/${idFicha}`);
//   }

//    listarTerrenosPorFichaE3(idFicha: number): Observable<Edifica3Dto[]> {
//   const url = `${this.apiUrl}/terrenosE3/${idFicha}`;
//   return this.http.get<Edifica3Dto[]>(url);
// }


listarTerrenosPorFichaE(idFicha: number): Observable<EdificaDto[]> {
    return this.http.get<EdificaDto[]>(`${this.apiUrl}/terrenosE/${idFicha}`);
  }

  listarTerrenosPorFichaE3(idFicha: number): Observable<Edifica3Dto[]> {
    return this.http.get<Edifica3Dto[]>(`${this.apiUrl}/terrenosE3/${idFicha}`);
  }

   actualizarTerrenoE(edifica: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/guardarTerrenoE`, edifica);
  }


  eliminarTerrenoE(idFicha: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/eliminarTerrenoE/${idFicha}`);
  }


eliminarEdificacionPorId(idEdifica: number) {
  if (idEdifica == null) throw new Error('idEdifica es requerido');
  return this.http.delete(`${this.apiUrl}/eliminarTerrenoE/${idEdifica}`);
}
/////////////////




cargarTerrenosECod(idFicha: number): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/terrenosECod/${idFicha}`);
}


verificarEdificacion(idFicha: number, terrenoCodigo: string, edificaValor: string): Observable<boolean> {
  const params = new HttpParams()
    .set('idFicha', idFicha.toString())
    .set('terrenoCodigo', terrenoCodigo)
    .set('edifica', edificaValor);

  return this.http.get<boolean>(`${this.apiUrl}/existe-edificacion`, { params });
}

verificarCodigoTerreno(idFicha: number, codigo: string): Observable<boolean> {
  return this.http.get<boolean>(`${this.apiUrl}/existe-terreno`, {
    params: { idFicha, codigo }
  });
}






/////////////////TERRENOS-EDIFICA3 - SECCION2/////////////////



// guardarTerrenoE3(edifica: any): Observable<any> {
//   return this.http.post(`${this.apiUrl}/guardarTerrenoE3`, edifica);
// }


   actualizarTerrenoE3(edifica: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/guardarTerrenoE`, edifica);
  }


  eliminarTerrenoE3(idFicha: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/eliminarTerrenoE3/${idFicha}`);
  }
/////////////////
/////////////////




verificarEdificacion3(idFicha: number, terrenoCodigo: string, edificaCodigo: string): Observable<boolean> {
  const params = new HttpParams()
    .set('idFicha', idFicha.toString())
    .set('terrenoCodigo', terrenoCodigo)
    .set('edificaCodigo', edificaCodigo);

  return this.http.get<boolean>(`${this.apiUrl}/existe-edificacion3`, { params });
}






listarServiciosPorFichaE(idFicha: number): Observable<Servicios1Dto[]> {
    return this.http.get<Servicios1Dto[]>(`${this.apiUrl}/serviciosE/${idFicha}`);
  }


  eliminarServicio(id29: number, idFicha: number) {
  const url = `${this.apiUrl}/servicio/${id29}?idFicha=${idFicha}`;
  return this.http.delete(url);
}


 
///////////////////////////////


listarPersonalE(idFicha: number): Observable<JuvenilesPersonalS3Dto[]> {
    return this.http.get<JuvenilesPersonalS3Dto[]>(`${this.apiUrl}/personalE/${idFicha}`);
  }

guardarPersonalS3(personal: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/guardarPersonalS3`, personal);
}

 eliminarPersonal(id3: number, idFicha: number) {
  const url = `${this.apiUrl}/personal/${id3}?idFicha=${idFicha}`;
  return this.http.delete(url);
}
///////////////////////////////////////////////////////////////////////////////


 guardarFichaSeccion2(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion2`;
    return this.http.post<any>(url, data);
  }


   guardarFichaSeccion4(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion4`;
    return this.http.post<any>(url, data);
  }

     guardarFichaSeccion5(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion5`;
    return this.http.post<any>(url, data);
       }

  validarFichaSeccion5(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS5`;
    return this.http.patch<void>(url, payload);
  }

  
     guardarFichaSeccion6(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion6`;
    return this.http.post<any>(url, data);
       }

        validarFichaSeccion6(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS6`;
    return this.http.patch<void>(url, payload);
  }


    validarFichaSeccion7(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS7`;
    return this.http.patch<void>(url, payload);
  }

    validarFichaSeccion8(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS8`;
    return this.http.patch<void>(url, payload);
  }


    validarFichaSeccion9(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS9`;
    return this.http.patch<void>(url, payload);
    }


     validarFichaSeccion4(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS4`;
    return this.http.patch<void>(url, payload);
  }


   validarFichaSeccion2(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS2`;
    return this.http.patch<void>(url, payload);
  }


    guardarFichaSeccion7(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion7`;
    return this.http.post<any>(url, data);
       }

  guardarFichaSeccion8(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion8`;
    return this.http.post<any>(url, data);
  }

  obtenerFichaSeccion8(idFicha: number): Observable<any> {
  const url = `${this.apiUrl}/obtenerFichaSeccion8/${idFicha}`;
  return this.http.get<any>(url);
}

///////////////////////////


   guardarFichaSeccion9(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion9`;
    return this.http.post<any>(url, data);
       }

  obtenerFichaSeccion9(idFicha: number): Observable<any> {
  const url = `${this.apiUrl}/obtenerFichaSeccion9/${idFicha}`;
  return this.http.get<any>(url);
   }
 

   ///////////////////////////


  guardarFichaSeccion10(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion10`;
    return this.http.post<any>(url, data);
       }

  validarFichaSeccion10(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS10`;
    return this.http.patch<void>(url, payload);
  }


   //////////

   guardarFichaSeccion11(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion11`;
    return this.http.post<any>(url, data);
       }

  validarFichaSeccion11(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS11`;
    return this.http.patch<void>(url, payload);
  }

 ///////////////////

  guardarFichaSeccion1(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion1`;
    return this.http.post<any>(url, data);
       }

  validarFichaSeccion1(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS1`;
    return this.http.patch<void>(url, payload);
  }

  /////////////////////////////

     guardarFichaSeccion3(data: any): Observable<any> { 
    const url = `${this.apiUrl}/guardarFichaSeccion3`;
    return this.http.post<any>(url, data);
       }

  validarFichaSeccion3(payload: any): Observable<void> {
    const url = `${this.apiUrl}/actualizarValidaS3`;
    return this.http.patch<void>(url, payload);
  }

///////////////////////tabla estudio S8////////////////////

/**
   * CORREGIDO: Obtiene los estudios para una ficha específica.
   * @param idFicha El ID de la ficha de la cual se quieren obtener los estudios.
   */
  getEstudios(idFicha: number): Observable<JuvenilEstudioDTO[]> {
    // CAMBIO: Se pasa 'idFicha' como parámetro y se usa en la URL.
    return this.http.get<JuvenilEstudioDTO[]>(`${this.apiUrl}/${idFicha}/estudiosS8`);
  }

  /**
   * CORREGIDO: Guarda un nuevo estudio para una ficha específica.
   * @param idFicha El ID de la ficha a la que pertenece el nuevo estudio.
   * @param estudio El DTO del estudio a crear.
   */
  crearEstudio(idFicha: number, estudio: JuvenilEstudioDTO): Observable<JuvenilEstudioDTO> {
    // CAMBIO: El endpoint ahora incluye el idFicha para contextualizar la creación.
    return this.http.post<JuvenilEstudioDTO>(`${this.apiUrl}/${idFicha}/estudiosS8`, estudio);
  }

  /**
   * CORREGIDO: Actualiza un estudio existente.
   * @param idFicha El ID de la ficha a la que pertenece el estudio.
   * @param idEstudio El ID del estudio a actualizar.
   * @param estudio El DTO con los datos actualizados.
   */
  actualizarEstudio(idFicha: number, idEstudio: number, estudio: JuvenilEstudioDTO): Observable<JuvenilEstudioDTO> {
    // CAMBIO: La URL ahora es más específica y RESTful, usando ambos IDs.
    return this.http.put<JuvenilEstudioDTO>(`${this.apiUrl}/${idFicha}/estudiosS8/${idEstudio}`, estudio);
  }

  /**
   * CORREGIDO: Elimina un estudio existente.
   * @param idFicha El ID de la ficha a la que pertenece el estudio.
   * @param idEstudio El ID del estudio a eliminar.
   */
  eliminarEstudio(idFicha: number, idEstudio: number): Observable<void> {
    // CAMBIO: La URL para eliminar ahora también usa ambos IDs para mayor seguridad.
    return this.http.delete<void>(`${this.apiUrl}/${idFicha}/estudiosS8/${idEstudio}`);
  }



    // ==========================================================
  // === MÉTODOS PARA LA FICHA PRINCIPAL (CABECERA)         ===
  // ==========================================================

  // listarFichas(): Observable<FichaEntity[]> {
  //   return this.http.get<FichaEntity[]>(`${this.apiUrl}/ficha/listarFichas`);
  // }

  

  guardarFicha(fichaData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/guardarFicha`, fichaData);
  }
  
  actualizarFicha(id: number, fichaData: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/actualizarFicha/${id}`, fichaData);
  }
  
  guardarFichaCompleta(dtoCompleto: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/guardarFichaCompleta`, dtoCompleto);
  }

    actualizarFichaComoCompleta(idFicha: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/marcarcompleta/${idFicha}`, {});
  }
  
  // eliminarFicha(idFicha: number): Observable<void> {
  //   return this.http.delete<void>(`${this.apiUrl}/ficha/eliminarFicha/${idFicha}`);
  // }

  // marcarFichaComoValidada(idFicha: number): Observable<void> {
  //   return this.http.put<void>(`${this.apiUrl}/marcar-validada/${idFicha}`, {});
  // }
  
  // eliminarFicha(idFicha: number): Observable<void> {
  //   return this.http.delete<void>(`${this.apiUrl}/ficha/eliminarFicha/${idFicha}`);
  // }


   listarTodasLasEdificacionesPorFicha(idFicha: number): Observable<EdificaDto[]> {
    const url = `${this.apiUrl}/${idFicha}/edificaciones`;
    return this.http.get<EdificaDto[]>(url);
  }

  



  /**
 * Descarga un archivo específico por su ID único.
 * @param idArchivo El ID del archivo que se quiere descargar.
 */

descargarArchivoPorId(idArchivo: number): Observable<Blob> {
  const url = `${this.apiUrl}/archivos/${idArchivo}/descargar`; 
  
  return this.http.get(url, { responseType: 'blob' });
}

 listarArchivos(idFicha: number): Observable<any[]> {
    const url = `${this.apiUrl}/fichas/${idFicha}/archivos`;
    return this.http.get<any[]>(url);
  }


  ///////////////////////////

    getFicha1(idFicha: number): Observable<Ficha1Dto> {
    return this.http.get<Ficha1Dto>(`${this.apiUrl}/seccion1/${idFicha}`);
  }




}



