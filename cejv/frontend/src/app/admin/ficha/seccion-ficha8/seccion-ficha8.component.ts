


import { Component, EventEmitter, Output, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, FormArray, ValidatorFn } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { combineLatest, lastValueFrom, merge, Subject } from 'rxjs';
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

// --- Servicios ---
import { FichaService } from '../../../services/ficha.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-seccion-ficha8',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatCheckboxModule, MatDatepickerModule,
    MatNativeDateModule, MatIconModule, MatDialogModule, MatSnackBarModule
  ],
  templateUrl: './seccion-ficha8.component.html'
})
export class SeccionFicha8Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha8: any;
  @Input() activarAutosave!: boolean;
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();
  @Output() seccionValidada = new EventEmitter<void>();

  @Input('totalFicha1FromS1') totalFicha1FromS1: number | null = null;
  private _maxGuardAttached = false;

  // --- Propiedades Públicas ---
  ficha8Form: FormGroup;

  // --- Propiedades Privadas ---
  private idFicha: number | null = null;
  private destroy$ = new Subject<void>();
  private readonly fb = inject(FormBuilder);
  private readonly fichaService = inject(FichaService);
  private readonly authService = inject(AuthService);
  private readonly snackBar = inject(MatSnackBar);

  totalFicha1: number = 0; // ←  p1_1_total_tota

  constructor() {
    this.ficha8Form = this.fb.group({
        idFicha: [null],
        idFichas8: [null], 
        usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
        estado_s8: [''], usuValida: [''], fchValida: [null], valida_s8: [null], 
        p8_1a_realizan: [''], p8_1a_varon: [null], p8_1a_mujer: [null], p8_1a_dia: [''], p8_1a_noche: [''], p8_1a_incetivos: [''],
        p8_1b_realizan: [''], p8_1b_varon: [null], p8_1b_mujer: [null], p8_1b_dia: [''], p8_1b_noche: [''], p8_1b_incetivos: [''],
        p8_2: ['', Validators.required],
        p8_3_1: ['', Validators.required], p8_3_1a_publica: [null], p8_3_1a_privada: [null], p8_3_1b_publica: [null], p8_3_1b_privada: [null], p8_3_1c_publica: [null], p8_3_1c_privada: [null],
        p8_4_1a_basica: [null], p8_4_1a_presencial: [null], p8_4_1a_virtual: [null], p8_4_1a_mixta: [null], p8_4_1b_basica: [null], p8_4_1b_presencial: [null], p8_4_1b_virtual: [null], p8_4_1b_mixta: [null], p8_4_1total_basica: [null], p8_4_1total_presen: [null], p8_4_1total_virtual: [null], p8_4_1total_mixta: [null],
        p8_4_2_1: [''], p8_4_2_1cantida: [null], p8_4_2_2: [''], p8_4_2_2cantida: [null], p8_4_2_3: [''], p8_4_2_3cantida: [null], p8_4_2_4_texto: [''], p8_4_2_4cantida: [null], p8_4_2_5_texto: [''], p8_4_2_5cantida: [null], p8_4_2_6_texto: [''], p8_4_2_6cantida: [null], p8_4_2_7_texto: [''], p8_4_2_7cantida: [null], p8_4_2_8_texto: [''], p8_4_2_8cantida: [null], p8_4_2_9_texto: [''], p8_4_2_9cantida: [null], p8_4_2_10_texto: [''], p8_4_2_10cantida: [null],
        p8_4_4_1: [''], p8_4_4_1_cantidad: [null], p8_4_4_2: [''], p8_4_4_2_cantidad: [null], p8_4_4_3: [''], p8_4_4_3_cantidad: [null], p8_4_5: ['', Validators.required], p8_4_6: ['', Validators.required], p8_4_6_resulta: [''],
        p8_4_7a_operativo: [null], p8_4_7a_inoperativo: [null], p8_4_7a_adicional: [null], p8_4_7a_gestion: [''], p8_4_7b_operativo: [null], p8_4_7b_inoperativo: [null], p8_4_7b_adicional: [null], p8_4_7b_gestion: [''], p8_4_7c_operativo: [null], p8_4_7c_inoperativo: [null], p8_4_7c_adicion: [null], p8_4_7c_gestion: [''], p8_4_7d_operativo: [null], p8_4_7d_inoperativo: [null], p8_4_7d_adicion: [null], p8_4_7d_gestion: [''], p8_4_7e_operativo: [null], p8_4_7e_inoperativo: [null], p8_4_7e_adicion: [null], p8_4_7e_gestion: [''], p8_4_7f_texto: [''], p8_4_7f_operativo: [null], p8_4_7f_inoperativo: [null], p8_4_7f_adicion: [null], p8_4_7f_gestion: [''],
        p8_5_1: ['', Validators.required], p8_5_2: ['', Validators.required], p8_5_3: ['', Validators.required], p8_5_4: ['', Validators.required], p8_5_5: ['', Validators.required], p8_5_6: ['', Validators.required],
      p8_5_6_1a_accion: [''], p8_5_6_1a_result: [''], p8_5_6_1b_accion: [''], p8_5_6_1b_result: [''], p8_5_6_1c_accion: [''], p8_5_6_1c_result: [''], p8_5_6_1d_accion: [''], p8_5_6_1d_result: [''], p8_5_6_1e_accion: [''], p8_5_6_1e_result: [''],
      p8_5_7: [''], p8_5_7_motivo: [''], p8_5_8: [''], p8_5_8_motivo: [''], p8_5_9: [''], p8_5_9_motivo: [''], p8_5_10: [''], p8_5_10_motivo: [''], p8_5_11: [''], p8_5_11_motivo: [''], p8_5_12: [''], p8_5_12_motivo: [''], p8_5_13: [''], p8_5_13_motivo: [''], p8_5_14: [''], p8_5_14_motivo: [''], p8_5_15: [''], p8_5_15_motivo: [''],
      p861: ['', Validators.required], p862: ['', Validators.required], p863: ['', Validators.required], p864: ['', Validators.required], p865: ['', Validators.required], p865Motivo: [''], p866: ['', Validators.required], p866Motivo: [''], p867: ['', Validators.required], p867Motivo: [''], p868: ['', Validators.required], p868Motivo: [''], p869: ['', Validators.required], p869Motivo: [''], p8610: ['', Validators.required], p8610Motivo: [''], p8611: ['', Validators.required], p8611Motivo: [''],
      p871: ['', Validators.required], p871Motivo: [''], p872: ['', Validators.required], p872Motivo: [''], p873: ['', Validators.required], p873Motivo: [''], p874: ['', Validators.required], p874Motivo: [''], p875: ['', Validators.required], p875Motivo: [''], p876: ['', Validators.required], p876Motivo: [''], p877: ['', Validators.required], p877Motivo: [''], p878: ['', Validators.required], p878Motivo: [''], p879: ['', Validators.required], p879Motivo: [''], p8710: ['', Validators.required], p8710Motivo: [''],
      p871011: [''], p871011Detalle: [''], p871012: [''], p871012Detalle: [''],
      p8711A: [''], p8711B: [''], p8711C: [''], p8711D: [''], p8711Detalle: [''],
      p8712: [''], p87121: [''], p8713: [''], p8713Detalle: [''],
      p87141: [''], p87141Detalle: [''], p87142: [''], p87142Detalle: [''], p87143: [''], p87143Detalle: [''],
      p881a: [false], p881b: [false], p881c: [false], p881d: [false], p881e: [false],
      p891: ['', Validators.required],
      p892a: [{ value: '', disabled: true }],
      p892b: [{ value: '', disabled: true }],
      p892c: [{ value: '', disabled: true }],
      p892d: [{ value: '', disabled: true }],
      p892e: [{ value: '', disabled: true }],



      p893a: [{ value: false, disabled: true }], p893b: [{ value: false, disabled: true }], p893c: [{ value: false, disabled: true }], p893d: [{ value: false, disabled: true }], p893e: [{ value: false, disabled: true }], p893eDetalle: [{ value: null, disabled: true }],
      p894a: [{ value: false, disabled: true }], p894b: [{ value: false, disabled: true }], p894c: [{ value: false, disabled: true }], p894d: [{ value: false, disabled: true }],
      p810a: [''], p810b: [''], p810c: [''], p810d: [''], p810e: [''], p810eDetalle: [''],

      p8_4_3_1uni: [''],
      p8_4_3_1carrera: [''],
      p8_4_3_1docentes:[''],
      p8_4_3_2uni:[''],
      p8_4_3_2carrera:[''],
      p8_4_3_2docentes:[''],
      p8_4_3_3uni:[''],
      p8_4_3_3carrera:[''],
      p8_4_3_3docentes:[''],
      p8_4_3_4uni:[''],
      p8_4_3_4carrera:[''],
      p8_4_3_4docentes:[''],
      p8_4_3_5uni:[''],
      p8_4_3_5carrera:[''],
      p8_4_3_5docentes:[''],
      p8_4_3_6uni:[''],
      p8_4_3_6carrera:[''],
      p8_4_3_6docentes:[''],
      p8_4_3_7uni:[''],
      p8_4_3_7carrera:[''],
      p8_4_3_7docentes:[''],
      p8_4_3_8uni:[''],
      p8_4_3_8carrera:[''],
      p8_4_3_8docentes:[''],
      p8_4_3_9uni:[''],
      p8_4_3_9carrera:[''],
      p8_4_3_9docentes:[''],
      p8_4_3_10uni:[''],
      p8_4_3_10carrera:[''],
      p8_4_3_10docentes:[''],

      p8_4_3_total: [{ value: 0, readonly: true }],  ////creado solo para mostrar el total no estaba en la ficha

      estudiosSuperiores: this.fb.array([])
    });
  }

  // =================================================
  // === CICLOS DE VIDA DE ANGULAR (MODELO FICHA 5) ===
  // =================================================

  ngOnInit(): void {
    this.setupAllFormListeners();
  }




  

   ngOnChanges(changes: SimpleChanges): void {
  if (changes['datosFicha8']?.currentValue) {
    this.populateForm(changes['datosFicha8'].currentValue);
  }

  if (changes['activarAutosave']?.currentValue === true && !this.ficha8Form.pristine) {
    this.autosaveSilencioso();
  }

  // ✅ reaccionar al nuevo input
  if (changes['totalFicha1FromS1']) {
    this.totalFicha1 = Number(this.totalFicha1FromS1 ?? 0);
    if (!this._maxGuardAttached) {
      this.setMaxFromTotalFicha1('p11_10_total');
      this._maxGuardAttached = true;
    } else {
      this.ficha8Form.get('p11_10_total')?.updateValueAndValidity({ emitEvent: false });
    }
  }
}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // =================================================
  // === MÉTODOS PÚBLICOS (ACCIONES DE USUARIO) ===
  // =================================================

  public guardarSeccion8(): void {
    this.guardarDatos('C');
  }

  public guardarSeccion8Incompleta(): void {
    this.guardarDatos('I');
  }

  public validarSeccion(): void {
    const estado = this.ficha8Form.get('estado_s8')?.value;
    if (!this.idFicha) {
      Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
      return;
    }
    if (estado !== 'C') {
      Swal.fire('Validación no permitida', 'La sección 8 debe estar guardada como "Completa" para poder validarla.', 'warning');
      return;
    }
    const payload = { idFichas8: this.ficha8Form.get('idFichas8')?.value, valida_s8: '1' };
    this.fichaService.validarFichaSeccion8(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.ficha8Form.get('valida_s8')?.setValue('1');
        this.seccionValidada.emit();
        Swal.fire({ icon: 'success', title: 'Sección 8 Validada', showConfirmButton: false, timer: 2000 });
      },
      error: (err) => {
        console.error('Error al validar la sección 8:', err);
        Swal.fire('Error', 'No se pudo validar la sección 8.', 'error');
      }
    });
  }

  // =================================================
  // === MÉTODOS PRIVADOS DE CONFIGURACIÓN Y LÓGICA ===
  // =================================================



    private populateForm(data: any): void {
      if (!data) return;

      this.idFicha = data.idFicha; 
      this.ficha8Form.get('idFicha')?.setValue(this.idFicha, { emitEvent: false });
      this.ficha8Form.patchValue(data);
      this.idFicha = this.ficha8Form.get('idFicha')?.value;
      this.initFicha1TotalGuard();
    }




    private gateByYesNo(
  triggerName: string,
  dependents: Array<{
    name: string;
    require?: boolean;
    extraValidators?: ValidatorFn[];
    clearTo?: any;
  }>,
  yesValue: any = 'S'
): void {
  const trigger = this.ficha8Form.get(triggerName);
  if (!trigger) return;

  const apply = (v: any) => {
    const active = v === yesValue;

    dependents.forEach(d => {
      const ctrl = this.ficha8Form.get(d.name);
      if (!ctrl) return;

      if (active) {
        // Habilita + validadores
        const validators: ValidatorFn[] = [];
        if (d.require) validators.push(Validators.required);
        if (d.extraValidators?.length) validators.push(...d.extraValidators);

        ctrl.enable({ emitEvent: false });
        ctrl.setValidators(validators);
      } else {
        // Limpia + deshabilita + quita validadores
        const current = ctrl.value;
        const defaultClear = (typeof current === 'string') ? '' : null;
        ctrl.reset(d.clearTo !== undefined ? d.clearTo : defaultClear, { emitEvent: false });
        ctrl.clearValidators();
        ctrl.disable({ emitEvent: false });
      }

      ctrl.updateValueAndValidity({ emitEvent: false });
    });
  };

  // Aplica al inicio y en cada cambio
  apply(trigger.value);
  trigger.valueChanges.pipe(startWith(trigger.value), takeUntil(this.destroy$)).subscribe(apply);
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////

private linkSumToTotal(sources: string[], target: string): void {
  const targetCtrl = this.ficha8Form.get(target);
  if (!targetCtrl) return;

  const getNum = (v: any) => Number(v ?? 0);

  const recalc = () => {
    const total = sources.reduce((acc, name) => {
      const c = this.ficha8Form.get(name);
      return acc + getNum(c?.value);
    }, 0);
    targetCtrl.setValue(total, { emitEvent: true });
  };

  // Suscríbete a cambios de valor y de estado (por si deshabilitan/limpian con emitEvent:false)
  const observables = sources
    .map(n => this.ficha8Form.get(n))
    .filter((c): c is AbstractControl => !!c)
    .map(c => merge(c.valueChanges, c.statusChanges));

  merge(...observables)
    .pipe(startWith(null), takeUntil(this.destroy$))
    .subscribe(recalc);
}

/** Configura la suma específica de 8.4.3 (los 10 campos de “Cantidad de adolescente”) */
private configurarTotalEstudiosSuperiores(): void {
  this.linkSumToTotal(
    [
      'p8_4_3_1docentes',  'p8_4_3_2docentes',  'p8_4_3_3docentes',  'p8_4_3_4docentes',  'p8_4_3_5docentes',
      'p8_4_3_6docentes',  'p8_4_3_7docentes',  'p8_4_3_8docentes',  'p8_4_3_9docentes',  'p8_4_3_10docentes'
    ],
    'p8_4_3_total'
  );
}





////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
private setMaxFromTotalFicha1(ctrlName: string): void {
  const ctrl = this.ficha8Form.get(ctrlName);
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
//   const id = this.ficha8Form.get('idFicha')?.value ?? this.idFicha;
//   if (!id) {
//     console.warn('[S8] initFicha1TotalGuard(): no hay idFicha aún.');
//     return;
//   }

//   this.fichaService.getFicha1(id)
//     .pipe(takeUntil(this.destroy$))
//     .subscribe(dto => {
//       this.totalFicha1 = Number(dto?.p1_1_total_total ?? 0);

//       // Engancha el validador SOLO una vez
//       if (!this._maxGuardAttached) {
//         this.setMaxFromTotalFicha1('p8_4_1total_basica');
//         this._maxGuardAttached = true;
//       } else {
//         // Si ya estaba enganchado, solo revalida con el nuevo max
//         this.ficha8Form.get('p8_4_1total_basica')?.updateValueAndValidity({ emitEvent: false });
//       }
//     });
// }



private initFicha1TotalGuard(): void {
  // Ya NO pegamos al backend. Si no hay input, deja total en 0.
  this.totalFicha1 = Number(this.totalFicha1FromS1 ?? 0);
  if (!this._maxGuardAttached) {
    this.setMaxFromTotalFicha1('p8_4_1total_basica');
    this._maxGuardAttached = true;
  } else {
    this.ficha8Form.get('p8_4_1total_basica')?.updateValueAndValidity({ emitEvent: false });
  }
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  private setupAllFormListeners(): void {

this.configurarTotalEstudiosSuperiores();
this.setMaxFromTotalFicha1('p8_4_3_total'); 

    this.gateByYesNo('p8_1a_realizan', [
  { name: 'p8_1a_varon',  require: true, extraValidators: [Validators.min(0), Validators.max(999)] },
  { name: 'p8_1a_mujer',  require: true, extraValidators: [Validators.min(0), Validators.max(999)] },
  // checkboxes que guardan 'S' / '' → required funciona porque '' falla y 'S' pasa
  { name: 'p8_1a_dia',    clearTo: '' },
  { name: 'p8_1a_noche',   clearTo: '' },
  // otro radio dependiente
  { name: 'p8_1a_incetivos', require: true }
], 'S');



this.gateByYesNo('p8_1b_realizan', [
  { name: 'p8_1b_varon',  require: true, extraValidators: [Validators.min(0), Validators.max(999)] },
  { name: 'p8_1b_mujer',  require: true, extraValidators: [Validators.min(0), Validators.max(999)] },
  // checkboxes que guardan 'S' / '' → required funciona porque '' falla y 'S' pasa
  { name: 'p8_1b_dia',   clearTo: '' },
  { name: 'p8_1b_noche',  clearTo: '' },
  // otro radio dependiente
  { name: 'p8_1b_incetivos', require: true }
], 'S');


     this.vincularTextoConCampo('p8_4_3_1uni', 'p8_4_3_1carrera');
    this.vincularTextoConCampo('p8_4_3_1carrera', 'p8_4_3_1docentes');

    this.vincularTextoConCampo('p8_4_3_2uni', 'p8_4_3_2carrera');
    this.vincularTextoConCampo('p8_4_3_2carrera', 'p8_4_3_2docentes');

    this.vincularTextoConCampo('p8_4_3_3uni', 'p8_4_3_3carrera');
    this.vincularTextoConCampo('p8_4_3_3carrera', 'p8_4_3_3docentes');

    this.vincularTextoConCampo('p8_4_3_4uni', 'p8_4_3_4carrera');
    this.vincularTextoConCampo('p8_4_3_4carrera', 'p8_4_3_4docentes');

    this.vincularTextoConCampo('p8_4_3_5uni', 'p8_4_3_5carrera');
    this.vincularTextoConCampo('p8_4_3_5carrera', 'p8_4_3_5docentes');

    this.vincularTextoConCampo('p8_4_3_6uni', 'p8_4_3_6carrera');
    this.vincularTextoConCampo('p8_4_3_6carrera', 'p8_4_3_6docentes');

    this.vincularTextoConCampo('p8_4_3_7uni', 'p8_4_3_7carrera');
    this.vincularTextoConCampo('p8_4_3_7carrera', 'p8_4_3_7docentes');

    this.vincularTextoConCampo('p8_4_3_8uni', 'p8_4_3_8carrera');
    this.vincularTextoConCampo('p8_4_3_8carrera', 'p8_4_3_8docentes');

    this.vincularTextoConCampo('p8_4_3_9uni', 'p8_4_3_9carrera');
    this.vincularTextoConCampo('p8_4_3_9carrera', 'p8_4_3_9docentes');

    this.vincularTextoConCampo('p8_4_3_10uni', 'p8_4_3_10carrera');
    this.vincularTextoConCampo('p8_4_3_10carrera', 'p8_4_3_10docentes');


    // Aquí se agrupan todas las llamadas a los métodos que configuran la lógica reactiva.
    this.configurarLogicaPregunta8_3_1();
    this.configurarValidacionesTabla8_4_1();
    this.configurarCalculosAutomaticosTabla8_4_1();
    this.configurarDependenciasTextoCantidad();
    this.configurarLogicaPersonalPsicologia();
    this.configurarLogicaDirectivaComunicacion8712();
    this.configurarLogicaAmbientesPrivados();
    this.configurarLogicaPTI();

    // Lógica de checkboxes exclusivos
    this.controlarCheckboxesExclusivos('p881e', ['p881a', 'p881b', 'p881c', 'p881d']);
    this.controlarCheckboxesExclusivos('p892e', ['p892a', 'p892b', 'p892c', 'p892d']);
    this.controlarCheckboxesExclusivos('p893d', ['p893a', 'p893b', 'p893c', 'p893e']);

    // Lógica de campos de detalle
    this.controlarCampoDetalle('p8_4_6', 'p8_4_6_resulta', 'S');
    this.controlarCampoDetalle('p8710', 'p871011Detalle', 'S');
    this.controlarCampoDetalle('p8713', 'p8713Detalle', 'E');
    this.controlarCampoDetalle('p865', 'p865Motivo', 'N');
    this.controlarCampoDetalle('p866', 'p866Motivo', 'N');
    this.controlarCampoDetalle('p867', 'p867Motivo', 'N');
    this.controlarCampoDetalle('p868', 'p868Motivo', 'N');
    this.controlarCampoDetalle('p869', 'p869Motivo', 'N');
    this.controlarCampoDetalle('p8610', 'p8610Motivo', 'N');
    this.controlarCampoDetalle('p8611', 'p8611Motivo', 'N');

    this.setupInputLimiter('p8_1a_varon', 3);
    this.setupInputLimiter('p8_1a_mujer', 3);
    // this.setupInputLimiter('p8_1a_dia', 3);
    // this.setupInputLimiter('p8_1a_noche', 3);
    this.setupInputLimiter('p8_1b_varon', 3);
    this.setupInputLimiter('p8_1b_mujer', 3);
    // this.setupInputLimiter('p8_1b_dia', 3);
    // this.setupInputLimiter('p8_1b_noche', 3);

    this.vincularRadioConMotivo('p8_5_7', 'p8_5_7_motivo');
    this.vincularRadioConMotivo('p8_5_8', 'p8_5_8_motivo');
    this.vincularRadioConMotivo('p8_5_9', 'p8_5_9_motivo');
    this.vincularRadioConMotivo('p8_5_10', 'p8_5_10_motivo');
    this.vincularRadioConMotivo('p8_5_11', 'p8_5_11_motivo');
    this.vincularRadioConMotivo('p8_5_12', 'p8_5_12_motivo');
    this.vincularRadioConMotivo('p8_5_13', 'p8_5_13_motivo');
    this.vincularRadioConMotivo('p8_5_14', 'p8_5_14_motivo');
    this.vincularRadioConMotivo('p8_5_15', 'p8_5_15_motivo');

    this.vincularTextoConCampoNumerico('p8_4_2_1', 'p8_4_2_1cantida');
    this.vincularTextoConCampoNumerico('p8_4_2_2', 'p8_4_2_2cantida');
    this.vincularTextoConCampoNumerico('p8_4_2_3', 'p8_4_2_3cantida');
    this.vincularTextoConCampoNumerico('p8_4_2_4_texto', 'p8_4_2_4cantida');
    this.vincularTextoConCampoNumerico('p8_4_2_5_texto', 'p8_4_2_5cantida');
    this.vincularTextoConCampoNumerico('p8_4_2_6_texto', 'p8_4_2_6cantida');
    this.vincularTextoConCampoNumerico('p8_4_2_7_texto', 'p8_4_2_7cantida');

    this.vincularTextoConCampoNumerico('p8_4_2_8_texto', 'p8_4_2_8cantida');
    this.vincularTextoConCampoNumerico('p8_4_2_9_texto', 'p8_4_2_9cantida');
    this.vincularTextoConCampoNumerico('p8_4_2_10_texto', 'p8_4_2_10cantida');

    this.vincularTextoConCampoNumerico('p8_4_4_1', 'p8_4_4_1_cantidad');
    this.vincularTextoConCampoNumerico('p8_4_4_2', 'p8_4_4_2_cantidad');
    this.vincularTextoConCampoNumerico('p8_4_4_3', 'p8_4_4_3_cantidad');
  }

  private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
    if (estado === 'C' && this.ficha8Form.invalid) {
      this.ficha8Form.markAllAsTouched();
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
        this.fichaService.guardarFichaSeccion8(seccionData).pipe(takeUntil(this.destroy$))
      );
      Swal.fire({
        icon: 'success',
        title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
        showConfirmButton: true,
      });
      this.onGuardar.emit();
      this.onEstadoActualizado.emit(seccionData.estado_s8);
      this.ficha8Form.markAsPristine();
    } catch (err) {
      console.error('Error al guardar sección 8:', err);
      Swal.fire('Error', 'No se pudo guardar la Sección 8.', 'error');
    }
  }

  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha8Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s8 = estado;
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }

   private autosaveSilencioso(): void {
    console.log('Dentro de autosaveSilencioso. Verificando idFicha:', this.idFicha);
    if (!this.idFicha) {
      console.warn("Autosave cancelado porque no se encontró un idFicha.");
      return;
    }
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion8(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
    });
  }


  
validarLongitudText(controlName: string, maxLength: number): void {
    const control = this.ficha8Form.get(controlName);
    if (control) {
      let valor = control.value || '';

      // Limpia números, símbolos, etc.
      valor = valor.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');

      if (valor.length > maxLength) {
        valor = valor.slice(0, maxLength);
      }

      control.setValue(valor, { emitEvent: false });
    }
  }

  permitirSoloLetras(event: KeyboardEvent): void {
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]$/;
    if (!regex.test(event.key)) {
      event.preventDefault(); // Bloquea la tecla si no es válida
    }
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
   private vincularTextoConCampo(textoControlName: string, numeroControlName: string): void {
    const textoControl = this.ficha8Form.get(textoControlName);
    const numeroControl = this.ficha8Form.get(numeroControlName);

    if (!textoControl || !numeroControl) {
      console.warn(`Dependencia no encontrada: ${textoControlName} -> ${numeroControlName}`);
      return;
    }

    textoControl.valueChanges.pipe(
      startWith(textoControl.value),
      takeUntil(this.destroy$)
    ).subscribe(valor => {
      const hayTexto = valor && String(valor).trim().length > 0;

      if (hayTexto) {
        numeroControl.enable({ emitEvent: false });
      } else {
        numeroControl.disable({ emitEvent: false });
        numeroControl.clearValidators();
        numeroControl.reset(null, { emitEvent: false });

        // ⚠️ Forzar el emit de evento para que *su hijo* (si lo tiene) se actualice
        numeroControl.updateValueAndValidity({ emitEvent: true });
      }

      // 🔄 En ambos casos actualizar validación
      numeroControl.updateValueAndValidity({ emitEvent: false });
    });
  }


  private controlarCampoDetalle(controlPrincipalName: string, controlDependienteName: string, valorHabilitador: string): void {
    const controlPrincipal = this.ficha8Form.get(controlPrincipalName);
    const controlDependiente = this.ficha8Form.get(controlDependienteName);
    if (!controlPrincipal || !controlDependiente) return;
    controlPrincipal.valueChanges.pipe(startWith(controlPrincipal.value), takeUntil(this.destroy$)).subscribe(valor => {
      if (valor === valorHabilitador) {
        controlDependiente.enable({ emitEvent: false });
        controlDependiente.setValidators(Validators.required);
      } else {
        controlDependiente.disable({ emitEvent: false });
        controlDependiente.clearValidators();
        controlDependiente.reset(null, { emitEvent: false });
      }
      controlDependiente.updateValueAndValidity({ emitEvent: false });
    });
  }

  private controlarCheckboxesExclusivos(controlExclusivoName: string, controlesDependientesNames: string[]): void {
    const controlExclusivo = this.ficha8Form.get(controlExclusivoName);
    const controlesDependientes = controlesDependientesNames.map(name => this.ficha8Form.get(name));
    if (!controlExclusivo) return;

    controlExclusivo.valueChanges.pipe(startWith(controlExclusivo.value), takeUntil(this.destroy$)).subscribe(isExclusivoChecked => {
        controlesDependientes.forEach(control => {
            if (control) {
                if (isExclusivoChecked) {
                    control.setValue(false, { emitEvent: false });
                    control.disable({ emitEvent: false });
                } else {
                    control.enable({ emitEvent: false });
                }
            }
        });
    });

    controlesDependientes.forEach(control => {
        if (control) {
            control.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(isChecked => {
                if (isChecked && controlExclusivo.value) {
                    controlExclusivo.setValue(false, { emitEvent: false });
                }
            });
        }
    });
  }
  
  // ... Aquí irían las implementaciones de los otros métodos de lógica que ya tenías,
  // como configurarLogicaPregunta8_3_1, configurarCalculosAutomaticosTabla8_4_1, etc.
  // No los repito para no alargar, pero deben estar aquí.
  
    private controlesTabla831 = [
    'p8_3_1a_publica', 'p8_3_1a_privada',
    'p8_3_1b_publica', 'p8_3_1b_privada',
    'p8_3_1c_publica', 'p8_3_1c_privada'
  ];


private configurarLogicaPregunta8_3_1(): void {
  const controlPrincipal = this.ficha8Form.get('p8_3_1');
  if (!controlPrincipal) { return; }

  controlPrincipal.valueChanges.pipe(
    startWith(controlPrincipal.value), // Clave: ejecuta la lógica al cargar el formulario (para modo edición)
    takeUntil(this.destroy$)           // Clave: previene fugas de memoria (memory leaks)
  ).subscribe(valor => {
    
    // Verificamos si el valor es 'S' (Sí)
    if (valor === 'S') {
      // Si es 'Sí', habilitamos cada control y le añadimos sus validadores.
      this.controlesTabla831.forEach(nombre => {
        const control = this.ficha8Form.get(nombre);
        control?.enable({ emitEvent: false });
        // Hacemos que los campos sean requeridos y tengan un máximo de 3 dígitos
        control?.setValidators([Validators.required, Validators.min(0), Validators.max(999)]);
      });
    } else {
      // Si es 'No' o está vacío, deshabilitamos cada control, lo limpiamos y quitamos sus validadores.
      this.controlesTabla831.forEach(nombre => {
        const control = this.ficha8Form.get(nombre);
        control?.disable({ emitEvent: false });
        control?.reset(null, { emitEvent: false }); // Limpia el valor
        control?.clearValidators(); // Quita los validadores (ej. 'required')
      });
    }

    // Finalmente, actualizamos el estado de validez de todos los controles afectados.
    this.controlesTabla831.forEach(nombre => {
      this.ficha8Form.get(nombre)?.updateValueAndValidity({ emitEvent: false });
    });
  });
}





private configurarCalculosAutomaticosTabla8_4_1(): void {
  // Lista de columnas a calcular
  const columnas = ['basica', 'presencial', 'virtual', 'mixta'];
  // Corrección de nombre para 'presencial' en el total
  const nombreTotalPresencial = 'p8_4_1total_presen';

  columnas.forEach(col => {
    // Obtenemos los controles de Primaria, Secundaria y Total para la columna actual
    const controlPrimaria = this.ficha8Form.get(`p8_4_1a_${col}`);
    const controlSecundaria = this.ficha8Form.get(`p8_4_1b_${col}`);
    // Manejo especial para el nombre del total de 'presencial'
    const nombreTotal = col === 'presencial' ? nombreTotalPresencial : `p8_4_1total_${col}`;
    const controlTotal = this.ficha8Form.get(nombreTotal);

    if (controlPrimaria && controlSecundaria && controlTotal) {
      // Usamos combineLatest para escuchar los cambios de AMBOS campos (primaria y secundaria) a la vez
      combineLatest([
        controlPrimaria.valueChanges.pipe(startWith(controlPrimaria.value)),
        controlSecundaria.valueChanges.pipe(startWith(controlSecundaria.value))
      ]).pipe(
        takeUntil(this.destroy$) // Previene memory leaks
      ).subscribe(([valorPrimaria, valorSecundaria]) => {
        // Calculamos la suma, tratando los valores nulos como 0
        const total = (Number(valorPrimaria) || 0) + (Number(valorSecundaria) || 0);
        // Actualizamos el campo de total sin emitir un nuevo evento de cambio
        controlTotal.setValue(total, { emitEvent: false });
      });
    }
  });
}


private configurarLogicaPersonalPsicologia(): void {
  // Array que define las parejas de controles (pregunta de radio y su motivo)
  const dependenciasMotivo = [
    { radio: 'p8_5_7', motivo: 'p8_5_7_motivo' },
    { radio: 'p8_5_8', motivo: 'p8_5_8_motivo' },
    { radio: 'p8_5_9', motivo: 'p8_5_9_motivo' },
    { radio: 'p8_5_10', motivo: 'p8_5_10_motivo' },
    { radio: 'p8_5_11', motivo: 'p8_5_11_motivo' },
    { radio: 'p8_5_12', motivo: 'p8_5_12_motivo' },
    { radio: 'p8_5_13', motivo: 'p8_5_13_motivo' },
    { radio: 'p8_5_14', motivo: 'p8_5_14_motivo' },
    { radio: 'p8_5_15', motivo: 'p8_5_15_motivo' }
  ];
}

  private configurarValidacionesTabla8_4_1(): void {
  const campos = [
    'p8_4_1a_basica', 'p8_4_1a_presencial', 'p8_4_1a_virtual', 'p8_4_1a_mixta',
    'p8_4_1b_basica', 'p8_4_1b_presencial', 'p8_4_1b_virtual', 'p8_4_1b_mixta'
  ];

  campos.forEach(nombre => {
    // Añadimos los validadores de mínimo y máximo (3 dígitos)
    this.ficha8Form.get(nombre)?.setValidators([Validators.min(0), Validators.max(999)]);
    this.ficha8Form.get(nombre)?.updateValueAndValidity();
  });
}




private configurarLogicaDirectivaComunicacion8712(): void {
  // Definimos los nombres de los controles para mayor claridad
  const controlPrincipalName = 'p8712';
  const controlesDependientes = ['p87121', 'p8713'];

  const controlPrincipal = this.ficha8Form.get(controlPrincipalName);

  if (!controlPrincipal) {
    console.warn(`Control principal no encontrado: ${controlPrincipalName}`);
    return;
  }

  // Escuchamos los cambios en el valor del radio button principal.
  controlPrincipal.valueChanges.pipe(
    startWith(controlPrincipal.value), // Ejecuta la lógica al inicio (para modo edición)
    takeUntil(this.destroy$)          // Previene fugas de memoria al destruir el componente
  ).subscribe(valor => {
    // Verificamos si la respuesta es 'S' (Sí)
    if (valor === 'S') {
      // Si es 'Sí', habilitamos cada control dependiente y lo hacemos requerido.
      controlesDependientes.forEach(nombreControl => {
        const control = this.ficha8Form.get(nombreControl);
        if (control) {
          if (control) {
            control.enable({ emitEvent: false });
          }
          control.setValidators(Validators.required);
        }
      });
    } else {
      // Para cualquier otro valor ('N' o nulo), deshabilitamos, limpiamos y quitamos validadores.
      controlesDependientes.forEach(nombreControl => {
        const control = this.ficha8Form.get(nombreControl);
        if (control) {
          control.disable({ emitEvent: false });
          control.clearValidators();
          control.reset(null, { emitEvent: false });
        }
      });
    }

    // Finalmente, actualizamos el estado de validez de todos los controles afectados.
    controlesDependientes.forEach(nombreControl => {
      this.ficha8Form.get(nombreControl)?.updateValueAndValidity({ emitEvent: false });
    });
  });
}




private configurarLogicaAmbientesPrivados(): void {
  // Array que define las parejas de controles (checkbox y su detalle de texto)
  const dependenciasAmbiente = [
    { check: 'p87141', detalle: 'p87141Detalle' },
    { check: 'p87142', detalle: 'p87142Detalle' },
    { check: 'p87143', detalle: 'p87143Detalle' }
  ];

  // Se itera sobre cada pareja para aplicar la lógica de forma reutilizable.
  dependenciasAmbiente.forEach(par => {
    this.vincularCheckboxConTexto8714(par.check, par.detalle);
  });
}


/**

 * @param nombreControlCheck El formControlName del mat-checkbox.
 * @param nombreControlTexto El formControlName del input de texto.
 */
private vincularCheckboxConTexto8714(nombreControlCheck: string, nombreControlTexto: string): void {
  const controlCheck = this.ficha8Form.get(nombreControlCheck);
  const controlTexto = this.ficha8Form.get(nombreControlTexto);

  if (!controlCheck || !controlTexto) {
    console.warn(`Controles no encontrados para la dependencia: ${nombreControlCheck}`);
    return;
  }

  // Escuchamos los cambios en el valor del checkbox.
  controlCheck.valueChanges.pipe(
    startWith(controlCheck.value), // Ejecuta la lógica al inicio (para modo edición)
    takeUntil(this.destroy$)      // Previene fugas de memoria
  ).subscribe(isChecked => {
    // Si el checkbox está marcado (true)
    if (isChecked) {
      controlTexto.enable({ emitEvent: false }); // Habilita el campo de texto
      controlTexto.setValidators(Validators.required); // Lo hace requerido
    } else {
      // Si el checkbox NO está marcado
      controlTexto.disable({ emitEvent: false }); // Deshabilita el campo
      controlTexto.clearValidators(); // Quita el validador 'required'
      controlTexto.reset(null, { emitEvent: false }); // Limpia el valor del campo
    }
    // Actualiza el estado de validación del control de texto.
    controlTexto.updateValueAndValidity({ emitEvent: false });
  });
}


  private configurarDependenciasTextoCantidad() { /* ... Tu lógica ... */ }
/**
 * Método principal que configura el listener para la pregunta 8.9.1 y sus dependencias.
 */
private configurarLogicaPTI(): void {
  const controlPrincipalName = 'p891';
  const controlesDependientesNames = [
    'p892a', 'p892b', 'p892c', 'p892d', 'p892e',
    'p893a', 'p893b', 'p893c', 'p893d', 'p893e', 'p893eDetalle',
    'p894a', 'p894b', 'p894c', 'p894d',
    'p810a', 'p810b', 'p810c', 'p810d', 'p810e', 'p810eDetalle'
  ];

  const controlPrincipal = this.ficha8Form.get(controlPrincipalName);
  if (!controlPrincipal) {
    console.warn(`Control principal no encontrado: ${controlPrincipalName}`);
    return;
  }

  controlPrincipal.valueChanges.pipe(
    startWith(controlPrincipal.value),
    takeUntil(this.destroy$)
  ).subscribe(valor => {
    controlesDependientesNames.forEach(nombreControl => {
      const control = this.ficha8Form.get(nombreControl);
      if (!control) return;
      if (valor === 'S') {
        control.enable({ emitEvent: false });
        // Si quieres requerirlos, activa el validator (ajusta según tu lógica)
       // control.setValidators(Validators.required);
      } else {
        control.disable({ emitEvent: false });
        control.clearValidators();
        control.reset(null, { emitEvent: false });
      }
      control.updateValueAndValidity({ emitEvent: false });
    });
  });
}


  private verificarCamposInvalidos(): void {
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO (S8) ---');
    Object.keys(this.ficha8Form.controls).forEach(nombreControl => {
      const control = this.ficha8Form.get(nombreControl);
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



  
     validarLongitudMaxima(controlName: string, maxLength: number): void {
      const control = this.ficha8Form.get(controlName);
      if (control) {
        const valor = control.value;
        if (valor && valor.length > maxLength) {
          control.setValue(valor.slice(0, maxLength));
        }
      }
    }


      onOtroCheckboxChange(nombreCheckbox: string, nombreDetalle: string): void {
  const marcado = this.ficha8Form.get(nombreCheckbox)?.value;
  const detalle = this.ficha8Form.get(nombreDetalle);

  if (marcado) {
    detalle?.enable();
    detalle?.setValidators([Validators.required, Validators.maxLength(1000)]);
  } else {
    detalle?.reset();
    detalle?.disable();
    detalle?.clearValidators();
    detalle?.setErrors(null);
  }

  detalle?.updateValueAndValidity();
}
 
limitarDigitosGenerico(event: any, controlName: string, maxDigits: number = 10): void {
  const valor = event.target.value;

  // Limpiamos cualquier caracter no numérico
  const soloNumeros = valor.replace(/\D/g, '');

  if (soloNumeros.length > maxDigits) {
    const nuevoValor = soloNumeros.slice(0, maxDigits);
    event.target.value = nuevoValor;
    this.ficha8Form.get(controlName)?.setValue(+nuevoValor);
  } else {
    this.ficha8Form.get(controlName)?.setValue(+soloNumeros);
  }
}



 private setupInputLimiter(controlName: string, maxDigits: number): void {
    const control = this.ficha8Form.get(controlName);
    if (!control) return;

    control.valueChanges.pipe(
      takeUntil(this.destroy$)
    ).subscribe(value => {
      if (value === null || value === undefined) return;

      const originalValue = String(value);

      // 1. Limpia el valor, eliminando cualquier caracter que no sea un dígito.
      let cleanedValue = originalValue.replace(/\D/g, '');

      // 2. Trunca el valor si excede la longitud máxima.
      if (cleanedValue.length > maxDigits) {
        cleanedValue = cleanedValue.slice(0, maxDigits);
      }

      if (originalValue !== cleanedValue) {
        const numericValue = cleanedValue === '' ? null : parseInt(cleanedValue, 10);
        control.patchValue(numericValue, { emitEvent: false });
      }
    });
  }





   private vincularTextoConCampoNumerico(textoControlName: string, numeroControlName: string): void {
    const textoControl = this.ficha8Form.get(textoControlName);
    const numeroControl = this.ficha8Form.get(numeroControlName);

    if (!textoControl || !numeroControl) {
      console.warn(`Dependencia no encontrada: ${textoControlName} -> ${numeroControlName}`);
      return;
    }

    textoControl.valueChanges.pipe(
      startWith(textoControl.value),
      takeUntil(this.destroy$)
    ).subscribe(texto => {
      const hayTexto = texto && String(texto).trim().length > 0;

      if (hayTexto) {
        numeroControl.enable({ emitEvent: false });
        numeroControl.setValidators(Validators.required);
      } else {
        numeroControl.disable({ emitEvent: false });
        numeroControl.clearValidators();
        numeroControl.reset(null, { emitEvent: false });
      }
      numeroControl.updateValueAndValidity({ emitEvent: false });
    });
  }




  

  private vincularRadioConMotivo(radioControlName: string, motivoControlName: string): void {
  const radioControl = this.ficha8Form.get(radioControlName);
  const motivoControl = this.ficha8Form.get(motivoControlName);
  if (!radioControl || !motivoControl) {
    console.warn(`Controles no encontrados para la dependencia: ${radioControlName}`);
    return;
  }
  radioControl.valueChanges.pipe(
    startWith(radioControl.value), 
    takeUntil(this.destroy$)
  ).subscribe(valor => {
    if (valor === 'N') {
      motivoControl.enable({ emitEvent: false }); 
      motivoControl.setValidators(Validators.required); 
    } else {
      motivoControl.disable({ emitEvent: false }); 
      motivoControl.clearValidators(); 
      motivoControl.reset(null, { emitEvent: false }); 
    }
    motivoControl.updateValueAndValidity({ emitEvent: false });
  });
}
}

