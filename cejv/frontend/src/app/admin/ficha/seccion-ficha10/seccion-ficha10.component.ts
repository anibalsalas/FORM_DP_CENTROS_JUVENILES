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
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';

// --- Servicios ---
import { FichaService } from '../../../services/ficha.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-seccion-ficha10',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatCheckboxModule, MatDatepickerModule,
    MatNativeDateModule, MatIconModule, MatDialogModule, MatSnackBarModule
  ],
  templateUrl: './seccion-ficha10.component.html'
})
export class SeccionFicha10Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha10: any;
  @Input() activarAutosave!: boolean;
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();
  @Output() seccionValidada = new EventEmitter<void>();

  // --- Propiedades Públicas ---
  ficha10Form: FormGroup;

  // --- Propiedades Privadas ---
  private idFicha: number | null = null;
  private destroy$ = new Subject<void>();
  private readonly fb = inject(FormBuilder);
  private readonly fichaService = inject(FichaService);
  private readonly authService = inject(AuthService);

  constructor() {
    this.ficha10Form = this.fb.group({
      idFicha: [null],
      idFichas10: [null], 
      usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
      estado_s10: [''], usuValida: [''], fchValida: [null], valida_s10: [null],
     
      p10_1:['', Validators.required],
      p10_2_a:[''],
      p10_2_b:[''],
      p10_2_c:[''],
      p10_2_d:[''],
      p10_2_e:[''],
      p10_2_e_detalle:[''],
      p10_3:['', Validators.required],
      p10_4_1:[''],
      p10_4_2:[''],
      p10_4_3:[''],
      p10_4_4:[''],
      p10_4_5:[''],
      p10_4_6:[''],
      p10_4_7:[''],
      p10_4_8:[''],
      p10_4_9:[''],
      p10_4_10:['']


    });
  }

  // =================================================
  // === CICLOS DE VIDA DE ANGULAR 
  // =================================================
private inicializarEstadosDisabled(): void {
  // 10.2
  ['p10_2_a','p10_2_b','p10_2_c','p10_2_d','p10_2_e'].forEach(ctrl => {
    this._habilitarSegunValor('p10_1', ctrl, 'S');
  });
  // 10.2_e_detalle depende de p10_2_e
  this._habilitarSegunValor('p10_2_e','p10_2_e_detalle','S');
  // 10.3
  this._habilitarSegunValor('p10_1','p10_3','S');
  // 10.4 depende de p10_3
  for(let i=1; i<=10; i++) {
    this._habilitarSegunValor('p10_3', `p10_4_${i}`, 'S');
  }
}

// Método de utilidad (DRY)
private _habilitarSegunValor(radio: string, detalle: string, habilitarValor: string): void {
  const valorRadio = this.ficha10Form.get(radio)?.value;
  const detalleCtrl = this.ficha10Form.get(detalle);
  if (detalleCtrl) {
    if (valorRadio !== habilitarValor) {
      detalleCtrl.reset();
      detalleCtrl.disable({ emitEvent: false });
    } else {
      detalleCtrl.enable({ emitEvent: false });
    }
  }
}

  ngOnInit(): void {
    this.setupAllFormListeners();
    this.inicializarEstadosDisabled();

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['datosFicha10'] && changes['datosFicha10'].currentValue) {
      this.populateForm(changes['datosFicha10'].currentValue);
    }
    if (changes['activarAutosave']?.currentValue === true && !this.ficha10Form.pristine) {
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

  public guardarSeccion10(): void {
    this.guardarDatos('C');
  }

  public guardarSeccion10Incompleta(): void {
    this.guardarDatos('I');
  }

  public validarSeccion(): void {
    const estado = this.ficha10Form.get('estado_s10')?.value;
    if (!this.idFicha) {
      Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
      return;
    }
    if (estado !== 'C') {
      Swal.fire('Validación no permitida', 'La sección 10 debe estar guardada como "Completa" para poder validarla.', 'warning');
      return;
    }
    const payload = { idFichas10: this.ficha10Form.get('idFichas10')?.value, valida_s10: '1' };
    this.fichaService.validarFichaSeccion10(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.ficha10Form.get('valida_s10')?.setValue('1');
        this.seccionValidada.emit();
        Swal.fire({ icon: 'success', title: 'Sección 10 Validada', showConfirmButton: false, timer: 2000 });
      },
      error: (err) => {
        console.error('Error al validar la sección 10:', err);
        Swal.fire('Error', 'No se pudo validar la sección 10.', 'error');
      }
    });
  }

  // =================================================
  // === MÉTODOS PRIVADOS DE CONFIGURACIÓN Y LÓGICA ===
  // =================================================


  private populateForm(data: any): void {
      if (!data) return;
      this.ficha10Form.patchValue(data);
      this.idFicha = this.ficha10Form.get('idFicha')?.value;
      this.inicializarEstadosDisabled();
}
  
  private setupAllFormListeners(): void {
          this.controlarCampoDetalle106('p10_1', 'p10_2_a', 'S');
        this.controlarCampoDetalle106('p10_1', 'p10_2_b', 'S');
        this.controlarCampoDetalle106('p10_1', 'p10_2_c', 'S');
        this.controlarCampoDetalle106('p10_1', 'p10_2_d', 'S');
        this.controlarCampoDetalle106('p10_1', 'p10_2_e', 'S');

        this.controlarCampoDetalle106('p10_1', 'p10_3', 'S');

        this.controlarCampoDetalle106('p10_2_e', 'p10_2_e_detalle', 'S');

        this.controlarCampoDetalle106('p10_3', 'p10_4_1', 'S');
        this.controlarCampoDetalle106('p10_3', 'p10_4_2', 'S');
        this.controlarCampoDetalle106('p10_3', 'p10_4_3', 'S');
        this.controlarCampoDetalle106('p10_3', 'p10_4_4', 'S');
        this.controlarCampoDetalle106('p10_3', 'p10_4_5', 'S');
        this.controlarCampoDetalle106('p10_3', 'p10_4_6', 'S');
        this.controlarCampoDetalle106('p10_3', 'p10_4_7', 'S');
        this.controlarCampoDetalle106('p10_3', 'p10_4_8', 'S');
        this.controlarCampoDetalle106('p10_3', 'p10_4_9', 'S');
        this.controlarCampoDetalle106('p10_3', 'p10_4_10', 'S');
  }

  private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
    if (estado === 'C' && this.ficha10Form.invalid) {
      this.ficha10Form.markAllAsTouched();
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

    try {
      const respuesta = await lastValueFrom(
        this.fichaService.guardarFichaSeccion10(seccionData).pipe(takeUntil(this.destroy$))
      );
      Swal.fire({
        icon: 'success',
        title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
        showConfirmButton: true,
      });
      this.onGuardar.emit();
      this.onEstadoActualizado.emit(seccionData.estado_s10);
      this.ficha10Form.markAsPristine();
    } catch (err) {
      console.error('Error al guardar sección 10:', err);
      Swal.fire('Error', 'No se pudo guardar la Sección 10.', 'error');
    }
  }

  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha10Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s10 = estado;
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }

  private autosaveSilencioso(): void {
    if (!this.idFicha || this.ficha10Form.pristine) return;
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion10(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.onEstadoActualizado.emit('I');
        this.ficha10Form.markAsPristine();
        console.log('Autosave sección 10 exitoso.');
      },
      error: (err) => console.error('Error en autosave de sección 10:', err)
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

  private verificarCamposInvalidos(): void {
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO (S10) ---');
    Object.keys(this.ficha10Form.controls).forEach(nombreControl => {
      const control = this.ficha10Form.get(nombreControl);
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


    private controlarCampoDetalle106(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
    this.ficha10Form.get(radioControlName)?.valueChanges.subscribe(value => {
      const detalleControl = this.ficha10Form.get(detalleControlName);
      if (value !== habilitarValor) {
        detalleControl?.reset();
        detalleControl?.disable();
      } else {
        detalleControl?.enable();
      }
    });
  }


   validarLongitudMaxima(controlName: string, maxLength: number): void {
      const control = this.ficha10Form.get(controlName);
      if (control) {
        const valor = control.value;
        if (valor && valor.length > maxLength) {
          control.setValue(valor.slice(0, maxLength));
        }
      }
    }
}
