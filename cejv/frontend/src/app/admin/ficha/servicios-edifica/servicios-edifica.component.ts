import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Inject, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA, MatDialogConfig } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { FichaService } from '../../../services/ficha.service';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import Swal from 'sweetalert2';
import { Servicios1Dto } from '../../../models/servicio1.dto';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-servicios-edifica',
   standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    MatButtonModule,
    MatRadioModule,
    MatSelectModule 
  ],
  templateUrl: './servicios-edifica.component.html',
  styleUrls: ['./servicios-edifica.component.scss'] 
})
  export class ServiciosEdificaComponent implements OnInit, OnDestroy {
    serviciosForm: FormGroup; 
    terrenos: any[] = []; 
    private destroy$ = new Subject<void>();

    // Getter para un acceso más limpio en el HTML
    get p1(): AbstractControl { return this.serviciosForm.get('p1')!; }
    get p2(): AbstractControl { return this.serviciosForm.get('p2')!; }

  constructor(
    private fb: FormBuilder, private fichaService: FichaService,
    public dialogRef: MatDialogRef<ServiciosEdificaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.serviciosForm = this.fb.group({
     
       // --- Campos de Identificación y Control ---
    // Estos campos generalmente se llenan desde 'this.data' y no los edita el usuario.
           // Mantenemos los campos de identificación como solicitaste
            id29: [null], // El ID del registro, para modo edición
            idFicha: [null],
            idTerreno: [null, Validators.required],
            terrenoCodigo: [''], // Se poblará dinámicamente
            edifica: ['', Validators.required],

            // --- Nuevos campos para Servicios Higiénicos ---
            p1: ['', Validators.required], // ¿Conectados a red pública? (Sí/No)
            
            // Red de conexión (si P1 es 'No'). Inicia deshabilitado.
            p2: [{ value: '', disabled: true }, Validators.required],
            
            // Descripción de inconvenientes
            p3: ['', Validators.maxLength(1000)],
            
            // ¿Cuántos servicios disponibles?
            p4: [null, [Validators.required, Validators.min(0)]],
            
            // ¿Suministro constante de agua?
            p5: ['', Validators.required],
            
            // ¿Distribución adecuada?
            p6: ['', Validators.required],
            
            // ¿Diferenciados para hombres y mujeres?
            p7: ['', Validators.required],
            
            // Frecuencia de limpieza (código de una tabla)
            p8: [null, Validators.required],

            // ¿Sistemas de ventilación adecuados?
            p9: ['', Validators.required]
     
    });

 
  }


cargarTerrenosEcod(): void {
const idFicha = this.data?.idFicha; 
  if (idFicha) {
    this.fichaService.cargarTerrenosECod(idFicha).subscribe({
      next: (data) => {
        this.terrenos = data;
        console.log('📦 Terrenos cargados:', data);
      },
      error: (err) => console.error(' Error al cargar terrenos', err)
    });
  }
}

  campoInvalido(campo: string): boolean {
    const control = this.serviciosForm.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }





 @Output() servicioGuardado = new EventEmitter<void>();

guardar(): void {
  // 1. Validar el formulario primero.
  if (this.serviciosForm.invalid) {
    this.serviciosForm.markAllAsTouched();
    Swal.fire({
      icon: 'warning',
      title: 'Formulario Incompleto',
      text: 'Por favor, complete todos los campos requeridos.',
    });
    return; // Detiene la ejecución si el formulario no es válido.
  }

  // 2. Construir el payload de forma eficiente y robusta.
  // Usamos getRawValue() para incluir también los campos deshabilitados si los hubiera.
  const payload: Servicios1Dto = {
    // Si estamos editando, incluimos el ID del registro. Si no, será null.
    id29: this.data?.id29 || null, 
    // Incluimos el idFicha que viene en los datos iniciales.
    idFicha: this.data.idFicha, 
    // Usamos el operador 'spread' (...) para añadir TODOS los valores del formulario
    // de forma automática. ¡Mucho más mantenible!
    ...this.serviciosForm.getRawValue() 
  };

  console.log('🔵 PAYLOAD A ENVIAR:', payload);

  // 3. Realizar la ÚNICA llamada al servicio correcto.
  // El backend se encargará de saber si es un INSERT o un UPDATE.
  this.fichaService.guardarServicio1(payload).subscribe({
    next: (respuesta) => {
      // Usamos el mensaje dinámico que viene del backend.
      Swal.fire('Éxito', respuesta.mensaje, 'success');
      
      // Cerramos el diálogo y emitimos la señal de éxito 'true' al componente padre.
      this.dialogRef.close(true);
    },
    error: (err) => {
      console.error('❌ Error al guardar los servicios:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error Inesperado',
        text: 'Ocurrió un error al guardar los datos. Por favor, intente de nuevo.',
      });
    }
  });
}

// guardar(): void {
//   const servicios = this.serviciosForm.value.idTerreno;
//   const terrenoCodigo = this.serviciosForm.value.terrenoCodigo;
//   const edificaValor = this.serviciosForm.value.edifica;
//   const idFicha = this.data?.idFicha;

//   if (!idFicha || !servicios || !terrenoCodigo || !edificaValor) {
//     console.error('❌ Datos faltantes para guardar: idFicha, servicios, terrenoCodigo o edificaValor no definidos.');
//     return;
//   }

//   if (this.serviciosForm.invalid) {
//     this.serviciosForm.markAllAsTouched();
//     console.warn('⚠️ Formulario inválido. Detalles:');
//     Object.keys(this.serviciosForm.controls).forEach(key => {
//       const control = this.serviciosForm.get(key);
//       if (control?.invalid) {
//         console.warn(`- Campo '${key}' inválido:`, control.errors);
//       }
//     });
//     return;
//   }

//   // 🔍 Verificar si ya existe en backend
//   this.fichaService.verificarEdificacion(idFicha, terrenoCodigo, edificaValor).subscribe({
//     next: (existe) => {
//       if (existe) {
//         Swal.fire({
//           icon: 'warning',
//           title: 'Registro duplicado',
//           text: `Ya existe una edificación con el código ${terrenoCodigo} y tipo ${edificaValor}.`,
//           confirmButtonText: 'Aceptar'
//         });
//         return;
//       }

//       // ✅ Si no existe, construir y guardar
//       const edifica = {
//         idFicha: idFicha,
//         terrenoCodigo: terrenoCodigo,
//         edifica: edificaValor,
//         anio: this.serviciosForm.value.anio,
//         areaTechada: this.serviciosForm.value.areaTechada,
//         npisos: this.serviciosForm.value.npisos,
//         estado: this.serviciosForm.value.estado,
//         p7: this.serviciosForm.value.p7,
//         p8: this.serviciosForm.value.p8,
//         p9: this.serviciosForm.value.p9,
//         p10: this.serviciosForm.value.p10,
//         p11: this.serviciosForm.value.p11,
//         p12: this.serviciosForm.value.p12,
//         p13: this.serviciosForm.value.p13,
//         p14: this.serviciosForm.value.p14,
//         p15: this.serviciosForm.value.p15,
//         p16: this.serviciosForm.value.p16,
//         p17: this.serviciosForm.value.p17,
//         idTerreno: servicios
//       };

//       this.fichaService.guardarTerrenoE(edifica).subscribe({
//         next: () => {
//           console.log('✅ Edificación guardada con éxito');
//           this.servicioGuardado.emit();
//           this.dialogRef.close(edifica);
//         },
//         error: (err) => {
//           console.error('❌ Error al guardar edificación:', err);
//           Swal.fire({
//             icon: 'error',
//             title: 'Error al guardar',
//             text: 'Ocurrió un error inesperado al intentar guardar la edificación.',
//           });
//         }
//       });
//     },
//     error: (err) => {
//       console.error('❌ Error al verificar existencia de edificación:', err);
//       Swal.fire({
//         icon: 'error',
//         title: 'Error de validación',
//         text: 'No se pudo verificar si ya existe esta edificación. Intenta nuevamente.',
//       });
//     }
//   });
// }

  cerrar(): void {
    this.dialogRef.close();
  }

  limitarDigitos(event: Event, maxDigits: number): void {
    const input = event.target as HTMLInputElement;
    const valor = input.value.replace(/\D/g, '');
    if (valor.length > maxDigits) {
      input.value = valor.slice(0, maxDigits);
    }
  }

    limitarDigitosGenerico(event: any, controlName: string, maxDigits: number = 3): void {
  const valor = event.target.value;

  const soloNumeros = valor.replace(/\D/g, '');

  if (soloNumeros.length > maxDigits) {
    const nuevoValor = soloNumeros.slice(0, maxDigits);
    event.target.value = nuevoValor;
    this.serviciosForm.get(controlName)?.setValue(+nuevoValor);
  } else {
    this.serviciosForm.get(controlName)?.setValue(+soloNumeros);
  }
}

  
private setupInputLimiter(controlName: string, maxDigits: number): void {
    const control = this.serviciosForm.get(controlName);
    if (!control) return;

    control.valueChanges.pipe(
      takeUntil(this.destroy$)
    ).subscribe(value => {
      if (value === null || value === undefined) return;

      let stringValue = String(value);

      // Elimina cualquier caracter que no sea un dígito
      stringValue = stringValue.replace(/\D/g, '');

      if (stringValue.length > maxDigits) {
        const truncatedValue = stringValue.slice(0, maxDigits);
        // Se usa patchValue para actualizar el control sin disparar un nuevo valueChanges
        control.patchValue(parseInt(truncatedValue, 10), { emitEvent: false });
      }
    });
  }

// codigosEdificacion: string[] = [];

// ngOnInit(): void {

// this.codigosEdificacion = Array.from({ length: 50 }, (_, i) => `E${i + 1}`);

// }

      /**
     * Gestiona la lógica para habilitar/deshabilitar campos dependientes.
     */
    private gestionarLogicaCondicional(): void {
        this.p1.valueChanges.pipe(
            takeUntil(this.destroy$)
        ).subscribe(valor => {
            if (valor === 'N') {
                this.p2.enable(); // Habilita el campo P2 si la respuesta es No
            } else {
                this.p2.disable(); // Lo deshabilita para cualquier otro caso (Sí o vacío)
                this.p2.reset();   // Limpia el valor para no enviar datos incorrectos
            }
        });
    }
    
    // Función para actualizar el código del terreno (ya la tenías, se mantiene)
    actualizarTerrenoCodigo(event: MatSelectChange): void {
        const terrenoSeleccionado = this.terrenos.find(t => t.idTerreno === event.value);
        if (terrenoSeleccionado) {
            this.serviciosForm.get('terrenoCodigo')?.setValue(terrenoSeleccionado.codigo);
        }
    }

  // actualizarTerrenoCodigo(event: MatSelectChange): void {
  //   const id = event.value;
  //   const servicios = this.terrenos.find(t => t.idTerreno === id);
  //   this.serviciosForm.get('terrenoCodigo')?.setValue(servicios?.codigo ?? '');
  // }



    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

codigosEdificacion: string[] = [];


ngOnInit(): void {
        this.setupInputLimiter('p4', 3);

        this.gestionarLogicaCondicional();
        this.codigosEdificacion = Array.from({ length: 50 }, (_, i) => `E${i + 1}`);

        this.cargarTerrenosEcod();
        if (this.data) {
            // Carga los datos en el formulario si estamos en modo edición
            this.serviciosForm.patchValue(this.data);
        }
    }


}
