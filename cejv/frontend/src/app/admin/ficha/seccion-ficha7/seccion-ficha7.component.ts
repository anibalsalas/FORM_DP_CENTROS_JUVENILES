



import { Component, EventEmitter, Output, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { lastValueFrom, Subject } from 'rxjs';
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

// --- Componentes y Directivas ---
import { SubirArchivoComponent } from '../subir-archivo/subir-archivo.component';
import { NoNegativosDirective } from '../../../shared/directives/no-negativos.directive';

// --- Servicios ---
import { FichaService } from '../../../services/ficha.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-seccion-ficha7',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatCheckboxModule, MatDatepickerModule, 
    MatNativeDateModule, NoNegativosDirective
  ],
  templateUrl: './seccion-ficha7.component.html'
})
export class SeccionFicha7Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha7: any;
  @Input() activarAutosave!: boolean;
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();
  @Output() seccionValidada = new EventEmitter<void>();

  // --- Propiedades Públicas ---
  ficha7Form: FormGroup;
  today: Date = new Date();

  // --- Propiedades Privadas ---
  private idFicha: number | null = null;
  private destroy$ = new Subject<void>();
  private readonly fb = inject(FormBuilder);
  private readonly fichaService = inject(FichaService);
  private readonly authService = inject(AuthService);

  constructor() {
    this.ficha7Form = this.fb.group({
        idFicha: [null],
        idFichas7: [null], // Se añade idFichas7 para consistencia
        usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
        estado_s7: [''], // Se corrige de estado_s6 a estado_s7
        usuValida: [''], fchValida: [null], valida_s7: [null], // Se añade valida_s7
        
         p7_1_a:[''],
          p7_1_b:[''],
          p7_1_c:[''],
          p7_1_d:[''],
          p7_1_e:[''],
          p7_1_e_detalle:[''],
          // p7_2_a:[''],
          // p7_2_b:[''],
          // p7_2_c:[''],
          // p7_2_d:[''],
          p7_2: [null, Validators.required],
          p7_2_d_detalle: [{ value: '', disabled: true }],

          p7_2_1a:[''],
          p7_2_1b:[''],
          p7_2_1c:[''],
          p7_2_1d:[''],
          p7_2_1: [''],
          p7_2_1d_detalle:[''],
          p7_2_2:[''],
          p7_2_3:[''],
          p7_3_a:[''],
          p7_3_b:[''],
          p7_3_c:[''],
          p7_3_d:[''],
          p7_3_e:[''],
          p7_3_e_detalle:[''],

          // p7_4_a:[''],
          // p7_4_b:[''],
          // p7_4_c:[''],
          // p7_4_d:[''],
          // p7_4_e:[''],

          p7_4: [null, Validators.required],
          p7_4_e_detalle:[''],

          // p7_5_a:[''],
          // p7_5_b:[''],
          // p7_5_c:[''],
          // p7_5_d:[''],
          //p7_5_e:[''],

          p7_5: [null, Validators.required],
          p7_5_e_detalle:[''],
          p7_6_a:[''],
          p7_6_b:[''],
          p7_6_c:[''],
          p7_6_c_detalle:[''],
          p7_7_a:[''],
          p7_7_b:[''],
          p7_7_c:[''],
          p7_7_c_detalle:[''],
   

    
    });
  }








  private bindRadioOpensDetail(
  radioName: string,
  detailName: string,
  triggerValue: any = 'D',                // valor que habilita el detalle
  maxLen = 499,                           // valida longitud si quieres
  clearOnDisable = true                   // limpia cuando se deshabilita
): void {
  const radio  = this.ficha7Form.get(radioName);
  const detail = this.ficha7Form.get(detailName);
  if (!radio || !detail) return;

  const apply = (val: any) => {
    const active = val === triggerValue;

    if (active) {
      // Habilita y AGREGA required (y maxLength si quieres)
      detail.enable({ emitEvent: false });
      const validators = [Validators.required];
      if (maxLen) validators.push(Validators.maxLength(maxLen));
      detail.setValidators(validators);
    } else {
      // Deshabilita y QUITA required (y demás)
      if (clearOnDisable) detail.reset('', { emitEvent: false });
      detail.clearValidators();
      detail.disable({ emitEvent: false });
    }
    detail.updateValueAndValidity({ emitEvent: false });
  };

  // Aplica al inicio y luego en cada cambio
  apply(radio.value);
  radio.valueChanges.pipe(startWith(radio.value), takeUntil(this.destroy$)).subscribe(apply);
}

  ngOnInit(): void {
    this.setupAllFormListeners();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['datosFicha7'] && changes['datosFicha7'].currentValue) {
      this.populateForm(changes['datosFicha7'].currentValue);
    }
    if (changes['activarAutosave']?.currentValue === true && !this.ficha7Form.pristine) {
      this.autosaveSilencioso();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public guardarSeccion7(): void {
    this.guardarDatos('C');
  }

  public guardarSeccion7Incompleta(): void {
    this.guardarDatos('I');
  }

  public validarSeccion(): void {
    const estado = this.ficha7Form.get('estado_s7')?.value;
    if (!this.idFicha) {
      Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
      return;
    }
    if (estado !== 'C') {
      Swal.fire('Validación no permitida', 'La sección 7 debe estar guardada como "Completa" para poder validarla.', 'warning');
      return;
    }
    const payload = { idFichas7: this.ficha7Form.get('idFichas7')?.value, valida_s7: '1' };
    this.fichaService.validarFichaSeccion7(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.ficha7Form.get('valida_s7')?.setValue('1');
        this.seccionValidada.emit();
        Swal.fire({ icon: 'success', title: 'Sección 7 Validada', showConfirmButton: false, timer: 2000 });
      },
      error: (err) => {
        console.error('Error al validar la sección 7:', err);
        Swal.fire('Error', 'No se pudo validar la sección 7.', 'error');
      }
    });
  }

  // =================================================
  // === MÉTODOS PRIVADOS DE CONFIGURACIÓN Y LÓGICA ===
  // =================================================

  private populateForm(data: any): void {
    if (!data) return;
    this.ficha7Form.patchValue(data);
    this.idFicha = this.ficha7Form.get('idFicha')?.value;
  }
  
  private setupAllFormListeners(): void {
    this.bindRadioOpensDetail('p7_2', 'p7_2_d_detalle', 'D', 499, true); 
    this.bindRadioOpensDetail('p7_4', 'p7_4_e_detalle', 'E', 499, true);
    this.bindRadioOpensDetail('p7_5', 'p7_5_e_detalle', 'E', 499, true);

    this.vincularCheckboxConDetalle('p7_1_e', 'p7_1_e_detalle');
    this.vincularCheckboxConDetalle('p7_2_d', 'p7_2_d_detalle');
    this.vincularCheckboxConDetalle('p7_2_1d', 'p7_2_1d_detalle');
    this.vincularCheckboxConDetalle('p7_4_e', 'p7_4_e_detalle');
    this.vincularCheckboxConDetalle('p7_5_e', 'p7_5_e_detalle');
    this.vincularCheckboxConDetalle('p7_6_c', 'p7_6_c_detalle');
    this.vincularCheckboxConDetalle('p7_1_e', 'p7_1_e_detalle');
    this.vincularCheckboxConDetalle('p7_7_c', 'p7_7_c_detalle');
      this.vincularCheckboxConDetalle('p7_3_e', 'p7_3_e_detalle');

    //    this.setupCheckboxDependency('p7_1_d', 'p7_1_a', 'S');
    // this.setupCheckboxDependency('p7_1_d', 'p7_1_b', 'S');
    // this.setupCheckboxDependency('p7_1_d', 'p7_1_c', 'S');
    // this.setupCheckboxDependency('p7_1_d', 'p7_1_e', 'S');
    // this.controlarCampoDetalle106('p7_1_e', 'p7_1_e_detalle', 'S');

    // this.controlarCampoDetalle106('p7_2_d', 'p7_2_d_detalle', 'S');

    // this.setupCheckboxDependency('p7_2_1c', 'p7_2_1a', 'S');
    // this.setupCheckboxDependency('p7_2_1c', 'p7_2_1b', 'S');
    // this.setupCheckboxDependency('p7_2_1c', 'p7_2_1d', 'S');
   // this.controlarCampoDetalle106('p7_2_1d', 'p7_2_1d_detalle', 'S');


    this.setupCheckboxDependencyxx('p7_2_2', 'p7_2_3', 'N');
    this.setupCheckboxDependencyxx('p7_2_2', 'p7_3_a', 'N');
    this.setupCheckboxDependencyxx('p7_2_2', 'p7_3_b', 'N');
    this.setupCheckboxDependencyxx('p7_2_2', 'p7_3_c', 'N');
    this.setupCheckboxDependencyxx('p7_2_2', 'p7_3_d', 'N');
    this.controlarCampoDetalle106('p7_2_2', 'p7_3_e', 'S');


    this.setupCheckboxDependencyxx('p7_3_d', 'p7_3_a', 'S');
    this.setupCheckboxDependencyxx('p7_3_d', 'p7_3_b', 'S');
    this.setupCheckboxDependencyxx('p7_3_d', 'p7_3_c', 'S');
    this.setupCheckboxDependencyxx('p7_3_d', 'p7_3_e', 'S');
    //this.controlarCampoDetalle106('p7_3_e', 'p7_3_e_detalle', 'S');


  //   this.controlarCampoDetalle106('p7_2_2', 'p7_4_a', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_4_b', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_4_c', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_4_d', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_4_e', 'N');
  //  // this.controlarCampoDetalle106('p7_4_e', 'p7_4_e_detalle', 'S');

  //   this.controlarCampoDetalle106('p7_2_2', 'p7_5_a', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_5_b', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_5_c', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_5_d', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_5_e', 'N');
  //   //this.controlarCampoDetalle106('p7_5_e', 'p7_5_e_detalle', 'S');

  //   this.controlarCampoDetalle106('p7_2_2', 'p7_6_a', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_6_b', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_6_c', 'N');
  //   //this.controlarCampoDetalle106('p7_6_c', 'p7_6_c_detalle', 'S');

  //   this.controlarCampoDetalle106('p7_2_2', 'p7_7_a', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_7_b', 'N');
  //   this.controlarCampoDetalle106('p7_2_2', 'p7_7_c', 'N');
   // this.controlarCampoDetalle106('p7_7_c', 'p7_7_c_detalle', 'S');

  
  }

  private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
    if (estado === 'C') {
      
        if (this.ficha7Form.invalid) {
            this.ficha7Form.markAllAsTouched();
            this.verificarCamposInvalidos();
            Swal.fire('Formulario Inválido', 'Por favor, complete todos los campos requeridos.', 'warning');
            return;
        }
    }

    Swal.fire({
      title: 'Guardando...', text: 'Por favor espere',
      backdrop: `rgba(0,0,0,0.5)`, allowOutsideClick: false,
      showConfirmButton: false,
      willOpen: () => { Swal.showLoading(); }
    });

    const seccionData = this.prepareSaveData(estado);

    try {
      const respuesta = await lastValueFrom(
        this.fichaService.guardarFichaSeccion7(seccionData).pipe(takeUntil(this.destroy$))
      );
      Swal.fire({
        icon: 'success',
        title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
        showConfirmButton: true,
      });
      this.onGuardar.emit();
      this.onEstadoActualizado.emit(seccionData.estado_s7);
      this.ficha7Form.markAsPristine();
    } catch (err) {
      console.error('Error al guardar sección 7:', err);
      Swal.fire('Error', 'No se pudo guardar la Sección 7.', 'error');
    }
  }

  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha7Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s7 = estado;
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }

  private autosaveSilencioso(): void {
    if (!this.idFicha || this.ficha7Form.pristine) return;
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion7(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.onEstadoActualizado.emit('I');
        this.ficha7Form.markAsPristine();
        console.log('Autosave sección 7 exitoso.');
      },
      error: (err) => console.error('Error en autosave de sección 7:', err)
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
  
  
  private verificarCamposInvalidos(): void {
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO ---');
    Object.keys(this.ficha7Form.controls).forEach(nombreControl => {
      const control = this.ficha7Form.get(nombreControl);
      if (control && control.invalid) {
        console.log(
          `❌ Campo Inválido: '%c${nombreControl}'`, // Nombre del control en color
          'color: red; font-weight: bold;', 
          {
            valor: control.value,
            estado: control.status,
            errores: control.errors // El objeto que te dice QUÉ validador falló
          }
        );
      }
    });
    console.warn('--- FIN DE VERIFICACIÓN ---');
  }

  public tieneRolEspecialista(): boolean {
    return this.authService.getRoles().includes('ESPECIALISTA');
  }




  
    limitarDigitosTextarea(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value;
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength);
    }
  }


   validarLongitudMaxima(controlName: string, maxLength: number): void {
    const control = this.ficha7Form.get(controlName);
    if (control) {
      const valor = control.value;
      if (valor && valor.length > maxLength) {
        control.setValue(valor.slice(0, maxLength));
      }
    }
  }




   private controlarCampoDetalle106(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
    this.ficha7Form.get(radioControlName)?.valueChanges.subscribe(value => {
      const detalleControl = this.ficha7Form.get(detalleControlName);
      if (value !== habilitarValor) {
        detalleControl?.reset();
        detalleControl?.disable();
      } else {
        detalleControl?.enable();
      }
    });
  }

 
 private vincularCheckboxConDetalle(checkboxName: string, detalleName: string): void {
    const checkboxControl = this.ficha7Form.get(checkboxName);
    const detalleControl = this.ficha7Form.get(detalleName);

    if (!checkboxControl || !detalleControl) {
        console.warn(`Dependencia no encontrada: ${checkboxName} -> ${detalleName}`);
        return;
    }

    checkboxControl.valueChanges.pipe(
        startWith(checkboxControl.value), // Se ejecuta al inicio para establecer el estado correcto
        takeUntil(this.destroy$)
    ).subscribe(isChecked => {
        if (isChecked) {
            detalleControl.enable({ emitEvent: false });
            detalleControl.setValidators([Validators.required, Validators.maxLength(1000)]);
        } else {
            detalleControl.disable({ emitEvent: false });
            detalleControl.clearValidators();
            detalleControl.reset(null, { emitEvent: false });
        }
        detalleControl.updateValueAndValidity({ emitEvent: false });
    });
  }

//////////////////////
  limitLengthAndValue(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    if (value.length > 4) {
      input.value = value.slice(0, 4);
      this.ficha7Form.get(controlName)?.setValue(input.value);
      return;
    }
    const numericValue = parseInt(value);
    if (numericValue <= 0) {
      input.value = '';
      this.ficha7Form.get(controlName)?.setValue(null);
    }
  }
  onNumberKeyDown(event: KeyboardEvent) {
    // Permitir solo teclas numéricas y comandos especiales
    const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (!/[0-9]/.test(event.key) && !allowedKeys.includes(event.key)) {
      event.preventDefault();
    }
  }


  
  private setupCheckboxDependencyxx(
    controlPrincipal: string,
    controlDependiente: string,
    valorActivador: any = 'S'
  ): void {
    // Excepción explícita para p7_3_e que está gestionado por controlarCampoDetalle106


    const principalControl = this.ficha7Form.get(controlPrincipal);
    const dependienteControl = this.ficha7Form.get(controlDependiente);

    if (!principalControl || !dependienteControl) return;

    principalControl.valueChanges.subscribe(value => {
      if (dependienteControl.disabled && !this.isControlManagedByUs(controlDependiente)) {
        return;
      }

      if (this.areValuesEqual(value, valorActivador)) {
        this.registerManagedControl(controlDependiente);
        dependienteControl.disable({emitEvent: false});
        dependienteControl.reset(undefined, {emitEvent: false});
      } else {
        this.unregisterManagedControl(controlDependiente);
        dependienteControl.enable({emitEvent: false});
      }
    });

    // Estado inicial
    if (this.areValuesEqual(principalControl.value, valorActivador)) {
      if (!dependienteControl.disabled || this.isControlManagedByUs(controlDependiente)) {
        this.registerManagedControl(controlDependiente);
        dependienteControl.disable({emitEvent: false});
        dependienteControl.reset(undefined, {emitEvent: false});
      }
    }
  }

  /**
   * Función optimizada para comparar valores de formulario
   */
  private areValuesEqual(a: any, b: any): boolean {
    // Comparación directa para la mayoría de casos (incluye strings 'S', 'N')
    return a === b;
  }

// Sistema de gestión de controles (se mantiene igual)
  private managedControls = new Set<string>();

  private isControlManagedByUs(controlName: string): boolean {
    return this.managedControls.has(controlName);
  }

  private registerManagedControl(controlName: string): void {
    this.managedControls.add(controlName);
  }

  private unregisterManagedControl(controlName: string): void {
    this.managedControls.delete(controlName);
  }

  
// private setupCheckboxDependency(
//   controlPrincipal: string,
//   controlDependiente: string,
//   valorActivador: any = 'S'
// ): void {
//   this.ficha7Form.get(controlPrincipal)?.valueChanges.subscribe(value => {
//     const dependiente = this.ficha7Form.get(controlDependiente);
//     if (value === valorActivador) {
//       dependiente?.disable();
//       dependiente?.reset();
//     } else {
//       dependiente?.enable();
//     }
//   });

//   // Lógica de inicialización
//   const valorActual = this.ficha7Form.get(controlPrincipal)?.value;
//   const dependiente = this.ficha7Form.get(controlDependiente);
//   if (valorActual === valorActivador) {
//     dependiente?.disable();
//     dependiente?.reset();
//   } else {
//     dependiente?.enable();
//   }
// }


}