import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { FichaService } from '../../../services/ficha.service';
import { HttpEventType } from '@angular/common/http';

@Component({
  selector: 'app-subir-archivo',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, FormsModule],
  templateUrl: './subir-archivo.component.html',
  styleUrls: ['./subir-archivo.component.scss']
})
export class SubirArchivoComponent implements OnInit {

  //@Input() id!: number;
  @Input() idFicha!: number;
  @Input() codUnico!: string;
  @Input() idInputFile: string = 's11_arch';

  archivosSubidos: { 
     id: number;
    nombreOriginal: string;
    tipoMime: string;
    rutaArchivo: string;
  }[] = [];
  isLoading = false;

public fichaService = inject(FichaService);

  ngOnInit(): void {
    this.recargarListaArchivos();
  }

  onFileSelected(event: any) {
    const files: File[] = Array.from(event.target.files);
    if (files.length === 0) return;

     // Se añade una guarda para asegurar que tenemos el idFicha antes de subir.
    if (!this.idFicha) {
      Swal.fire('Error', 'No se puede subir el archivo porque no se ha identificado la ficha principal.', 'error');
      return;
    }


    const formData = new FormData();
    files.forEach((file) => formData.append('archivo_adjunto', file));
    formData.append('id_ficha', this.idFicha.toString());
   

    this.isLoading = true;

    this.fichaService.subirArchivos(formData).subscribe({
      next: (event: any) => {
    if (event.type === HttpEventType.Response) {
      this.isLoading = false;
      Swal.fire({
        icon: 'success',
        title: event.body?.mensaje || 'Cargado correctamente',
        timer: 2000,
        showConfirmButton: false,
      });
      this.recargarListaArchivos();
    }
  },
      error: () => {
        this.isLoading = false;
        Swal.fire({
          icon: 'error',
          title: 'Error al subir archivos',
          text: 'Verifica el formato o tamaño del archivo',
        });
      },
    });
  }

  eliminarArchivo(archivo: any) {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'El archivo será eliminado permanentemente.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.fichaService.eliminarArchivo(archivo.id).subscribe(() => {
          this.archivosSubidos = this.archivosSubidos.filter((a) => a.id !== archivo.id);
          Swal.fire('Eliminado', 'El archivo ha sido eliminado.', 'success');
        });
      }
    });
  }

  recargarListaArchivos() {
    this.fichaService.listarArchivos(this.idFicha).subscribe({
      next: (respuesta) => {
        this.archivosSubidos = respuesta;
      },
      error: () => {
        console.error('Error al cargar archivos previamente subidos');
      }
    });
  }







descargarArchivo(archivo: any): void {
    // CORRECCIÓN: Nos aseguramos de que el objeto 'archivo' y su 'id' existan.
    if (!archivo || !archivo.id) {
        console.error("Intento de descarga fallido: el objeto 'archivo' es inválido o no tiene un ID.");
        Swal.fire('Error', 'No se pudo identificar el archivo a descargar.', 'error');
        return;
    }
  
    // CORRECCIÓN: Se llama al servicio pasándole el ID del archivo específico, no el 'this.id' del componente.
    this.fichaService.descargarArchivoPorId(archivo.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = archivo.nombreOriginal || `archivo_${archivo.id}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      },
      error: (error) => {
        console.error('Error al descargar el archivo:', error);
        Swal.fire('Error', 'No se pudo descargar el archivo.', 'error');
      }
    });
  }



}
