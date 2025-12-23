import { Component, EventEmitter, Output, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, inject, ViewEncapsulation, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { lastValueFrom, Subject } from 'rxjs';
import { takeUntil, startWith, distinctUntilChanged } from 'rxjs/operators';
import Swal from 'sweetalert2';

// --- Importaciones de Angular Material ---
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, MatDateFormats, MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule } from '@angular/material/snack-bar';

// --- Servicios y Configuración ---
import { FichaService } from '../../../services/ficha.service';
import { AuthService } from '../../../services/auth.service';
import { NoNegativosDirective } from '../../../shared/directives/no-negativos.directive';
import { ChangeDetectorRef } from '@angular/core';
// --- Constantes y Tipos ---
export const MY_DATE_FORMATS: MatDateFormats = {
  parse: { dateInput: 'DD/MM/YYYY' },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'MMMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY'
  }
};

@Component({
  selector: 'app-seccion-ficha1',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatDatepickerModule, MatNativeDateModule,
    MatCheckboxModule, MatIconModule, NoNegativosDirective, MatSnackBarModule
  ],
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'es-PE' },
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS }
  ],
  templateUrl: './seccion-ficha1.component.html',
  styleUrls: ['./seccion-ficha1.component.scss'] 
})
//export class SeccionFicha1Component implements OnInit, OnChanges, OnDestroy {
export class SeccionFicha1Component implements OnInit, OnChanges, OnDestroy, AfterViewInit { 

  private readonly cdr = inject(ChangeDetectorRef); // <--- Inyecté esto para la segunda solución
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha1: any;
  @Input() activarAutosave!: boolean;
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();
  @Output() seccionValidada = new EventEmitter<void>();

  // --- Propiedades Públicas ---
  ficha1Form: FormGroup;
  today: Date = new Date();
  edades = [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27];

  // --- Propiedades Privadas ---
  private idFicha: number | null = null;

  @Output() p1TotalChange = new EventEmitter<number>();
  private destroy$ = new Subject<void>();
//  ngAfterViewInit(): void {
//     // 1. SOLUCIÓN PARA LA EMISIÓN DEL P1_TOTAL
//     const ctrl = this.ficha1Form.get('p1_1_total_total');
//     if (!ctrl) return;

//     // Emitir de forma segura usando setTimeout
//     const emitSafe = (v: any) => {
//       setTimeout(() => {
//         this.p1TotalChange.emit(Number(v ?? 0));
//         this.cdr.detectChanges(); // Forzar detección después del cambio
//       }, 0);
//     };

//     emitSafe(ctrl.value);

//     ctrl.valueChanges
//       .pipe(
//         distinctUntilChanged((a, b) => Number(a ?? 0) === Number(b ?? 0)),
//         takeUntil(this.destroy$)
//       )
//       .subscribe(emitSafe);

//     // 2. INICIALIZAR LISTENERS EN AfterViewInit EN LUGAR DE OnInit
//     this.initializeFormListenersAfterView();
//   }




  ngAfterViewInit(): void {
    queueMicrotask(() => this.cdr.detectChanges());

  const ctrl = this.ficha1Form.get('p1_1_total_total');
  if (!ctrl) return;

  // CAMBIO CRÍTICO: Envolver la emisión inicial en setTimeout
  setTimeout(() => {
    this.p1TotalChange.emit(Number(ctrl.value ?? 0));
  }, 0);

  // El listener de valueChanges puede quedarse como está
  ctrl.valueChanges
    .pipe(
      distinctUntilChanged((a, b) => Number(a ?? 0) === Number(b ?? 0)),
      takeUntil(this.destroy$)
    )
    .subscribe(v => {
      // También envolver esta emisión en setTimeout para consistencia
      setTimeout(() => this.p1TotalChange.emit(Number(v ?? 0)), 0);
    });

        this.initializeFormListenersAfterView();

         this.cdr.detectChanges();
}

  private readonly fb = inject(FormBuilder);
  private readonly fichaService = inject(FichaService);
  private readonly authService = inject(AuthService);
  private readonly dateAdapter = inject(DateAdapter);

  constructor() {
    this.dateAdapter.setLocale('es-PE');
    this.ficha1Form = this.fb.group({
         idFicha: [null],
    usuRegistro: [''],
    fchRegistro: [null],
    usuActualiza: [''],
    fchActualiza: [null],
    estado_s1: [''],
    valida_s1: [''],
    usuValida: [''],
    fchValida: [null],
    
    p1_1_14_a:  [null, [Validators.max(9999999)]],
    p1_1_14_b:  [null, [Validators.max(9999999)]],
    p1_1_total_14: [null],

    p1_1_15_a: [null],
    p1_1_15_b: [null],
    p1_1_total_15: [null],

    p1_1_16_a: [null],
    p1_1_16_b: [null],
    p1_1_total_16: [null],

    p1_1_17_a: [null],
    p1_1_17_b: [null],
    p1_1_total_17: [null],

    p1_1_18_a: [null],
    p1_1_18_b: [null],
    p1_1_total_18: [null],

    p1_1_19_a: [null],
    p1_1_19_b: [null],
    p1_1_total_19: [null],

    p1_1_20_a: [null],
    p1_1_20_b: [null],
    p1_1_total_20: [null],

    p1_1_21_a: [null],
    p1_1_21_b: [null],
    p1_1_total_21: [null],

    p1_1_22_a: [null],
    p1_1_22_b: [null],
    p1_1_total_22: [null],

    p1_1_23_a: [null],
    p1_1_23_b: [null],
    p1_1_total_23: [null],

    p1_1_24_a: [null],
    p1_1_24_b: [null],
    p1_1_total_24: [null],

    p1_1_25_a: [null],
    p1_1_25_b: [null],
    p1_1_total_25: [null],

    p1_1_26_a: [null],
    p1_1_26_b: [null],
    p1_1_total_26: [null],

    p1_1_27_a: [null],
    p1_1_27_b: [null],
    p1_1_total_27: [null],

    p1_1_total_a: [null],
    p1_1_total_b: [null],
    p1_1_total_total: [null],
    p1_1_capacidad: [null],

    p1_1_comentario: [''],

    //////

    p1_2_1_total: [null],
    p1_2_2_total: [null],
    p1_2_3_total: [null],
    p1_2_4_total: [null],
    p1_2_5_total: [null],
    p1_2_comentarios: [null],
    aspectos_a: [null],
    a_p1_3: [null],
    a_p1_4: [null],
    a_p1_5: [null],
    a_p1_5_detalle: [null],
    aspectos_b: [null],
    b_p1_3: [null],
    b_p1_4: [null],
    b_p1_5: [null],
    b_p1_5_detalle: [null],
    aspectos_c: [null],
    c_p1_3: [null],
    c_p1_4: [null],
    c_p1_5: [null],
    c_p1_5_detalle: [null],
    aspectos_d: [null],
    d_p1_3: [null],
    d_p1_4: [null],
    d_p1_5: [null],
    d_p1_5_detalle: [null],
    aspectos_e: [null],
    e_p1_3: [null],
    e_p1_4: [null],
    e_p1_5: [null],
    e_p1_5_detalle: [null],
    aspectos_comentarios: [null],
    });
 this.dateAdapter.setLocale('es-PE');
  }



  ngOnInit(): void {
    this.setupAllFormListeners();
  }


    private initializeFormListenersAfterView(): void {
    // Usar setTimeout para evitar el error en la inicialización
    setTimeout(() => {
      this.setupAllFormListeners();
      this.cdr.detectChanges();
    }, 0);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['datosFicha1'] && changes['datosFicha1'].currentValue) {
      this.populateForm(changes['datosFicha1'].currentValue);
    }
    if (changes['activarAutosave']?.currentValue === true && !this.ficha1Form.pristine) {
      this.autosaveSilencioso();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // =================================================
  // === MÉTODOS PÚBLICOS (ACCIONES DE USUARIO) ===
  // =================================================

  public guardarSeccion1(): void {
    this.guardarDatos('C');
  }

  public guardarSeccion1Incompleta(): void {
    this.guardarDatos('I');
  }

  
      public validarSeccion(): void {
        const estado = this.ficha1Form.get('estado_s1')?.value;
        const idFicha = this.idFicha; 
    
        if (!idFicha) {
          Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
          return;
        }
    
        if (estado !== 'C') {
          Swal.fire('Validación no permitida', 'La sección 1 debe estar guardada como "Completa" para poder validarla.', 'warning');
          return;
        }
    
        const payload = { idFichas1: idFicha, valida_s1: '1' };
    
        this.fichaService.validarFichaSeccion1(payload).pipe(takeUntil(this.destroy$)).subscribe({
          next: () => {
    
            this.ficha1Form.get('valida_s1')?.setValue('1');
            this.seccionValidada.emit();
            Swal.fire({ icon: 'success', title: 'Sección 1 Validada', showConfirmButton: false, timer: 2000 });
          },
          error: (err) => {
            console.error('Error al validar la sección 1:', err);
            Swal.fire('Error', 'No se pudo validar la sección 1.', 'error');
          }
        });
      }
      

  // private populateForm(data: any): void {
  //   if (!data) return;
  //   this.ficha1Form.patchValue(data);
  //   this.idFicha = this.ficha1Form.get('idFicha')?.value;
  // }
  

    private populateForm(data: any): void {
    if (!data) return;
    
    // Usar setTimeout para cambios de formulario que pueden afectar la vista
    setTimeout(() => {
      this.ficha1Form.patchValue(data);
      this.idFicha = this.ficha1Form.get('idFicha')?.value;
      this.cdr.detectChanges();
    }, 0);
  }

private vincularRadioConDetalle(
    radioControlName: string,
    detalleControlName: string,
    valorParaDeshabilitar: any
  ): void {
    const radioControl = this.ficha1Form.get(radioControlName);
    const detalleControl = this.ficha1Form.get(detalleControlName);

    if (!radioControl || !detalleControl) return;

    radioControl.valueChanges.pipe(
      startWith(radioControl.value),
      takeUntil(this.destroy$)
    ).subscribe(selectedValue => {
      // Usar setTimeout para evitar el error
      setTimeout(() => {
        if (selectedValue === valorParaDeshabilitar) {
          detalleControl.disable();
          detalleControl.reset();
        } else {
          // Si necesitas habilitar, descomenta:
          // detalleControl.enable();
        }
        this.cdr.detectChanges();
      }, 0);
    });
  }

  private setupAllFormListeners(): void {
    this.edades.forEach(edad => {
      const controlA = this.ficha1Form.get(`p1_1_${edad}_a`);
      const controlB = this.ficha1Form.get(`p1_1_${edad}_b`);
      
      controlA?.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => this.calcularTotalPorEdad(edad));
      controlB?.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => this.calcularTotalPorEdad(edad));
    });

    // Listener para recalcular los totales generales
    const allAgeControls = this.edades.flatMap(edad => [`p1_1_${edad}_a`, `p1_1_${edad}_b`]);
    allAgeControls.forEach(controlName => {
        this.ficha1Form.get(controlName)?.valueChanges.pipe(
            takeUntil(this.destroy$)
        ).subscribe(() => this.calcularTotalesGenerales());
    });



    //////////////////////

      this.setupAutoCalculos();
 // this.controlarCheckboxParaRadio('aspectos_a', 'a_p1_3', 'S');
  this.controlarCampoDetalle('a_p1_3', 'a_p1_4', 'S');
  this.controlarCampoDetalle('a_p1_3', 'a_p1_5', 'N');
  this.vincularRadioConDetalle('a_p1_3', 'a_p1_5_detalle', 'S');
  this.controlarCampoDetalle('a_p1_5', 'a_p1_5_detalle', 'D');


  //this.controlarCheckboxParaRadio('aspectos_b', 'b_p1_3', 'S');
  this.controlarCampoDetalle('b_p1_3', 'b_p1_4', 'S');
  this.controlarCampoDetalle('b_p1_3', 'b_p1_5', 'N'); 
  this.vincularRadioConDetalle('b_p1_3', 'b_p1_5_detalle', 'S');
  this.controlarCampoDetalle('b_p1_5', 'b_p1_5_detalle', 'D');


  //this.controlarCheckboxParaRadio('aspectos_c', 'c_p1_3', 'S');
  this.controlarCampoDetalle('c_p1_3', 'c_p1_4', 'S');
  this.controlarCampoDetalle('c_p1_3', 'c_p1_5', 'N');
  this.vincularRadioConDetalle('c_p1_3', 'c_p1_5_detalle', 'S');
  this.controlarCampoDetalle('c_p1_5', 'c_p1_5_detalle', 'D');
  //this.controlarCheckboxParaRadio('aspectos_d', 'd_p1_3', 'S');
  this.controlarCampoDetalle('d_p1_3', 'd_p1_4', 'S');
  this.controlarCampoDetalle('d_p1_3', 'd_p1_5', 'N');
  this.vincularRadioConDetalle('d_p1_3', 'd_p1_5_detalle', 'S');
  this.controlarCampoDetalle('d_p1_5', 'd_p1_5_detalle', 'D');
 // this.controlarCheckboxParaRadio('aspectos_e', 'e_p1_3', 'S');
  this.controlarCampoDetalle('e_p1_3', 'e_p1_4', 'S');
  this.controlarCampoDetalle('e_p1_3', 'e_p1_5', 'N');
  this.vincularRadioConDetalle('e_p1_3', 'e_p1_5_detalle', 'S');
  this.controlarCampoDetalle('e_p1_5', 'e_p1_5_detalle', 'D');
  }

  private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
    if (!this.idFicha) {
        Swal.fire('Acción no permitida', 'Por favor, guarde primero la cabecera de la ficha (Datos del Comisionado y Entidad).', 'warning');
        return;
    }

    if (estado === 'C' && this.ficha1Form.invalid) {
      this.ficha1Form.markAllAsTouched();
      this.verificarCamposInvalidos();
      Swal.fire('Formulario Inválido', 'Por favor, complete todos los campos requeridos.', 'warning');
      return;
    }
    Swal.fire({
      title: 'Guardando...', text: 'Por favor espere',
      backdrop: `rgba(0,0,0,0.5)`, allowOutsideClick: false,
      showConfirmButton: false,
      willOpen: () => { Swal.showLoading(); }
    });
    const seccionData = this.prepareSaveData(estado);

    // ✅ INICIO DE DEPURACIÓN: Se muestra el objeto exacto que se envía.
    console.log('%c[DEPURANDO PAYLOAD]', 'color: red; font-weight: bold; font-size: 14px;', seccionData);
    // ✅ FIN DE DEPURACIÓN

    try {
      const respuesta = await lastValueFrom(
        this.fichaService.guardarFichaSeccion1(seccionData).pipe(takeUntil(this.destroy$))
      );
      Swal.fire({
        icon: 'success',
        title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
        showConfirmButton: true,
      });
      this.onGuardar.emit();
      this.onEstadoActualizado.emit(seccionData.estado_s1);
      this.ficha1Form.markAsPristine();
    } catch (err) {
      console.error('Error al guardar sección 1:', err);
      Swal.fire('Error', 'No se pudo guardar la Sección 1.', 'error');
    }
  }

  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha1Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s1 = estado;
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }

  private autosaveSilencioso(): void {
    if (!this.idFicha || this.ficha1Form.pristine) return;
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion1(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.onEstadoActualizado.emit('I');
        this.ficha1Form.markAsPristine();
        console.log('Autosave sección 1 exitoso.');
      },
      error: (err) => console.error('Error en autosave de sección 1:', err)
    });
  }
  
  private transformarValoresCheckbox(formData: any): any {
    const transformedData = { ...formData };
    Object.keys(transformedData).forEach(key => {
      if (typeof transformedData[key] === 'boolean') {
        transformedData[key] = transformedData[key] ? 'S' : '';
      }
    });
    return transformedData;
  }

  // --- MÉTODOS DE LÓGICA DE FORMULARIO REUTILIZABLES ---
  setupAutoCalculos() {
    this.edades.forEach(edad => {
      this.ficha1Form.get(`p1_1_${edad}_a`)?.valueChanges.subscribe(() => this.calcularTotalPorEdad(edad));
      this.ficha1Form.get(`p1_1_${edad}_b`)?.valueChanges.subscribe(() => this.calcularTotalPorEdad(edad));
    });

    this.ficha1Form.valueChanges.subscribe(() => {
      this.calcularTotalesGenerales();
    });
  }

 


  // private controlarCampoDetalle(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
  //   const radioControl = this.ficha1Form.get(radioControlName);
  //   if (!radioControl) return;

  //   radioControl.valueChanges.pipe(
  //     startWith(radioControl.value),
  //     takeUntil(this.destroy$)
  //   ).subscribe(value => {
  //     const detalleControl = this.ficha1Form.get(detalleControlName);
  //     if (value === habilitarValor) {
  //       detalleControl?.enable();
  //       detalleControl?.setValidators(Validators.required);
  //     } else {
  //       detalleControl?.disable();
  //       detalleControl?.clearValidators();
  //       detalleControl?.reset(null, { emitEvent: false });
  //     }
  //     detalleControl?.updateValueAndValidity({ emitEvent: false });
  //   });
  // }
private controlarCampoDetalle(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
  const radioControl = this.ficha1Form.get(radioControlName);
  if (!radioControl) return;

  // NO uses startWith aquí - ese es el problema
  radioControl.valueChanges.pipe(
    takeUntil(this.destroy$)
  ).subscribe(value => {
    setTimeout(() => {
      const detalleControl = this.ficha1Form.get(detalleControlName);
      if (!detalleControl) return;

      if (value === habilitarValor) {
        detalleControl.enable({ emitEvent: false });
        detalleControl.setValidators(Validators.required);
      } else {
        detalleControl.disable({ emitEvent: false });
        detalleControl.clearValidators();
        detalleControl.reset(null, { emitEvent: false });
      }
      detalleControl.updateValueAndValidity({ emitEvent: false });
    }, 0);
  });
  
  // Ejecutar la lógica inicial DESPUÉS del ciclo actual
  setTimeout(() => {
    const value = radioControl.value;
    const detalleControl = this.ficha1Form.get(detalleControlName);
    if (!detalleControl) return;
    
    if (value === habilitarValor) {
      detalleControl.enable({ emitEvent: false });
      detalleControl.setValidators(Validators.required);
    } else {
      detalleControl.disable({ emitEvent: false });
      detalleControl.clearValidators();
      detalleControl.reset(null, { emitEvent: false });
    }
    detalleControl.updateValueAndValidity({ emitEvent: false });
  }, 0);
}

     limitarDigitosTextarea(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value; // Obtener el valor actual del input
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength); // Truncar al máximo
    }
  }

  limitarDigitos(event: any, maxDigits: number): void {
    const input = event.target;
    const valor = input.value.replace(/\D/g, '');
    if (valor.length > maxDigits) {
      input.value = valor.slice(0, maxDigits); // Truncar al máximo
    }
  }

  private calcularTotalPorEdad(edad: number): void {
    const a = this.toNumber(this.ficha1Form.get(`p1_1_${edad}_a`)?.value);
    const b = this.toNumber(this.ficha1Form.get(`p1_1_${edad}_b`)?.value);
    this.ficha1Form.get(`p1_1_total_${edad}`)?.setValue(a + b, { emitEvent: false });
  }

  private calcularTotalesGenerales(): void {
    let totalA = 0;
    let totalB = 0;
    this.edades.forEach(edad => {
      totalA += this.toNumber(this.ficha1Form.get(`p1_1_${edad}_a`)?.value);
      totalB += this.toNumber(this.ficha1Form.get(`p1_1_${edad}_b`)?.value);
    });

    this.ficha1Form.patchValue({
      p1_1_total_a: totalA,
      p1_1_total_b: totalB,
      p1_1_total_total: totalA + totalB
    }, { emitEvent: false });
  }

  private toNumber(value: any): number {
    const num = Number(value);
    return isNaN(num) ? 0 : num;
  }

  private verificarCamposInvalidos(): void {
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO (S1) ---');
    Object.keys(this.ficha1Form.controls).forEach(nombreControl => {
      const control = this.ficha1Form.get(nombreControl);
      if (control && control.invalid) {
        console.log(`❌ Campo Inválido: '%c${nombreControl}'`, 'color: red; font-weight: bold;', {
          valor: control.value,
          estado: control.status,
          errores: control.errors
        });
      }
    });
    console.warn('--- FIN DE VERIFICACIÓN ---');
  }

  public tieneRolEspecialista(): boolean {
    return this.authService.getRoles().includes('ESPECIALISTA');
  }




  limitarDigitosTextareaa(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value; 
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength); 
    }
  }

    validarLongitudMaxima(controlName: string, maxLength: number): void {
      const control = this.ficha1Form.get(controlName);
      if (control) {
        const valor = control.value;
        if (valor && valor.length > maxLength) {
          control.setValue(valor.slice(0, maxLength));
        }
      }
    }



    
formatearNumero(event: Event): void {
  const input = event.target as HTMLInputElement;
  let valor = input.value;

  // Si el valor tiene más de un dígito y empieza con '0' (ej. "05")...
  if (valor.length > 1 && valor.startsWith('0')) {
    // ...quítale el cero del principio.
    valor = valor.substring(1);
    // Vuelve a colocar el valor corregido en el input.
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