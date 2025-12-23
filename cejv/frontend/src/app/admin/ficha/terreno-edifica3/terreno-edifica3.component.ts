import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Inject, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA, MatDialogConfig } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FichaService } from '../../../services/ficha.service';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import Swal from 'sweetalert2';
import { EdificaDto } from '../../../models/edifica.dto';
import { MatRadioModule } from '@angular/material/radio';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { startWith, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-terreno-edifica3',
   standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    MatButtonModule,
    MatRadioModule,
    MatSelectModule,
    MatStepperModule,
    
  ],
  templateUrl: './terreno-edifica3.component.html',
  styleUrls: ['./terreno-edifica3.component.scss'] 
})
export class TerrenoEdifica3Component implements OnInit, OnDestroy {
    
    // Subject para gestionar la desuscripción y evitar memory leaks
    private destroy$ = new Subject<void>();
    
   @Output() edificacionGuardada3 = new EventEmitter<void>();

  edifica3Form: FormGroup;
  terrenos: any[] = [];  

  mensajePaso1 = false;
  mensajePaso2 = false;

  //edificaciones: any[] = [];
  edificacionesDisponibles: EdificaDto[] = [];


  // Creamos getters para un acceso más limpio y seguro a los controles
    get p18(): AbstractControl { return this.paso2Form.get('p18')!; }
    get p19(): AbstractControl { return this.paso2Form.get('p19')!; }
    get p20(): AbstractControl { return this.paso2Form.get('p20')!; }
    get p21(): AbstractControl { return this.paso2Form.get('p21')!; }
    get p22(): AbstractControl { return this.paso2Form.get('p22')!; }
    get p23(): AbstractControl { return this.paso2Form.get('p23')!; }
    

     get paso3Form(): FormGroup { return this.edifica3Form.get('paso3') as FormGroup; }
    
    // Getters para los nuevos campos del paso 3 para un código más limpio
    get p26(): AbstractControl { return this.paso3Form.get('p26')!; }
    get p27(): AbstractControl { return this.paso3Form.get('p27')!; }
    get p28(): AbstractControl { return this.paso3Form.get('p28')!; }
    get p29(): AbstractControl { return this.paso3Form.get('p29')!; }
    get p30(): AbstractControl { return this.paso3Form.get('p30')!; }
    get p31(): AbstractControl { return this.paso3Form.get('p31')!; }
    get p32(): AbstractControl { return this.paso3Form.get('p32')!; }
    get p33(): AbstractControl { return this.paso3Form.get('p33')!; }

  constructor(
    private fb: FormBuilder, private fichaService: FichaService,
    public dialogRef: MatDialogRef<TerrenoEdifica3Component>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.edifica3Form = this.fb.group({
        paso1: this.fb.group({
        idFicha: [''],
        idEdifica: [null, Validators.required],
        idTerreno: [''],
        terrenoCodigo: [''],
        edifica: [''],
        estado: [''],
        anio: [''],
        areaTechada: [''],
        npisos: [''],
        p7: [''],
        p8: [''],
        p9: [''],
        p10: ['', Validators.required],
        p10_otros: [''],
        p11: ['', Validators.required],
        p12: ['', Validators.required],
        p13: ['', Validators.required],
        p14: ['', Validators.required],
        p15: ['', Validators.required],
        p16: ['', Validators.required],
        p17: ['', Validators.required]
      }),
      paso2: this.fb.group({
        p18: ['', Validators.required],
        p19: ['', Validators.required],
        p20: ['', Validators.required],
        p21: ['', Validators.required],
        p22: ['', Validators.required],
        p23: ['', Validators.required]
      }),
       paso3: this.fb.group({
                p24: ['', Validators.required],
                p25: ['', Validators.required],
                p26: ['', Validators.required],
               // p27: [{ value: null, disabled: true }, [Validators.required, Validators.min(1)]],
                p27: [{ value: null, disabled: true }, [Validators.required, Validators.min(0), Validators.max(9999)]],
                p28: ['', Validators.required],
               //p29: [{ value: null, disabled: true }, [Validators.required, Validators.min(1)]],
                p29: [{ value: null, disabled: true }, [Validators.required, Validators.min(0), Validators.max(9999)]],
                p30: ['', Validators.required],
                p31: [{ value: null, disabled: true }, [Validators.required, Validators.min(0)]],
                p32: ['', Validators.required],
                p33: [{ value: null, disabled: true }, [Validators.required, Validators.min(0)]]
            })
    });
 
  }


tabla5 = [ // Material de paredes
  { codigo: '1', descripcion: 'LADRILLO O CONCRETO' },
  { codigo: '2', descripcion: 'ADOBE O TAPIAL' },
  { codigo: '3', descripcion: 'QUINCHA' },
  { codigo: '4', descripcion: 'PIEDRA CON BARRO, CAL O CEMENTO' },
  { codigo: '5', descripcion: 'MADERA' },
  { codigo: '6', descripcion: 'TRIPLAY' },
  { codigo: '7', descripcion: 'ETERNIT O FIBRA DE CONCRETO' },
  { codigo: '8', descripcion: 'ESTERA, CARTÓN O PLÁSTICO' },
  { codigo: '9', descripcion: 'OTROS' },
];

tabla6 = [ // Material de techos
  { codigo: '1', descripcion: 'CONCRETO ARMADO' },
  { codigo: '2', descripcion: 'MADERA' },
  { codigo: '3', descripcion: 'TEJA' },
  { codigo: '4', descripcion: 'FIBRA DE CEMENTO' },
  { codigo: '5', descripcion: 'CALAMINA' },
  { codigo: '6', descripcion: 'CALAMINÓN' },
  { codigo: '7', descripcion: 'ETERNIT' },
  { codigo: '8', descripcion: 'CAÑA CON BARRO' },
];

tabla7 = [ // Material de pisos
  { codigo: '1', descripcion: 'PARQUET O MADERA PULIDA' },
  { codigo: '2', descripcion: 'VINILICO, PISOPAK O SIMILAR' },
  { codigo: '3', descripcion: 'LOSETA, CERÁMICO O SIMILAR' },
  { codigo: '4', descripcion: 'CEMENTO' },
  { codigo: '5', descripcion: 'MADERA ENTABLADO' },
  { codigo: '6', descripcion: 'TIERRA' },
  { codigo: '7', descripcion: 'OTRO' },
];

tabla8 = [ // Estado de conservación
  { codigo: '1', descripcion: 'BUENO' },
  { codigo: '2', descripcion: 'REGULAR' },
  { codigo: '3', descripcion: 'DETERIORADO' },
];



  campoInvalido(campo: string): boolean {
    const control = this.edifica3Form.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }




  get paso1Form(): FormGroup {
    return this.edifica3Form.get('paso1') as FormGroup;
  }

  get paso2Form(): FormGroup {
    return this.edifica3Form.get('paso2') as FormGroup;
  }




// @ViewChild('stepper') stepper!: MatStepper;

// guardarPaso1() {
//   this.mensajePaso1 = true;

//   const paso1Group = this.edifica3Form.get('paso1') as FormGroup;

//   if (paso1Group.valid) {
//     const data = {
//       idFicha: this.data?.idFicha,
//       ...paso1Group.value
//     };

//     this.fichaService.guardarTerrenoE(data).subscribe({
//       next: () => {
//         Swal.fire('Paso 1', 'Datos guardados correctamente.', 'success');
//         this.stepper.next();
//       },
//       error: err => {
//         console.error('❌ Error al guardar paso 1:', err);
//         Swal.fire('Error', 'No se pudo guardar los datos.', 'error');
//       }
//     });
//   } else {
//     paso1Group.markAllAsTouched();
//     Swal.fire('Atención', 'Completa todos los campos requeridos del paso 1.', 'warning');
//   }
// }

// guardarPaso2() {
//   this.mensajePaso2 = true;

//   const paso1Group = this.edifica3Form.get('paso1') as FormGroup;
//   const paso2Group = this.edifica3Form.get('paso2') as FormGroup;

//   if (paso2Group.valid) {
//     const data = {
//       idFicha: this.data?.idFicha,
//       ...paso1Group.value,
//       ...paso2Group.value
//     };

//     this.fichaService.guardarTerrenoE(data).subscribe({
//       next: () => {
//         this.edificacionGuardada3.emit();
//         this.dialogRef.close(true);
//         Swal.fire('Completado', 'La edificación fue registrada.', 'success');
//       },
//       error: err => {
//         console.error('❌ Error en paso 2', err);
//         Swal.fire('Error', 'No se pudo guardar los datos del paso 2.', 'error');
//       }
//     });
//   } else {
//     paso2Group.markAllAsTouched();
//     Swal.fire('Atención', 'Completa todos los campos requeridos del paso 2.', 'warning');
//   }
// }



@ViewChild('stepper') stepper!: MatStepper;

/**
 * VERSIÓN REFACTORIZADA PARA PRODUCCIÓN
 * Valida el paso 1. Si es válido, avanza al siguiente paso del stepper.
 * NO realiza ninguna llamada a la API.
 */
validarYContinuarPaso1(): void {
  if (this.paso1Form.valid) {
    this.stepper.next();
  } else {
    this.paso1Form.markAllAsTouched();
    Swal.fire('Atención', 'Por favor, complete todos los campos requeridos del Paso 1.', 'warning');
  }
}

/**
 * VERSIÓN REFACTORIZADA PARA PRODUCCIÓN
 * Es el método final y ÚNICO que guarda los datos.
 * Valida ambos pasos, combina los datos y llama al servicio.
 * Al finalizar con éxito, cierra el diálogo y devuelve 'true'.
 */
guardarEdificacion(): void {
  // Primero, nos aseguramos de que ambos pasos sean válidos antes de intentar guardar.
  if (!this.paso1Form.valid) {
    Swal.fire('Atención', 'Hay campos inválidos en el Paso 1. Por favor, revise.', 'warning');
    this.stepper.previous(); // Regresa al paso anterior para que el usuario corrija.
    return;
  }
  if (!this.paso2Form.valid) {
    this.paso2Form.markAllAsTouched();
    Swal.fire('Atención', 'Por favor, complete todos los campos requeridos del Paso 2.', 'warning');
    return;
  }

  if (!this.paso3Form.valid) {
    this.stepper.selectedIndex = 2;
    Swal.fire('Atención', 'Hay campos inválidos en el Paso 3.', 'warning');
    return;
  }

  // Si todo es válido, construimos el objeto final a enviar.
  const dataPayload = {
    // Si es una edición, usamos el idEdifica que vino en this.data.
    // Si es una creación, idEdifica será null o undefined.
    // El backend debe saber cómo manejar esto (INSERT vs UPDATE).
    idEdifica: this.data?.idEdifica, 
    ...this.paso1Form.value,
    ...this.paso2Form.value,
    ...this.paso3Form.value
  };


   // =================================================================
    // =========== LÍNEA DE DEPURACIÓN MÁS IMPORTANTE ==================
    // =================================================================
    console.log('🔴 PAYLOAD A ENVIAR:', JSON.stringify(dataPayload, null, 2));
    // El JSON.stringify es para ver el objeto de forma bonita y clara en la consola.
    // =================================================================

  // ÚNICA LLAMADA AL SERVICIO
  this.fichaService.guardarTerrenoE(dataPayload).subscribe({
    next: () => {
      // ¡ÉXITO! La operación en el backend fue correcta.
      // Cerramos el diálogo y enviamos la señal 'true' al componente padre.
      this.dialogRef.close(true);
    },
    error: (err) => {
      console.error('❌ Error al guardar la edificación:', err);
      // El error se muestra aquí, dentro del diálogo, para que el usuario sepa qué pasó
      // y el diálogo no se cierre, permitiéndole reintentar.
      Swal.fire('Error Inesperado', 'No se pudo guardar la edificación. Revise la consola para más detalles.', 'error');
    }
  });
}



  cerrar(): void {
    this.dialogRef.close();
  }

private setupInputLimiter(controlName: string, maxDigits: number): void {
    const control = this.paso3Form.get(controlName);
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



codigosEdificacion: string[] = [];


// ngOnInit(): void {
//   this.codigosEdificacion = Array.from({ length: 50 }, (_, i) => `E${i + 1}`);

//   if (this.data) {
//     this.edifica3Form.patchValue({
//       idEdifica: this.data.idEdifica || null,
//       idFicha: this.data.idFicha || null,
//       idTerreno: this.data.idTerreno || null,
//       terrenoCodigo: this.data.terrenoCodigo || '',
//       edifica: this.data.edifica || '',
//       anio: this.data.anio || null,
//       areaTechada: this.data.areaTechada || null,
//       npisos: this.data.npisos || null,
//       estado: this.data.estado || '',
//       p7: this.data.p7 || '',
//       p8: this.data.p8 || '',
//       p9: this.data.p9 || '',
//       p10: this.data.p10 || '',
//       p11: this.data.p11 || '',
//       p12: this.data.p12 || '',
//       p13: this.data.p13 || '',
//       p14: this.data.p14 || '',
//       p15: this.data.p15 || '',
//       p16: this.data.p16 || '',
//       p17: this.data.p17 || '',
//     ///paso 2///  
//       p18: this.data.p18 || '',
//       p19: this.data.p19 || '',
//       p20: this.data.p20 || '',
//       p21: this.data.p21 || '',
//       p22: this.data.p22 || '',
//       p23: this.data.p23 || '',
//     });
//   }
// }



/**
     * Centraliza toda la lógica de habilitación/deshabilitación de campos.
     * Se suscribe a los cambios de valor de los campos controladores.
     */
     /**
     * Configura los listeners que reaccionan a los cambios del usuario.
     */
    private gestionarLogicaDependencias(): void {
        // Usamos startWith(this.p18.value) para que la lógica se ejecute una vez al inicio
        // y también cada vez que el valor cambie. Esto simplifica el ngOnInit.
        this.p18.valueChanges.pipe(
            startWith(this.p18.value), // ¡Clave! Ejecuta la lógica al suscribirse.
            takeUntil(this.destroy$)
        ).subscribe(valor => this.actualizarEstadoP19yP20(valor));
        
        this.p20.valueChanges.pipe(
            startWith(this.p20.value),
            takeUntil(this.destroy$)
        ).subscribe(valor => this.actualizarEstadoP21(valor));
        
        this.p21.valueChanges.pipe(
            startWith(this.p21.value),
            takeUntil(this.destroy$)
        ).subscribe(valor => this.actualizarEstadoP22(valor));

        this.p22.valueChanges.pipe(
            startWith(this.p22.value),
            takeUntil(this.destroy$)
        ).subscribe(valor => this.actualizarEstadoP23(valor));
    }
    
 // Método de ayuda para acceder a los controles anidados más fácilmente
  getControl(name: string) {
    return this.edifica3Form.get(`paso1.${name}`);
  }

private configurarCampoOtros(): void {
    // **CORRECCIÓN:** Se accede al control usando la ruta completa 'paso1.p10'
    this.getControl('p10')?.valueChanges.subscribe(value => {
      if (value) { // Asegurarse de que el valor no es null/undefined
        this.actualizarCampoOtros(value);
      }
    });

    // Opcional: Llamada inicial si el formulario se carga con datos (modo edición)
    const initialValue = this.getControl('p10')?.value;
    if (initialValue) {
      this.actualizarCampoOtros(initialValue);
    }
  }

  private actualizarCampoOtros(value: string): void {
    // **CORRECCIÓN:** Se accede al control usando el método de ayuda getControl
    const otrosCtrl = this.getControl('p10_otros');

    // Si el valor seleccionado es '9' (OTROS)
    if (value === '9') {
      otrosCtrl?.enable(); // Habilita el campo
      otrosCtrl?.setValidators([Validators.required, Validators.maxLength(100)]); // Añade validadores
    } else {
      otrosCtrl?.disable(); // Deshabilita el campo
      otrosCtrl?.setValue(''); // Limpia el valor
      otrosCtrl?.clearValidators(); // Quita los validadores
    }
    
    // Actualiza el estado de validación del control
    otrosCtrl?.updateValueAndValidity();
  }

    // --- LÓGICA REUTILIZABLE ---

    private actualizarEstadoP19yP20(valorP18: string): void {
        if (valorP18 === 'S') {
            this.p19.enable({ emitEvent: false }); // emitEvent: false evita bucles infinitos
            this.p20.disable({ emitEvent: false });
            this.p20.reset({ value: '', disabled: true }, { emitEvent: false });
        } else if (valorP18 === 'N') {
            this.p20.enable({ emitEvent: false });
            this.p19.disable({ emitEvent: false });
            this.p19.reset({ value: '', disabled: true }, { emitEvent: false });
        } else {
            this.p19.disable({ emitEvent: false });
            this.p20.disable({ emitEvent: false });
        }
    }

    private actualizarEstadoP21(valorP20: string): void {
        if (valorP20 === 'S' && this.p20.enabled) {
            this.p21.enable({ emitEvent: false });
        } else {
            this.p21.disable({ emitEvent: false });
            this.p21.reset({ value: '', disabled: true }, { emitEvent: false });

            this.p22.disable({ emitEvent: false });
            this.p22.reset({ value: '', disabled: true }, { emitEvent: false });

             this.p23.disable({ emitEvent: false });
            this.p23.reset({ value: '', disabled: true }, { emitEvent: false });
        }
    }

    private actualizarEstadoP22(valorP21: string): void {
        if (valorP21 === 'S' && this.p21.enabled) {
            this.p22.enable({ emitEvent: false });
        } else {
            this.p22.disable({ emitEvent: false });
            this.p22.reset({ value: '', disabled: true }, { emitEvent: false });
        }
    }
    
    private actualizarEstadoP23(valorP22: string): void {
        if (valorP22 === 'N' && this.p22.enabled) {
            this.p23.enable({ emitEvent: false });
        } else {
            this.p23.disable({ emitEvent: false });
            this.p23.reset({ value: '', disabled: true }, { emitEvent: false });
        }
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }
    

/**
     * ---   MÉTODO PARA GESTIONAR LA LÓGICA DEL PASO 3 ---
     */
   private gestionarLogicaPaso3(): void {
    
    // Par de Lógica 1: Luces de Emergencia (P26 controla P27)
    this.p26.valueChanges.pipe(
        startWith(this.p26.value),
        takeUntil(this.destroy$)
    ).subscribe(esOperativo => {
        // CAMBIO DE LÓGICA CLAVE: Se habilita si la respuesta es 'SÍ'.
        if (esOperativo === 'S') {
            this.p27.enable({ emitEvent: false });
        } else {
            // Si es 'No' o está vacío, se deshabilita y se limpia el valor.
            this.p27.enable({ emitEvent: false });
          //  this.p27.reset({ value: null, disabled: true }, { emitEvent: false });
        }
    });

    // Par de Lógica 2: Extintores (P28 controla P29)
    this.p28.valueChanges.pipe(
        startWith(this.p28.value),
        takeUntil(this.destroy$)
    ).subscribe(esOperativo => {
        if (esOperativo === 'S') {
            this.p29.enable({ emitEvent: false });
        } else {
            this.p29.enable({ emitEvent: false });
           // this.p29.reset({ value: null, disabled: true }, { emitEvent: false });
        }
    });

    // Par de Lógica 3: Gabinetes de Incendios (P30 controla P31)
    this.p30.valueChanges.pipe(
        startWith(this.p30.value),
        takeUntil(this.destroy$)
    ).subscribe(esOperativo => {
        if (esOperativo === 'S') {
            this.p31.enable({ emitEvent: false });
        } else {
            this.p31.enable({ emitEvent: false });
           // this.p31.reset({ value: null, disabled: true }, { emitEvent: false });
        }
    });

    // Par de Lógica 4: Detectores de Humo (P32 controla P33)
    this.p32.valueChanges.pipe(
        startWith(this.p32.value),
        takeUntil(this.destroy$)
    ).subscribe(esOperativo => {
        if (esOperativo === 'S') {
            this.p33.enable({ emitEvent: false });
        } else {
            this.p33.enable({ emitEvent: false });
          //  this.p33.reset({ value: null, disabled: true }, { emitEvent: false });
        }
    });
}
    
    // ---  NUEVO MÉTODO PARA NAVEGAR DEL PASO 2 AL 3 ---
   /**
 * Valida el paso 2 y, si es correcto, avanza al paso 3.
 * Este es el método que faltaba en la clase.
 */
    validarYContinuarPaso2(): void {
 
      if (this.paso2Form.valid) {
        this.stepper.next();
      } else {
      
        this.paso2Form.markAllAsTouched();
        Swal.fire(
          'Atención',
          'Por favor, complete todos los campos requeridos del Paso 2.',
          'warning'
        );
      }
    }

    
ngOnInit(): void {

    console.log('🔵 DATOS RECIBIDOS POR EL DIÁLOGO :', this.data);
    
  this.codigosEdificacion = Array.from({ length: 50 }, (_, i) => `E${i + 1}`);
  this.gestionarLogicaDependencias();

  if (this.data) {
   this.paso1Form.patchValue({
       idEdifica: this.data.idEdifica || null,
      idFicha: this.data.idFicha || null,
      idTerreno: this.data.idTerreno || null,
      terrenoCodigo: this.data.terrenoCodigo || '',
      edifica: this.data.edifica || '',
      anio: this.data.anio || null,
      areaTechada: this.data.areaTechada || null,
      npisos: this.data.npisos || null,
      estado: this.data.estado || '',
      p7: this.data.p7 || '',
      p8: this.data.p8 || '',
      p9: this.data.p9 || '',
      p10: this.data.p10 || '',
      p10_otros: this.data.p10_otros || '',
      p11: this.data.p11 || '',
      p12: this.data.p12 || '',
      p13: this.data.p13 || '',
      p14: this.data.p14 || '',
      p15: this.data.p15 || '',
      p16: this.data.p16 || '',
      p17: this.data.p17 || '',
    });

    // =======================================================
    // =========== CORRECCIÓN CRÍTICA PARA EL PASO 2 =========
    // =======================================================
    // Usamos la misma lógica que en el paso 1: un objeto de clave-valor
    // con los datos de this.data.
    this.paso2Form.patchValue({
        p18: this.data.p18 || '',
        p19: this.data.p19 || '',
        p20: this.data.p20 || '',
        p21: this.data.p21 || '',
        p22: this.data.p22 || '',
        p23: this.data.p23 || ''
    });

 this.gestionarLogicaPaso3(); 
 
     this.paso3Form.patchValue({
                p24: this.data.p24 || '',
                p25: this.data.p25 || '',
                p26: this.data.p26 || '',
                p27: this.data.p27 || null,
                p28: this.data.p28 || '',
                p29: this.data.p29 || null,
                p30: this.data.p30 || '',
                p31: this.data.p31 || null,
                p32: this.data.p32 || '',
                p33: this.data.p33 || null
            });
  }


   this.setupInputLimiter('p27', 3);
    this.setupInputLimiter('p31', 3);
     this.setupInputLimiter('p33', 3);



///OTRO  PREGUNTA 10 //////////////
  this.configurarCampoOtros();
}


  formatearNumero(event: Event): void {
    const input = event.target as HTMLInputElement;
    let valor = input.value;
    if (valor.length > 1 && valor.startsWith('0')) {
      valor = valor.substring(1);
      input.value = valor;
    }
  }

  permitirSoloNumeros(event: KeyboardEvent): void {
      const tecla = event.key;
      const teclasPermitidas = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab', 'Delete'];
      if (!/^[0-9]$/.test(tecla) && !teclasPermitidas.includes(tecla)) {
        event.preventDefault();
      }
  }

}

