// ========================================================================
// === SECCION-FICHA-9.COMPONENT.TS - VERSIÓN REFACTORIZADA (PRODUCCIÓN) ===
// ========================================================================
import { Component, EventEmitter, Output, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject, lastValueFrom } from 'rxjs';
import { takeUntil, startWith } from 'rxjs/operators';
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
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

// --- Servicios y Componentes ---
import { FichaService } from '../../../services/ficha.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-seccion-ficha9',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatCheckboxModule, MatDatepickerModule,
    MatNativeDateModule, MatIconModule, MatDialogModule, MatSnackBarModule
  ],
  templateUrl: './seccion-ficha9.component.html'
})
export class SeccionFicha9Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha9: any;
  @Input() activarAutosave!: boolean;
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();
  @Output() seccionValidada = new EventEmitter<void>();

  // --- Propiedades Públicas ---
  ficha9Form: FormGroup;

  // --- Propiedades Privadas ---
  private idFicha: number | null = null;
  private destroy$ = new Subject<void>();
  private listenersAttached = false; 
  private readonly fb = inject(FormBuilder);
  private readonly fichaService = inject(FichaService);
  private readonly authService = inject(AuthService);
  private readonly snackBar = inject(MatSnackBar);



  ///////////

  // --- Propiedades Públicas del Componente ---
  today: Date = new Date();



  //////////

  constructor() {
    this.ficha9Form = this.fb.group({
      idFicha: [null],
      idFichas9: [null], 
      usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
      estado_s9: [''], usuValida: [''], fchValida: [null], valida_s9: [null], 
      p9_1: ['', Validators.required],
      p9_2: ['', Validators.required],
      p9_2_detalle:[''],
      p9_3: ['', Validators.required],
      p9_3_detalle:[''],
      p9_4: ['', Validators.required],
      p9_4_1_publica:[null],
      p9_4_1_privada:[null],
      p9_5: ['', Validators.required],
      p9_5_1_publica:[null],
      p9_5_1_privada:[null],
    });
  }

    // =================================================
  // === CICLOS DE VIDA DE ANGULAR (CORREGIDOS) ===
  // =================================================

  ngOnInit(): void {
    // **CAMBIO 2: ngOnInit AHORA ESTÁ VACÍO.**
    // No configuramos los listeners aquí para evitar la condición de carrera.
  }

  
  ngOnChanges(changes: SimpleChanges): void {
    // PUNTO DE DEPURACIÓN 1: Verificamos qué datos llegan al componente.
    //console.log('%c[DEPURANDO S9] ngOnChanges disparado.', 'color: blue; font-weight: bold;', changes);

    if (changes['datosFicha9'] && changes['datosFicha9'].currentValue) {
     // console.log('%c[DEPURANDO S9] Datos recibidos en @Input datosFicha9:', 'color: blue;', changes['datosFicha9'].currentValue);
      this.populateForm(changes['datosFicha9'].currentValue);

      if (!this.listenersAttached) {
      //  console.log('%c[DEPURANDO S9] Configurando listeners por primera vez...', 'color: orange;');
        this.setupAllFormListeners();
        this.listenersAttached = true;
      }
    }
    
    if (changes['activarAutosave']?.currentValue === true && !this.ficha9Form.pristine) {
      this.autosaveSilencioso();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // =================================================
  // === MÉTODOS PRIVADOS DE CONFIGURACIÓN Y LÓGICA ===
  // =================================================

  private setupAllFormListeners(): void {
    //console.log('%c[DEPURANDO S9] Dentro de setupAllFormListeners.', 'color: orange;');
    this.controlarCampoDetalle('p9_2', 'p9_2_detalle', 'B');
    this.controlarCampoDetalle('p9_3', 'p9_3_detalle', 'B');
    this.controlarCampoDetalle('p9_4', 'p9_4_1_publica', 'S');
    this.controlarCampoDetalle('p9_4', 'p9_4_1_privada', 'S');
    this.controlarCampoDetalle('p9_5', 'p9_5_1_publica', 'S');
    this.controlarCampoDetalle('p9_5', 'p9_5_1_privada', 'S');
  }


  private populateForm(data: any): void {
    if (!data) {
        //console.warn('[DEPURANDO S9] populateForm recibió datos nulos o undefined. No se hace nada.');
        return;
    }
    //console.log('%c[DEPURANDO S9] Dentro de populateForm. Datos a popular:', 'color: green;', data);
   // console.log('%c[DEPURANDO S9] Valor del formulario ANTES de patchValue:', 'color: gray;', this.ficha9Form.getRawValue());
    
    this.ficha9Form.patchValue(data);
    
  //  console.log('%c[DEPURANDO S9] Valor del formulario DESPUÉS de patchValue:', 'color: green; font-weight: bold;', this.ficha9Form.getRawValue());
    this.idFicha = this.ficha9Form.get('idFicha')?.value;
  }


  // --- MÉTODOS PÚBLICOS (ACCIONES DE USUARIO) ---

  public guardarSeccion9(): void {
    this.guardarDatos('C');
  }

  public guardarSeccion9Incompleta(): void {
    this.guardarDatos('I');
  }

    

  // --- MÉTODOS PRIVADOS DE UTILIDAD Y LÓGICA REACTIVA ---
  
 private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
    if (estado === 'C' && this.ficha9Form.invalid) {
      this.ficha9Form.markAllAsTouched();
      this.verificarCamposInvalidos();
      Swal.fire('Formulario Inválido', 'Por favor, complete todos los campos requeridos.', 'warning');
      return;
    }
    
    Swal.fire({
      title: 'Guardando...', text: 'Por favor espere',
      backdrop: `rgba(0,0,0,0.5)`, allowOutsideClick: false,
      showConfirmButton: false, willOpen: () => { Swal.showLoading(); }
    });

    const seccionData = this.prepareSaveData(estado);
    
    try {
      // CORRECCIÓN: Se llama al servicio pasándole únicamente el objeto de datos.
      const respuesta = await lastValueFrom(
        this.fichaService.guardarFichaSeccion9(seccionData).pipe(takeUntil(this.destroy$))
      );

      Swal.fire({
        icon: 'success',
        title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
        showConfirmButton: true,
      });
      
      this.onGuardar.emit();
      this.onEstadoActualizado.emit(seccionData.estado_s9);
      this.ficha9Form.markAsPristine();
    } catch (err) {
      console.error('Error al guardar sección 9:', err);
      Swal.fire('Error', 'No se pudo guardar la Sección 9.', 'error');
    }
  }


  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha9Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s9 = estado;
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }



  
 
      public validarSeccion(): void {
        const estado = this.ficha9Form.get('estado_s9')?.value;
        const idFicha = this.idFicha; 
    
        if (!idFicha) {
          Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
          return;
        }
    
        if (estado !== 'C') {
          Swal.fire('Validación no permitida', 'La sección 9 debe estar guardada como "Completa" para poder validarla.', 'warning');
          return;
        }
    
        const payload = { idFichas9: idFicha, valida_s9: '1' };
    
        this.fichaService.validarFichaSeccion9(payload).pipe(takeUntil(this.destroy$)).subscribe({
          next: () => {
    
            this.ficha9Form.get('valida_s9')?.setValue('1');
            this.seccionValidada.emit();
            Swal.fire({ icon: 'success', title: 'Sección 9 Validada', showConfirmButton: false, timer: 2000 });
          },
          error: (err) => {
            console.error('Error al validar la sección 9:', err);
            Swal.fire('Error', 'No se pudo validar la sección 9.', 'error');
          }
        });
      }
    
  

 private autosaveSilencioso(): void {
    if (!this.idFicha || this.ficha9Form.pristine) return;
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion9(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.onEstadoActualizado.emit('I');
        this.ficha9Form.markAsPristine();
        console.log('Autosave sección 9 exitoso.');
      },
      error: (err) => console.error('Error en autosave de sección 9:', err)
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
  
  private controlarCampoDetalle(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
    const radioControl = this.ficha9Form.get(radioControlName);
    if (!radioControl) return;
    radioControl.valueChanges.pipe(
      startWith(radioControl.value),
      takeUntil(this.destroy$)
    ).subscribe(value => {
        const detalleControl = this.ficha9Form.get(detalleControlName);
        if (detalleControl) {
            if (value === habilitarValor) {
                detalleControl.enable({ emitEvent: false });
                detalleControl.setValidators(Validators.required);
            } else {
                detalleControl.reset(null, { emitEvent: false });
                detalleControl.disable({ emitEvent: false });
                detalleControl.clearValidators();
            }
            detalleControl.updateValueAndValidity({ emitEvent: false });
        }
    });
  }



  
  limitLengthAndValueCero(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    value = value.replace(/[^0-9]/g, '').slice(0, 3);
    input.value = value;
    if (value === '') {
      this.ficha9Form.get(controlName)?.setValue(null);
    } else {
      const numericValue = parseInt(value, 10);
      this.ficha9Form.get(controlName)?.setValue(numericValue);
    }
  }

  limitarDigitosTextareaa(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value; 
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength); // Truncar al máximo
    }
  }

  limitLengthAndValueCerodosDigitos(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    value = value.replace(/[^1-9]/g, '').slice(0, 2);
    input.value = value;
    if (value === '') {
      this.ficha9Form.get(controlName)?.setValue(null);
    } else {
      const numericValue = parseInt(value, 10);
      this.ficha9Form.get(controlName)?.setValue(numericValue);
    }
  }

  private verificarCamposInvalidos(): void {
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO (S9) ---');
    Object.keys(this.ficha9Form.controls).forEach(nombreControl => {
      const control = this.ficha9Form.get(nombreControl);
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


     validarLongitudMaxima(controlName: string, maxLength: number): void {
      const control = this.ficha9Form.get(controlName);
      if (control) {
        const valor = control.value;
        if (valor && valor.length > maxLength) {
          control.setValue(valor.slice(0, maxLength));
        }
      }
    }

  public tieneRolEspecialista(): boolean {
    return this.authService.getRoles().includes('ESPECIALISTA');
  }
}



