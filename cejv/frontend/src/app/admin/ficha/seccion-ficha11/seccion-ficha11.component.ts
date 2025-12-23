import { Component, EventEmitter, Output, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, inject, Renderer2 } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidatorFn, AsyncValidatorFn } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { lastValueFrom, merge, Subject } from 'rxjs';
import { takeUntil, startWith, debounceTime } from 'rxjs/operators';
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
import { MatSelectModule } from '@angular/material/select';
import { SubirArchivoComponent } from '../subir-archivo/subir-archivo.component';

@Component({
  selector: 'app-seccion-ficha11',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatCheckboxModule, MatDatepickerModule,
    MatNativeDateModule, MatIconModule, MatDialogModule, MatSnackBarModule,  MatSelectModule, SubirArchivoComponent
  ],
  templateUrl: './seccion-ficha11.component.html'
})
export class SeccionFicha11Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha11: any;
  @Input() activarAutosave!: boolean;
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();
  @Output() seccionValidada = new EventEmitter<void>();

  @Input('totalFicha1FromS1') totalFicha1FromS1: number | null = null;
  private _maxGuardAttached = false;

  // --- Propiedades Públicas ---
  ficha11Form: FormGroup;

  // --- Propiedades Privadas ---
  private idFicha: number | null = null;
  private destroy$ = new Subject<void>();
  private readonly fb = inject(FormBuilder);
  private readonly fichaService = inject(FichaService);
  private readonly authService = inject(AuthService);

  private readonly SECTION_ID = 'div_completo';
  // cache de validadores originales para restaurar
  private sectionValidators = new Map<string, { v: ValidatorFn | null; av: AsyncValidatorFn | null }>();

  totalFicha1: number = 0; // ←  p1_1_total_tota

  constructor(private renderer: Renderer2) {
  //constructor() {
    this.ficha11Form = this.fb.group({
      idFicha: [null],
      idFichas11: [null], 
      usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
      estado_s11: [''], usuValida: [''], fchValida: [null], valida_s11: [null],
    
      p11_1: ['', Validators.required],
  
      p11_1_1_ninio: [null],
      p11_1_2_ninia: [null],
      p11_1_3a: [''],
      p11_1_3b: [''],
      p11_1_3c: [''],
      p11_1_3d: [''],
      p11_1_3e: [''],
      p11_1_3f: [''],
      p11_1_3g: [''],
      p11_1_3g_detalle: [''],

      
      p11_10_total: [{ value: 0, readonly: true }],

      p11_2: ['', Validators.required],
      p11_2_1: [''],
      p11_3: ['', Validators.required],
      p11_3_1: [''],
      p11_3_2: [''],
      p11_4: ['', Validators.required],
      p11_4_1: [''],
      p11_4_2: [''],
      p11_4_3: [''],
      p11_4_3_1detalle: [''],
      p11_5: ['', Validators.required],
      p11_5_1detallar: [''],
      p11_6a: [''],
      p11_6b: [''],
      p11_6c: [''],
      p11_6d: [''],
      p11_6d_detalle: [''],
      p11_6e: [''],
      p11_7: ['', Validators.required],
      p11_8: [''],
      p11_9: [''],
      p11_9_1: [''],
      p11_10_1_14: [null],
      p11_10_1_15: [''],
      p11_10_1_16: [''],
      p11_10_1_17: [''],
      p11_10_1_18: [''],
      p11_10_1_19: [''],
      p11_10_1_20: [''],
      p11_10_1_21: [''],
      p11_10_1_22: [''],
      p11_10_1_23: [''],
      p11_10_1_24: [''],
      p11_10_1_25: [''],
      p11_10_1_26: [''],
      p11_10_1_27: [''],
      p11_10_2_14: [''],
      p11_10_2_15: [''],
      p11_10_2_16: [''],
      p11_10_2_17: [''],
      p11_10_2_18: [''],
      p11_10_2_19: [''],
      p11_10_2_20: [''],
      p11_10_2_21: [''],
      p11_10_2_22: [''],
      p11_10_2_23: [''],
      p11_10_2_24: [''],
      p11_10_2_25: [''],
      p11_10_2_26: [''],
      p11_10_2_27: [''],
      comentario_final: [''],
      declaracion: ['']

    });
  }



  ngOnInit(): void {
    this.setupAllFormListeners();


    const val = this.ficha11Form.get('p11_1')?.value;
    this.applySectionState(val === 'N');

    // Reaccionar a cambios en la pregunta 11.1
    this.ficha11Form.get('p11_1')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((value: 'S' | 'N') => {
        this.applySectionState(value === 'N');
      });

  }

  // ngOnChanges(changes: SimpleChanges): void {
  //   if (changes['datosFicha11'] && changes['datosFicha11'].currentValue) {
  //     this.populateForm(changes['datosFicha11'].currentValue);
  //   }
  //   if (changes['activarAutosave']?.currentValue === true && !this.ficha11Form.pristine) {
  //     this.autosaveSilencioso();
  //   }
  // }


// ngOnChanges(changes: SimpleChanges): void {
//   if (changes['datosFicha11']?.currentValue) {
//     this.populateForm(changes['datosFicha11'].currentValue);
//   }

//   // ← usa el total heredado de S1
//   if (changes['totalFicha1FromS1']) {
//     this.totalFicha1 = Number(changes['totalFicha1FromS1'].currentValue ?? 0);

//     if (!this._maxGuardAttached) {
//       this.setMaxFromTotalFicha1('p11_10_total');
//       this._maxGuardAttached = true;
//     } else {
//       this.ficha11Form.get('p11_10_total')?.updateValueAndValidity({ emitEvent: false });
//     }
//   }

//   if (changes['activarAutosave']?.currentValue === true && !this.ficha11Form.pristine) {
//     this.autosaveSilencioso();
//   }
// }


ngOnChanges(changes: SimpleChanges): void {
  if (changes['datosFicha11']?.currentValue) {
    this.populateForm(changes['datosFicha11'].currentValue);
  }

  if (changes['activarAutosave']?.currentValue === true && !this.ficha11Form.pristine) {
    this.autosaveSilencioso();
  }

  // ✅ reaccionar al nuevo input
  if (changes['totalFicha1FromS1']) {
    this.totalFicha1 = Number(this.totalFicha1FromS1 ?? 0);
    if (!this._maxGuardAttached) {
      this.setMaxFromTotalFicha1('p11_10_total');
      this._maxGuardAttached = true;
    } else {
      this.ficha11Form.get('p11_10_total')?.updateValueAndValidity({ emitEvent: false });
    }
  }
}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }




   /**
   * Deshabilita/Habilita todos los controles dentro de #div_completo,
   * removiendo/restaurando validadores y atributos HTML 'required' según corresponda.
   */
  private applySectionState(disable: boolean): void {
    const container = document.getElementById(this.SECTION_ID);
    if (!container) return;

    // Toma todos los elementos que tengan formControlName dentro del contenedor
    const controlHosts = Array.from(container.querySelectorAll<HTMLElement>('[formcontrolname]'));

    controlHosts.forEach(hostEl => {
      const name = hostEl.getAttribute('formcontrolname');
      if (!name) return;

      const control = this.ficha11Form.get(name);
      if (!control) return;

      if (disable) {
        this.disableControlAndStripRequired(control, name);
        // Refuerza a nivel DOM (nativos internos del control)
        this.stripDomRequiredAndDisable(hostEl, true);
      } else {
        this.enableControlAndRestoreValidators(control, name);
        this.stripDomRequiredAndDisable(hostEl, false);
      }
    });
  }

  /** Deshabilita control y quita validadores (incluye required) guardando los originales. */
  private disableControlAndStripRequired(control: AbstractControl, key: string): void {
    // cachear validadores solo la primera vez
    if (!this.sectionValidators.has(key)) {
      this.sectionValidators.set(key, {
        v: control.validator || null,
        av: control.asyncValidator || null
      });
    }
    // quitar validadores y deshabilitar
     control.reset(null, { emitEvent: false }); 
    control.clearValidators();
    control.clearAsyncValidators();
    control.updateValueAndValidity({ emitEvent: false });
     control.disable({ emitEvent: false });    
  }

  /** Habilita control y restaura validadores originales desde cache. */
  private enableControlAndRestoreValidators(control: AbstractControl, key: string): void {
    control.enable({ emitEvent: false });
    const cached = this.sectionValidators.get(key);
    if (cached) {
      control.setValidators(cached.v);
      control.setAsyncValidators(cached.av);
    }
    control.updateValueAndValidity({ emitEvent: false });
  }

  /**
   * Refuerzo DOM: quita/coloca 'required' y 'disabled' en inputs/textarea/select
   * dentro del host del control (útil para evitar validación nativa HTML5).
   */
  private stripDomRequiredAndDisable(hostEl: HTMLElement, disable: boolean): void {
    // Host (por si es mat-input) + descendientes nativos
    const natives = new Set<HTMLElement>([
      hostEl,
      ...Array.from(hostEl.querySelectorAll<HTMLElement>('input, textarea, select'))
    ]);

    natives.forEach(el => {
      if (disable) {
        // remove required y set disabled
        if (el.hasAttribute('required')) el.removeAttribute('required');
        this.renderer.setProperty(el, 'disabled', true);
        this.renderer.setAttribute(el, 'aria-disabled', 'true');
      } else {
        // volver a habilitar (el required real lo controla Angular via validators)
        this.renderer.setProperty(el, 'disabled', false);
        this.renderer.removeAttribute(el, 'aria-disabled');
        // no reponemos 'required' aquí: los validators restaurados controlan el required de forma segura
      }
    });
  }

  // =================================================
  // === MÉTODOS PÚBLICOS (ACCIONES DE USUARIO) ===
  // =================================================

  public guardarSeccion11(): void {
    this.guardarDatos('C');
  }

  public guardarSeccion11Incompleta(): void {
    this.guardarDatos('I');
  }

  public validarSeccion(): void {
    const estado = this.ficha11Form.get('estado_s11')?.value;
    if (!this.idFicha) {
      Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
      return;
    }
    if (estado !== 'C') {
      Swal.fire('Validación no permitida', 'La sección 11 debe estar guardada como "Completa" para poder validarla.', 'warning');
      return;
    }
    const payload = { idFichas11: this.ficha11Form.get('idFichas11')?.value, valida_s11: '1' };
    this.fichaService.validarFichaSeccion11(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.ficha11Form.get('valida_s11')?.setValue('1');
        this.seccionValidada.emit();
        Swal.fire({ icon: 'success', title: 'Sección 11 Validada', showConfirmButton: false, timer: 2000 });
      },
      error: (err) => {
        console.error('Error al validar la sección 11:', err);
        Swal.fire('Error', 'No se pudo validar la sección 11.', 'error');
      }
    });
  }

  // =================================================
  // === MÉTODOS PRIVADOS DE CONFIGURACIÓN Y LÓGICA ===
  // =================================================

  private populateForm(data: any): void {
    if (!data) return;
    this.ficha11Form.patchValue(data);
    this.idFicha = this.ficha11Form.get('idFicha')?.value;
     this.initFicha1TotalGuard();
  }
  

private initFicha1TotalGuard(): void {
  // Ya NO pegamos al backend. Si no hay input, deja total en 0.
  this.totalFicha1 = Number(this.totalFicha1FromS1 ?? 0);
  if (!this._maxGuardAttached) {
    this.setMaxFromTotalFicha1('p11_10_total');
    this._maxGuardAttached = true;
  } else {
    this.ficha11Form.get('p11_10_total')?.updateValueAndValidity({ emitEvent: false });
  }
}

  


///////////////////////////////////////////////////////////////////////////////////////////////////////////////

private linkSumToTotal(sources: string[], target: string): void {
  const targetCtrl = this.ficha11Form.get(target);
  if (!targetCtrl) return;

  const getNum = (v: any) => Number(v ?? 0);

  const recalc = () => {
    const total = sources.reduce((acc, name) => {
      const c = this.ficha11Form.get(name);
      return acc + getNum(c?.value);
    }, 0);
    targetCtrl.setValue(total, { emitEvent: true });
  };

  // Suscríbete a cambios de valor y de estado (por si deshabilitan/limpian con emitEvent:false)
  const observables = sources
    .map(n => this.ficha11Form.get(n))
    .filter((c): c is AbstractControl => !!c)
    .map(c => merge(c.valueChanges, c.statusChanges));

  merge(...observables)
    .pipe(startWith(null), takeUntil(this.destroy$))
    .subscribe(recalc);
}

/** Configura la suma específica de 8.4.3 (los 10 campos de “Cantidad de adolescente”) */
private configurarTotalA(): void {
  this.linkSumToTotal([
    'p11_10_1_14','p11_10_1_15','p11_10_1_16','p11_10_1_17','p11_10_1_18','p11_10_1_19','p11_10_1_20','p11_10_1_21','p11_10_1_22','p11_10_1_23','p11_10_1_24','p11_10_1_25','p11_10_1_26','p11_10_1_27',
    'p11_10_2_14','p11_10_2_15','p11_10_2_16','p11_10_2_17','p11_10_2_18','p11_10_2_19','p11_10_2_20','p11_10_2_21','p11_10_2_22','p11_10_2_23','p11_10_2_24','p11_10_2_25','p11_10_2_26','p11_10_2_27'
  ], 'p11_10_total');
}



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
private setMaxFromTotalFicha1(ctrlName: string): void {
  const ctrl = this.ficha11Form.get(ctrlName);
  if (!ctrl) return;

  const validate = () => {
    const max = Number(this.totalFicha1 ?? 0);
    const val = Number(ctrl.value ?? 0);
    const errs = { ...(ctrl.errors || {}) };

    if (val > max) {
      errs['maxFromTotalFicha1'] = { max, actual: val };
      ctrl.setErrors(errs);
    } else {
      delete errs['maxFromTotalFicha1'];
      ctrl.setErrors(Object.keys(errs).length ? errs : null);
    }
  };

  // valida al inicio y en cada cambio del control
  validate();
  ctrl.valueChanges
    .pipe(startWith(ctrl.value), takeUntil(this.destroy$))
    .subscribe(() => validate());
}


/** Trae p1_1_total_total de Ficha1 y activa el guard sobre p8_4_1total_basica */
// private initFicha1TotalGuard(): void {
//   const id = this.ficha11Form.get('idFicha')?.value ?? this.idFicha;
//   if (!id) {
//     console.warn('[S11] initFicha1TotalGuard(): no hay idFicha aún.');
//     return;
//   }

//   this.fichaService.getFicha1(id)
//     .pipe(takeUntil(this.destroy$))
//     .subscribe(dto => {
//       this.totalFicha1 = Number(dto?.p1_1_total_total ?? 0);

//       // Engancha el validador SOLO una vez
//       if (!this._maxGuardAttached) {
//         this.setMaxFromTotalFicha1('p11_10_total');
//         this._maxGuardAttached = true;
//       } else {
//         // Si ya estaba enganchado, solo revalida con el nuevo max
//         this.ficha11Form.get('p11_10_total')?.updateValueAndValidity({ emitEvent: false });
//       }
//     });
// }      
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////


  private setupAllFormListeners(): void {
    
    this.configurarTotalA();

    this.controlarCampoDetalle1('p11_1_3g', 'p11_1_3g_detalle', 'S');

    this.controlarCampoDetalle106('p11_2', 'p11_2_1', 'S');
    this.controlarCampoDetalle106('p11_2', 'p11_3', 'N');


    this.controlarCampoDetalle106('p11_3', 'p11_3_1', 'N');
   // this.controlarCampoDetalle106('p11_3', 'p11_3_2', 'S');


    this.controlarCampoDetalle106('p11_3_2', 'p11_4', 'S');
     this.controlarCampoDetalle106('p11_3_2', 'p11_4_1', 'S');
      this.controlarCampoDetalle106('p11_3_2', 'p11_4_2', 'S');
       this.controlarCampoDetalle106('p11_3_2', 'p11_4_3', 'S');
        this.controlarCampoDetalle106('p11_3_2', 'p11_4_3_1detalle', 'S');
    //this.controlarCampoDetalle106('p11_3_2', 'p11_4', 'S');

    this.setupTextDependency('p11_4', ['p11_4_1', 'p11_4_3']);
    this.controlarSelectSegunValor('p11_4_1', 'p11_4_2', ['A', 'B', 'C', 'D']);
    this.controlarSelectSegunValor('p11_4_1', 'p11_4_3', ['A', 'B', 'C', 'D']);

    this.controlarHabilitacionPorValorN(['p11_3_2', 'p11_4_3', 'p11_4_1'], ['p11_5'], 'N', 'E');

    this.controlarCampoDetalle106('p11_4_3', 'p11_4_3_1detalle', 'S');

    this.controlarCampoDetalle106('p11_5', 'p11_5_1detallar', 'S');

    // this.controlarCampoDetalle106('p11_5', 'p11_6a', 'N');
    // this.controlarCampoDetalle106('p11_5', 'p11_6b', 'N');
    // this.controlarCampoDetalle106('p11_5', 'p11_6c', 'N');
    // this.controlarCampoDetalle106('p11_5', 'p11_6d', 'N');
    // this.controlarCampoDetalle106('p11_5', 'p11_6e', 'N');

    // this.setupCheckboxDependencyxx('p11_6e', 'p11_6a', 'S');
    // this.setupCheckboxDependencyxx('p11_6e', 'p11_6b', 'S');
    // this.setupCheckboxDependencyxx('p11_6e', 'p11_6c', 'S');
    // this.setupCheckboxDependencyxx('p11_6e', 'p11_6d', 'S');
    this.controlarCampoDetalle1('p11_6d', 'p11_6d_detalle', 'S');


    // this.controlarCampoDetalleDP('p11_5', 'p11_6a', 'S');
    // this.controlarCampoDetalleDP('p11_5', 'p11_6b', 'S');
    // this.controlarCampoDetalleDP('p11_5', 'p11_6c', 'S');
    // this.controlarCampoDetalleDP('p11_5', 'p11_6d', 'S');
    // this.controlarCampoDetalleDP('p11_5', 'p11_6e', 'S');

    // this.setupCheckboxDependencyDP('p11_6e', 'p11_6a', 'S');
    // this.setupCheckboxDependencyDP('p11_6e', 'p11_6b', 'S');
    // this.setupCheckboxDependencyDP('p11_6e', 'p11_6c', 'S');
    // this.setupCheckboxDependencyDP('p11_6e', 'p11_6d', 'S');


    this.controlarCampoDetalle106('p11_7', 'p11_8', 'S');
    this.controlarCampoDetalle106('p11_7', 'p11_9', 'S');

    this.controlarCampoDetalle106('p11_9', 'p11_9_1', 'S');

    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_14', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_15', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_16', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_17', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_18', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_19', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_20', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_21', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_22', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_23', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_24', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_25', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_26', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_1_27', 'N');

    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_14', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_15', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_16', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_17', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_18', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_19', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_20', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_21', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_22', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_23', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_24', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_25', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_26', 'N');
    // this.controlarCampoDetalle106('p11_7', 'p11_10_2_27', 'N');



    this.controlarCampoDetalle1('p11_1', 'p11_1_1_ninio', 'S');
    this.controlarCampoDetalle1('p11_1', 'p11_1_2_ninia', 'S');
    this.controlarCampoDetalle1('p11_1', 'p11_1_3a', 'S');
    this.controlarCampoDetalle1('p11_1', 'p11_1_3b', 'S');
    this.controlarCampoDetalle1('p11_1', 'p11_1_3c', 'S');
    this.controlarCampoDetalle1('p11_1', 'p11_1_3d', 'S');
    this.controlarCampoDetalle1('p11_1', 'p11_1_3e', 'S');
    this.controlarCampoDetalle1('p11_1', 'p11_1_3f', 'S');
    this.controlarCampoDetalle1('p11_1', 'p11_1_3g', 'S');

    this.controlarCampoDetalle106('p11_1', 'p11_2', 'S');
    this.controlarCampoDetalle106('p11_1', 'p11_7', 'S');

  }

  private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
    if (estado === 'C' && this.ficha11Form.invalid) {
      this.ficha11Form.markAllAsTouched();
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
        this.fichaService.guardarFichaSeccion11(seccionData).pipe(takeUntil(this.destroy$))
      );
      Swal.fire({
        icon: 'success',
        title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
        showConfirmButton: true,
      });
      this.onGuardar.emit();
      this.onEstadoActualizado.emit(seccionData.estado_s11);
      this.ficha11Form.markAsPristine();
    } catch (err) {
      console.error('Error al guardar sección 11:', err);
      Swal.fire('Error', 'No se pudo guardar la Sección 11.', 'error');
    }
  }

  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha11Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s11 = estado;
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }

  private autosaveSilencioso(): void {
    if (!this.idFicha || this.ficha11Form.pristine) return;
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion11(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.onEstadoActualizado.emit('I');
        this.ficha11Form.markAsPristine();
        console.log('Autosave sección 11 exitoso.');
      },
      error: (err) => console.error('Error en autosave de sección 11:', err)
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
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO ---');
    Object.keys(this.ficha11Form.controls).forEach(nombreControl => {
      const control = this.ficha11Form.get(nombreControl);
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
    const valor = input.value; // Obtener el valor actual del input
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength); // Truncar al máximo
    }
  }

  
//////////////////////
  limitLengthAndValue(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    if (value.length > 4) {
      input.value = value.slice(0, 4);
      this.ficha11Form.get(controlName)?.setValue(input.value);
      return;
    }
    const numericValue = parseInt(value);
    if (numericValue <= 0) {
      input.value = '';
      this.ficha11Form.get(controlName)?.setValue(null);
    }
  }
  onNumberKeyDown(event: KeyboardEvent) {
    // Permitir solo teclas numéricas y comandos especiales
    const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (!/[0-9]/.test(event.key) && !allowedKeys.includes(event.key)) {
      event.preventDefault();
    }
  }


  
   validarLongitudMaxima(controlName: string, maxLength: number): void {
    const control = this.ficha11Form.get(controlName);
    if (control) {
      const valor = control.value;
      if (valor && valor.length > maxLength) {
        control.setValue(valor.slice(0, maxLength));
      }
    }
  }


  
  limitLengthAndValueCero(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    value = value.replace(/[^0-9]/g, '').slice(0, 4);
    input.value = value;
    if (value === '') {
      this.ficha11Form.get(controlName)?.setValue(null);
    } else {
      const numericValue = parseInt(value, 10);
      this.ficha11Form.get(controlName)?.setValue(numericValue);
    }
  }






  /////////////////////
  
  private setupCheckboxDependencyDP(
    controlPrincipal: string,
    controlDependiente: string,
    valorActivador: any = 'S'
  ): void {
    const principal = this.ficha11Form.get(controlPrincipal);
    const dependiente = this.ficha11Form.get(controlDependiente);
    if (!principal || !dependiente) return;

    principal.valueChanges.pipe(startWith(principal.value)).subscribe(value => {
      if (value === valorActivador) {
        // Desactiva siempre y marca como deshabilitado por checkbox
        dependiente.disable({ emitEvent: false });
        dependiente.reset();
        (dependiente as any)['_disabledBy'] = 'checkbox';
      } else {
        // Solo habilita si fue deshabilitado por checkbox
        if (dependiente.disabled && (dependiente as any)['_disabledBy'] === 'checkbox') {
          dependiente.enable({ emitEvent: false });
          dependiente.reset();
          delete (dependiente as any)['_disabledBy'];
        }
      }
    });
  }

  private controlarCampoDetalleDP(
    radioControlName: string,
    detalleControlName: string,
    habilitarValor: string
  ): void {
    const radioControl = this.ficha11Form.get(radioControlName);
    const detalleControl = this.ficha11Form.get(detalleControlName);
    if (!radioControl || !detalleControl) return;

    const toggle = (value: any) => {
      if (value !== habilitarValor) {
        // Siempre desactiva y sobreescribe cualquier desactivación previa
        detalleControl.disable({ emitEvent: false });
        detalleControl.reset();
        (detalleControl as any)['_disabledBy'] = 'radio';
      } else {
        // Solo habilita si fue deshabilitado por radio
        if (detalleControl.disabled && (detalleControl as any)['_disabledBy'] === 'radio') {
          detalleControl.enable({ emitEvent: false });
          detalleControl.reset();
          delete (detalleControl as any)['_disabledBy'];
        }
      }
    };

    toggle(radioControl.value);
    radioControl.valueChanges.subscribe(toggle);
  }

  /////////////////

 private controlarCampoDetalle106(
  radioControlName: string,
  detalleControlName: string,
  habilitarValor: string
): void {
  const radioControl = this.ficha11Form.get(radioControlName);
  const detalleControl = this.ficha11Form.get(detalleControlName);
  if (!radioControl || !detalleControl) return;

  radioControl.valueChanges.pipe(
    startWith(radioControl.value), // Siempre sincronizado al iniciar
    takeUntil(this.destroy$)
  ).subscribe(value => {
    if (value === habilitarValor) {
      detalleControl.enable({ emitEvent: false });
    } else {
      detalleControl.reset({ value: null, disabled: true }, { emitEvent: false });
      detalleControl.disable({ emitEvent: false });
    }
  });
}

   private controlarCampoDetalle1(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
  const radioControl = this.ficha11Form.get(radioControlName);
  const detalleControl = this.ficha11Form.get(detalleControlName);
  if (!radioControl || !detalleControl) return;

  // Sincroniza al inicializar (este es el truco)
  if (radioControl.value !== habilitarValor) {
    detalleControl.reset();
    detalleControl.disable();
  } else {
    detalleControl.enable();
  }

  // Y luego escucha cambios
  radioControl.valueChanges.subscribe(value => {
    if (value !== habilitarValor) {
      detalleControl?.reset();
      detalleControl?.disable();
    } else {
      detalleControl?.enable();
    }
  });
}

  private controlarSelectSegunValor(
  checkboxName: string,
  selectName: string,
  valoresHabilitados: any[]
): void {
  const checkboxControl = this.ficha11Form.get(checkboxName);
  const selectControl = this.ficha11Form.get(selectName);
  if (!checkboxControl || !selectControl) return;

  checkboxControl.valueChanges.pipe(
    startWith(checkboxControl.value),
    takeUntil(this.destroy$)
  ).subscribe(value => {
    if (valoresHabilitados.includes(value)) {
      selectControl.enable({ emitEvent: false });
    } else {
      selectControl.reset({ value: null, disabled: true }, { emitEvent: false });
      selectControl.disable({ emitEvent: false });
    }
  });
}

  private setupCheckboxDependencyxx(
  controlPrincipal: string,
  controlDependiente: string,
  valorActivador: any = 'S'
): void {
  const principalControl = this.ficha11Form.get(controlPrincipal);
  const dependienteControl = this.ficha11Form.get(controlDependiente);
  if (!principalControl || !dependienteControl) return;

  principalControl.valueChanges.pipe(
    startWith(principalControl.value),
    takeUntil(this.destroy$)
  ).subscribe(value => {
    if (value === valorActivador) {
      dependienteControl.disable({ emitEvent: false });
      dependienteControl.reset(undefined, { emitEvent: false });
    } else {
      dependienteControl.enable({ emitEvent: false });
    }
  });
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




  private controlarHabilitacionPorValorN(
    controlesPrincipales: string[],
    controlesDependientes: string[],
    ...valoresHabilitadores: any[]
  ): void {
    const principales = controlesPrincipales
      .map(name => this.ficha11Form.get(name))
      .filter((c): c is AbstractControl => !!c);

    const dependientes = controlesDependientes
      .map(name => this.ficha11Form.get(name))
      .filter((c): c is AbstractControl => !!c);

    if (principales.length !== controlesPrincipales.length || dependientes.length !== controlesDependientes.length) {
      console.warn('Algunos controles no existen');
      return;
    }

    const actualizar = (): void => {
      const algunoCumpleCondicion = principales.some(ctrl =>
        valoresHabilitadores.includes(ctrl.value)
      );

      dependientes.forEach(dep => {
        if (algunoCumpleCondicion) {
          dep.enable({ emitEvent: false });
          // Asegurar valor inicial válido
          if (dep.value === null || dep.value === undefined) {
            dep.setValue('', { emitEvent: false });
          }
        } else {
          // Resetear con valor vacío y mantener estado
          dep.reset('', { emitEvent: false, onlySelf: true });
          dep.disable({ emitEvent: false });
        }
      });
    };

    // Escuchar cambios con merge y debounce
    merge(...principales.map(ctrl => ctrl.valueChanges))
      .pipe(debounceTime(50))
      .subscribe(actualizar);

    // Evaluación inicial
    actualizar();
  }


  private setupTextDependency(
  controlPrincipal: string,
  controlesDependientes: string[]
): void {
  const principalControl = this.ficha11Form.get(controlPrincipal);
  if (!principalControl) {
    console.warn(`El control principal '${controlPrincipal}' no existe`);
    return;
  }

  principalControl.valueChanges.pipe(
    startWith(principalControl.value),
    takeUntil(this.destroy$)
  ).subscribe(valor => {
    const hayTexto = typeof valor === 'string' && valor.trim().length > 0;
    controlesDependientes.forEach(dep => {
      const control = this.ficha11Form.get(dep);
      if (control) {
        if (hayTexto) {
          control.enable({ emitEvent: false });
        } else {
          control.reset({ value: null, disabled: true }, { emitEvent: false });
          control.disable({ emitEvent: false });
        }
      }
    });
  });
}


  //   private setupTextDependency(controlPrincipal: string, controlesDependientes: string[]): void {
  //   const principalControl = this.ficha11Form.get(controlPrincipal);

  //   if (!principalControl) {
  //     console.warn(`El control principal '${controlPrincipal}' no existe`);
  //     return;
  //   }

  //   const actualizarDependientes = (valor: any): void => {
  //     const hayTexto = typeof valor === 'string' && valor.trim().length > 0;

  //     controlesDependientes.forEach(dep => {
  //       const control = this.ficha11Form.get(dep);
  //       if (control) {
  //         if (hayTexto) {
  //           control.enable();
  //         } else {
  //           control.disable();
  //           control.reset();
  //         }
  //       }
  //     });
  //   };

  //   // Inicializa con el valor actual
  //   actualizarDependientes(principalControl.value);

  //   // Reacciona a cambios
  //   principalControl.valueChanges.subscribe(valor => {
  //     actualizarDependientes(valor);
  //   });
  // }
}
