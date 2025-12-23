import { Component, EventEmitter, Output, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, inject, Inject, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { forkJoin, lastValueFrom, merge, Observable, of, Subject } from 'rxjs';
import { takeUntil, startWith, defaultIfEmpty, tap, map, distinctUntilChanged, catchError } from 'rxjs/operators';
import Swal from 'sweetalert2';
// --- Importaciones de Angular Material (Agrupadas para legibilidad) ---
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';

// --- Componentes y Servicios de la Aplicación ---
import { FichaService } from '../../../services/ficha.service';
import { AuthService } from '../../../services/auth.service';
import { TerrenoModalComponent } from '../terreno-modal/terreno-modal.component';
import { TerrenoEdifica1Component } from '../terreno-edifica1/terreno-edifica1.component';
import { TerrenoEdifica3Component } from '../terreno-edifica3/terreno-edifica3.component';
import { ServiciosEdificaComponent } from '../servicios-edifica/servicios-edifica.component';

// --- Directivas y DTOs ---
import { NoNegativosDirective } from '../../../shared/directives/no-negativos.directive';
import { Edifica3Dto } from '../../../models/edifica3.dto';
import { EdificaDto } from '../../../models/edifica.dto';

import { Servicios1Dto } from '../../../models/servicio1.dto';
import { environment } from '../../../../environments/environment';

// interface Terreno {
//   idTerreno: number;
//   codigo: string;
// }

interface Terreno {
  codigo: string;
  areaTechada: number | string; 
}

interface Edificacion {
  terrenoCodigo: string;
  areaTechada: number | string;
}

// interface EdificaDto {
//   idEdifica: number;
//   edifica: string;        
//   terrenoCodigo: string;  
// }



@Component({
  selector: 'app-seccion-ficha2',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatDatepickerModule, MatNativeDateModule,
    MatCheckboxModule, NoNegativosDirective, MatDialogModule, MatIconModule, MatSelectModule
  ],
  templateUrl: './seccion-ficha2.component.html',
  styleUrls: ['./seccion-ficha2.component.scss'],
})
export class SeccionFicha2Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha2: any;
  @Input() activarAutosave!: boolean;
  @Output() seccionValidada = new EventEmitter<void>();
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();


// trackByCodigo(index: number, terreno: { codigo: string }): string {
//   return terreno?.codigo;
// }

// trackByValue(index: number, value: string): string {
//   return value;
// }

  // --- Propiedades Públicas del Componente ---
  ficha2Form: FormGroup;
  terrenos: any[] = [];
  edificaciones22: EdificaDto[] = [];
  edificaciones23: Edifica3Dto[] = [];
  servicios1: Servicios1Dto[] = [];

  edificacionesFiltradas: Record<string, EdificaDto[]> = {};

  opcionesEdificas: string[] = [];
//  idFichaActual!: number; // asegúrate de setearlo donde corresponda
// edificaciones22: EdificaDto[]  // ya la estás usando en tu tabl




DBG = true;
d = (...args: any[]) => { if (this.DBG) console.log('[F2]', ...args); };
g = (label: string) => { if (this.DBG && console.groupCollapsed) console.groupCollapsed('[F2] ' + label); };
gEnd = () => { if (this.DBG && console.groupEnd) console.groupEnd(); };


// === Estado ===
  idFichaActual?: number;

//   opcionesEdificasMap: Record<string, string[]> = {
//   'p2_6_a_c': []   // arranca la key que usas en el template
// };
///////////////////////////////////////////
private readonly LETRAS = 'abcdefghijklmnopqrstuv'.split('');

opcionesEdificasMap: Record<string, string[]> =
  Object.fromEntries(this.LETRAS.map(l => [`p2_6_${l}_c`, []]));

//////////////////////////////////////////////////////////////////////////////

trackByCodigo = (_: number, t: { codigo: string }) => t?.codigo;
trackByValue  = (_: number, v: string) => v;

  compareIds = (a: any, b: any) => (a != null && b != null) ? (+a === +b) : (a === b);

compareEdifica = (a: string | null, b: string | null) =>
  (a ?? '').trim().toUpperCase() === (b ?? '').trim().toUpperCase();


onSelectEdifica(ctrlName: string, value: string | null) {
  const norm = (value ?? '').trim().toUpperCase();
  // Seteamos el valor en el control REAL (el del input readonly)
  this.ficha2Form.get(ctrlName)?.setValue(norm || null, { emitEvent: true });
}
/////helper////


  
  //edificacionesFiltradas: string[] = [];

  listaDeErrores: string[] = [];

  // edificacionesFiltradas: EdificaDto[] = []; // Nueva variable para el segundo select
  private readonly cdr = inject(ChangeDetectorRef);

  // --- Propiedades Privadas ---
  private destroy$ = new Subject<void>();
  private idFicha: number | null = null;
  private readonly fichaService = inject(FichaService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);
  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);

  private camposBloqueadosPorCheckbox = new Set<string>();


  observationControls = ['p2_12_a_obser', 'p2_12_b_obser', 'p2_12_c_obser', 'p2_12_otro','p2_12_otro_obser'];


  constructor() {
    this.ficha2Form = this.fb.group({
      idFicha: [null],
      usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
      estado_s2: [''], usuValida: [''], fchValida: [null],
      p2_6_a_a: [''], p2_6_a_b: [''], p2_6_a_c: [''], p2_6_a_d: [''], p2_6_a_e: ['', Validators.required],
      p2_6_b_a: [''], p2_6_b_b: [''], p2_6_b_c: [''], p2_6_b_d: [''], p2_6_b_e: ['', Validators.required],
      p2_6_c_a: [''], p2_6_c_b: [''], p2_6_c_c: [''], p2_6_c_d: [''], p2_6_c_e: ['', Validators.required],
      p2_6_d_a: [''], p2_6_d_b: [''], p2_6_d_c: [''], p2_6_d_d: [''], p2_6_d_e: ['', Validators.required],
      p2_6_e_a: [''], p2_6_e_b: [''], p2_6_e_c: [''], p2_6_e_d: [''], p2_6_e_e: ['', Validators.required],
      p2_6_f_a: [''], p2_6_f_b: [''], p2_6_f_c: [''], p2_6_f_d: [''], p2_6_f_e: ['', Validators.required],
      p2_6_g_a: [''], p2_6_g_b: [''], p2_6_g_c: [''], p2_6_g_d: [''], p2_6_g_e: ['', Validators.required],
      p2_6_h_a: [''], p2_6_h_b: [''], p2_6_h_c: [''], p2_6_h_d: [''], p2_6_h_e: ['', Validators.required],
      p2_6_i_a: [''], p2_6_i_b: [''], p2_6_i_c: [''], p2_6_i_d: [''], p2_6_i_e: ['', Validators.required],
      p2_6_j_a: [''], p2_6_j_b: [''], p2_6_j_c: [''], p2_6_j_d: [''], p2_6_j_e: ['', Validators.required],
      p2_6_k_a: [''], p2_6_k_b: [''], p2_6_k_c: [''], p2_6_k_d: [''], p2_6_k_e: ['', Validators.required],
      p2_6_l_a: [''], p2_6_l_b: [''], p2_6_l_c: [''], p2_6_l_d: [''], p2_6_l_e: ['', Validators.required],
      p2_6_m_a: [''], p2_6_m_b: [''], p2_6_m_c: [''], p2_6_m_d: [''], p2_6_m_e: ['', Validators.required],
      p2_6_n_a: [''], p2_6_n_b: [''], p2_6_n_c: [''], p2_6_n_d: [''], p2_6_n_e: ['', Validators.required],
      p2_6_o_a: [''], p2_6_o_b: [''], p2_6_o_c: [''], p2_6_o_d: [''], p2_6_o_e: ['', Validators.required],
      p2_6_p_a: [''], p2_6_p_b: [''], p2_6_p_c: [''], p2_6_p_d: [''], p2_6_p_e:['', Validators.required],
      p2_6_q_a: [''], p2_6_q_b: [''], p2_6_q_c: [''], p2_6_q_d: [''], p2_6_q_e: ['', Validators.required],
      p2_6_r_a: [''], p2_6_r_b: [''], p2_6_r_c: [''], p2_6_r_d: [''], p2_6_r_e: ['', Validators.required],
      p2_6_s_a: [''], p2_6_s_b: [''], p2_6_s_c: [''], p2_6_s_d: [''], p2_6_s_e: ['', Validators.required],
      p2_6_t_a: [''], p2_6_t_b: [''], p2_6_t_c: [''], p2_6_t_d: [''], p2_6_t_e:  ['', Validators.required],
      p2_6_u_a: [''], p2_6_u_b: [''], p2_6_u_c: [''], p2_6_u_d: [''], p2_6_u_e: [''],
      p2_6_v_a: [''], p2_6_v_b: [''], p2_6_v_c: [''], p2_6_v_d: [''], p2_6_v_e:  ['', Validators.required],
      p2_7_1a: [''], p2_7_2a: [''], p2_7_3a: [''], p2_7_4a: [''], p2_7_5a: [''],
      p2_7_6a: [''], p2_7_7a: [''], p2_7_8a: [''], p2_7_9a: [''], p2_7_2b: [''],
      p2_7_3b: [''], p2_7_4b: [''], p2_7_5b: [''], p2_7_6b: [''], p2_7_7b: [''],
      p2_7_8b: [''], p2_7_9b: [''], p2_7_2c: [''], p2_7_3c: [''], p2_7_4c: [''],
      p2_7_5c: [''], p2_7_6c: [''], p2_7_7c: [''], p2_7_8c: [''], p2_7_9c: [''],
      p2_7_2d: [{ value: '', disabled: true }], p2_7_3d: [{ value: '', disabled: true }],
      p2_7_4d: [{ value: '', disabled: true }], p2_7_5d: [{ value: '', disabled: true }],
      p2_7_6d: [''], p2_7_7d: [''], p2_7_8d: [''], p2_7_9d: [''],
      p2_7_2e: [{ value: '', disabled: true }], p2_7_3e: [{ value: '', disabled: true }],
      p2_7_4e: [{ value: '', disabled: true }], p2_7_5e: [{ value: '', disabled: true }],
      p2_7_6e: [''], p2_7_7e: [''], p2_7_8e: [''], p2_7_9e: [''],
      p2_7_2f: [{ value: '', disabled: true }], p2_7_3f: [{ value: '', disabled: true }],
      p2_7_4f: [{ value: '', disabled: true }], p2_7_5f: [{ value: '', disabled: true }],
      p2_7_6f: [''], p2_7_7f: [''], p2_7_8f: [''], p2_7_9f: [''],
      p2_7_1: ['', Validators.required], p2_7_2: [''], p2_8_a1: [''],
      p2_8_a2:[''], p2_8_a3:[''], p2_8_a4:[''], p2_8_a5:[''], p2_8_b1:[''],
      p2_8_b2:[''], p2_8_b3:[''], p2_8_b4:[''], p2_8_b5:[''], p2_8_c1:[''],
      p2_8_c2:[''], p2_8_c3:[''], p2_8_c4:[''], p2_8_c5:[''], p2_8_d1:[''],
      p2_8_d2:[''], p2_8_d3:[''], p2_8_d4:[''], p2_8_d5:[''], p2_8_e1:[''], p2_9_observaciones:[''],
      p2_8_e2:[''], p2_8_e3:[''], p2_8_e4:[''], p2_8_e5:[''], p2_10_1:[''],
      p2_10_2:[''], p2_10_3:[''], p2_11_1:[''], p2_11_2:[''], p2_11_3:[''],
      
    
      p2_13_1_a:[''],
      p2_13a_2:[''], p2_13a_3:[''], p2_13a_4:[''], p2_13a_5:[''],
      p2_13_1_b: [''], p2_13b_2:[''], p2_13b_3:[''], p2_13b_4:[''],
      p2_13b_5:[''], p2_13_1_c:[''], p2_14_1:[''], p2_14_2:[''],
      p2_14_3_a:[''], p2_14_3_b:[''], p2_14_3_c:[''], p2_14_3_d:[''],
      p2_14_3_d_detalle:[''], p2_14_4:['', Validators.required], p2_14_5:['', Validators.required], p2_14_6:['', Validators.required],
      p2_14_7:['', Validators.required], valida_s2: [null],

       p2_12_fuente: ['', Validators.required],
      p2_12_a_obser: [{ value: '', disabled: true }],
      p2_12_b_obser: [{ value: '', disabled: true }],
      p2_12_c_obser: [{ value: '', disabled: true }],
      p2_12_otro: [{ value: '', disabled: true }],
      p2_12_otro_obser: [{ value: '', disabled: true }],
    });
  }



  ngOnInit(): void {

      this.g('ngOnInit');
      this.setIdFichaActualFromSources();  
      this.gEnd();

    this.setupAllFormListeners();
  }






// Llamar esto DESPUÉS de cargar edificaciones22 por HTTP
private afterCargarEdificas(): void {
  this.g('afterCargarEdificas');
  this.inferIdFichaFromEdificaciones(); 
  this.refrescarCascadePar('p2_6_a_b', 'p2_6_a_c'); 
  this.gEnd();
}

// Intenta fijar idFicha desde el formulario
private setIdFichaActualFromSources(): void {
  this.g('setIdFichaActualFromSources');
  const fromForm = this.ficha2Form?.get('idFicha')?.value;
  this.d('idFicha en form:', fromForm);
  if (fromForm != null) {
    this.idFichaActual = Number(fromForm);
    this.d('idFichaActual <- form =', this.idFichaActual);
  } else {
    this.d('idFicha no viene en form. Se intentará inferir luego de cargar edificaciones.');
  }
  this.gEnd();
}

// Si no hay idFichaActual, intenta inferir del dataset de edificaciones
private inferIdFichaFromEdificaciones(): void {
  this.g('inferIdFichaFromEdificaciones');
  if (this.idFichaActual != null) {
    this.d('idFichaActual ya definido =', this.idFichaActual);
    this.gEnd();
    return;
  }
  const ids = Array.from(new Set((this.edificaciones22 || []).map(e => e.idFicha)));
  this.d('idFicha encontrados en edificaciones22:', ids);
  if (ids.length === 1) {
    this.idFichaActual = ids[0];
    this.d('idFichaActual inferido =', this.idFichaActual);
  } else {
    console.warn('⚠️ Hay múltiples (o cero) idFicha en edificaciones22; no se puede inferir idFichaActual.');
  }
  this.gEnd();
}

// Fuerza recomputar opciones del par concreto
private refrescarCascadePar(terrenoCtrlName: string, edificaCtrlName: string) {
  this.g(`refrescarCascadePar(${terrenoCtrlName} -> ${edificaCtrlName})`);
  const tCtrl = this.ficha2Form.get(terrenoCtrlName);
  if (!tCtrl) {
    console.error('❌ No existe control terreno:', terrenoCtrlName);
    this.gEnd();
    return;
  }
  this.d('Re-emitiendo valor terreno para recomputar:', tCtrl.value);
  tCtrl.setValue(tCtrl.value);
  this.gEnd();
}

////////////////////////////////////////////////////////////////////////////////////////////////////






    ngOnChanges(changes: SimpleChanges): void {
      
    if (changes['datosFicha2'] && changes['datosFicha2'].currentValue) {
      this.populateForm(changes['datosFicha2'].currentValue);
    }

      this.cargarTerrenos();
      this.cargarEdificas();

      
   


    const cambioAutosave = changes['activarAutosave'];

  if (cambioAutosave && cambioAutosave.currentValue === true && !cambioAutosave.previousValue) {
    console.log('Panel de Sección 2 abierto. Disparando guardado como incompleto...');
    this.autosaveSilencioso();
  }
}



////////////VINCULACION TERRENO - EDIFICACIONES SELECT //////////////


////////////FIN VINCULACION//////////////////////

//////HELPERS PARA SELECT DE LA PREGUNTA 2.6 SECCION 2///////

///////////

  private configurarCamposDinamicos(): void {
    this.ficha2Form.get('p2_12_fuente')?.valueChanges.subscribe(value => {
      // 1. Primero, deshabilita y limpia todos los campos de observación y el de "otro detalle".
      this.observationControls.forEach(name => {
        const control = this.ficha2Form.get(name);
        control?.disable();
        control?.setValue('');
      });
      const otroDetalleControl = this.ficha2Form.get('p2_12_otro');
      otroDetalleControl?.disable();
      otroDetalleControl?.setValue('');
      otroDetalleControl?.clearValidators();

      // 2. Después, habilita el campo específico correspondiente a la selección.
      switch (value) {
        case 'A':
          this.ficha2Form.get('p2_12_a_obser')?.enable();
          break;
        case 'B':
          this.ficha2Form.get('p2_12_b_obser')?.enable();
          break;
        case 'C':
          this.ficha2Form.get('p2_12_c_obser')?.enable();
          break;
        case 'D':
           this.ficha2Form.get('p2_12_otro')?.enable();
          this.ficha2Form.get('p2_12_otro_obser')?.enable();
          otroDetalleControl?.enable();
          otroDetalleControl?.setValidators(Validators.required);
          break;
      }
      
      // Actualiza el estado de validación del control de detalle.
      otroDetalleControl?.updateValueAndValidity();
    });
  }





   campoInvalido(campo: string): boolean {
    const control = this.ficha2Form.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }







  private setupAllFormListeners(): void {




        this.initCascade('p2_6_a_b', 'p2_6_a_c'); 
        this.initCascade('p2_6_b_b', 'p2_6_b_c');
        this.initCascade('p2_6_c_b', 'p2_6_c_c');
        this.initCascade('p2_6_d_b', 'p2_6_d_c');
        this.initCascade('p2_6_e_b', 'p2_6_e_c');
        this.initCascade('p2_6_f_b', 'p2_6_f_c');
        this.initCascade('p2_6_g_b', 'p2_6_g_c');
        this.initCascade('p2_6_h_b', 'p2_6_h_c');
        this.initCascade('p2_6_i_b', 'p2_6_i_c');
        this.initCascade('p2_6_j_b', 'p2_6_j_c');
        this.initCascade('p2_6_k_b', 'p2_6_k_c');
        this.initCascade('p2_6_l_b', 'p2_6_l_c');
        this.initCascade('p2_6_m_b', 'p2_6_m_c');
        this.initCascade('p2_6_n_b', 'p2_6_n_c');
        this.initCascade('p2_6_o_b', 'p2_6_o_c');
        this.initCascade('p2_6_p_b', 'p2_6_p_c');
        this.initCascade('p2_6_q_b', 'p2_6_q_c');
        this.initCascade('p2_6_r_b', 'p2_6_r_c');
        this.initCascade('p2_6_s_b', 'p2_6_s_c');
        this.initCascade('p2_6_t_b', 'p2_6_t_c');
        this.initCascade('p2_6_u_b', 'p2_6_u_c');
        this.initCascade('p2_6_v_b', 'p2_6_v_c');


      this.configurarCamposDinamicos();
 
      this.vincularRadios('p2_7_1a', 'p2_7_2a', 'A');

     
      this.cargarTerrenos();
      this.cargarEdificas();


      this.cargarEdificas3();
     this.cargarServicios(); 


// this.wireTerrenoEdifica('p2_6_a_b', 'p2_6_a_c');
// this.wireTerrenoEdifica('p2_6_b_b', 'p2_6_b_c');
// this.wireTerrenoEdifica('p2_6_c_b', 'p2_6_c_c');
// this.wireTerrenoEdifica('p2_6_d_b', 'p2_6_d_c');
// this.wireTerrenoEdifica('p2_6_e_b', 'p2_6_e_c');
// this.wireTerrenoEdifica('p2_6_f_b', 'p2_6_f_c');
// this.wireTerrenoEdifica('p2_6_g_b', 'p2_6_g_c');
// this.wireTerrenoEdifica('p2_6_h_b', 'p2_6_h_c');
// this.wireTerrenoEdifica('p2_6_i_b', 'p2_6_i_c');
// this.wireTerrenoEdifica('p2_6_j_b', 'p2_6_j_c');
// this.wireTerrenoEdifica('p2_6_k_b', 'p2_6_k_c');
// this.wireTerrenoEdifica('p2_6_l_b', 'p2_6_l_c');
// this.wireTerrenoEdifica('p2_6_m_b', 'p2_6_m_c');
// this.wireTerrenoEdifica('p2_6_n_b', 'p2_6_n_c');
// this.wireTerrenoEdifica('p2_6_o_b', 'p2_6_o_c');
// this.wireTerrenoEdifica('p2_6_p_b', 'p2_6_p_c');
// this.wireTerrenoEdifica('p2_6_q_b', 'p2_6_q_c');
// this.wireTerrenoEdifica('p2_6_r_b', 'p2_6_r_c');
// this.wireTerrenoEdifica('p2_6_s_b', 'p2_6_s_c');
// this.wireTerrenoEdifica('p2_6_t_b', 'p2_6_t_c');
// this.wireTerrenoEdifica('p2_6_v_b', 'p2_6_v_c');




    this.controlarCheckboxYSelect('p2_6_a_a', 'p2_6_a_b', 'S');
    this.controlarCheckboxYSelect('p2_6_a_a', 'p2_6_a_c', 'S');
    this.controlarCheckboxYSelect('p2_6_a_a', 'p2_6_a_d', 'S');
    this.controlarCheckboxYSelect('p2_6_a_a', 'p2_6_a_e', 'S');

    this.controlarCheckboxYSelect('p2_6_b_a', 'p2_6_b_b', 'S');
    this.controlarCheckboxYSelect('p2_6_b_a', 'p2_6_b_c', 'S');
    this.controlarCheckboxYSelect('p2_6_b_a', 'p2_6_b_d', 'S');
    this.controlarCheckboxYSelect('p2_6_b_a', 'p2_6_b_e', 'S');

    // Letra C
    this.controlarCheckboxYSelect('p2_6_c_a', 'p2_6_c_b', 'S');
    this.controlarCheckboxYSelect('p2_6_c_a', 'p2_6_c_c', 'S');
    this.controlarCheckboxYSelect('p2_6_c_a', 'p2_6_c_d', 'S');
    this.controlarCheckboxYSelect('p2_6_c_a', 'p2_6_c_e', 'S');

// Letra D
    this.controlarCheckboxYSelect('p2_6_d_a', 'p2_6_d_b', 'S');
    this.controlarCheckboxYSelect('p2_6_d_a', 'p2_6_d_c', 'S');
    this.controlarCheckboxYSelect('p2_6_d_a', 'p2_6_d_d', 'S');
    this.controlarCheckboxYSelect('p2_6_d_a', 'p2_6_d_e', 'S');

// Letra E
    this.controlarCheckboxYSelect('p2_6_e_a', 'p2_6_e_b', 'S');
    this.controlarCheckboxYSelect('p2_6_e_a', 'p2_6_e_c', 'S');
    this.controlarCheckboxYSelect('p2_6_e_a', 'p2_6_e_d', 'S');
    this.controlarCheckboxYSelect('p2_6_e_a', 'p2_6_e_e', 'S');

// Letra F
    this.controlarCheckboxYSelect('p2_6_f_a', 'p2_6_f_b', 'S');
    this.controlarCheckboxYSelect('p2_6_f_a', 'p2_6_f_c', 'S');
    this.controlarCheckboxYSelect('p2_6_f_a', 'p2_6_f_d', 'S');
    this.controlarCheckboxYSelect('p2_6_f_a', 'p2_6_f_e', 'S');

// Letra G
    this.controlarCheckboxYSelect('p2_6_g_a', 'p2_6_g_b', 'S');
    this.controlarCheckboxYSelect('p2_6_g_a', 'p2_6_g_c', 'S');
    this.controlarCheckboxYSelect('p2_6_g_a', 'p2_6_g_d', 'S');
    this.controlarCheckboxYSelect('p2_6_g_a', 'p2_6_g_e', 'S');

// Letra H
    this.controlarCheckboxYSelect('p2_6_h_a', 'p2_6_h_b', 'S');
    this.controlarCheckboxYSelect('p2_6_h_a', 'p2_6_h_c', 'S');
    this.controlarCheckboxYSelect('p2_6_h_a', 'p2_6_h_d', 'S');
    this.controlarCheckboxYSelect('p2_6_h_a', 'p2_6_h_e', 'S');

// Letra I
    this.controlarCheckboxYSelect('p2_6_i_a', 'p2_6_i_b', 'S');
    this.controlarCheckboxYSelect('p2_6_i_a', 'p2_6_i_c', 'S');
    this.controlarCheckboxYSelect('p2_6_i_a', 'p2_6_i_d', 'S');
    this.controlarCheckboxYSelect('p2_6_i_a', 'p2_6_i_e', 'S');

// Letra J
    this.controlarCheckboxYSelect('p2_6_j_a', 'p2_6_j_b', 'S');
    this.controlarCheckboxYSelect('p2_6_j_a', 'p2_6_j_c', 'S');
    this.controlarCheckboxYSelect('p2_6_j_a', 'p2_6_j_d', 'S');
    this.controlarCheckboxYSelect('p2_6_j_a', 'p2_6_j_e', 'S');

// Letra K
    this.controlarCheckboxYSelect('p2_6_k_a', 'p2_6_k_b', 'S');
    this.controlarCheckboxYSelect('p2_6_k_a', 'p2_6_k_c', 'S');
    this.controlarCheckboxYSelect('p2_6_k_a', 'p2_6_k_d', 'S');
    this.controlarCheckboxYSelect('p2_6_k_a', 'p2_6_k_e', 'S');

// Letra L
    this.controlarCheckboxYSelect('p2_6_l_a', 'p2_6_l_b', 'S');
    this.controlarCheckboxYSelect('p2_6_l_a', 'p2_6_l_c', 'S');
    this.controlarCheckboxYSelect('p2_6_l_a', 'p2_6_l_d', 'S');
    this.controlarCheckboxYSelect('p2_6_l_a', 'p2_6_l_e', 'S');

// Letra M
    this.controlarCheckboxYSelect('p2_6_m_a', 'p2_6_m_b', 'S');
    this.controlarCheckboxYSelect('p2_6_m_a', 'p2_6_m_c', 'S');
    this.controlarCheckboxYSelect('p2_6_m_a', 'p2_6_m_d', 'S');
    this.controlarCheckboxYSelect('p2_6_m_a', 'p2_6_m_e', 'S');

// Letra N
    this.controlarCheckboxYSelect('p2_6_n_a', 'p2_6_n_b', 'S');
    this.controlarCheckboxYSelect('p2_6_n_a', 'p2_6_n_c', 'S');
    this.controlarCheckboxYSelect('p2_6_n_a', 'p2_6_n_d', 'S');
    this.controlarCheckboxYSelect('p2_6_n_a', 'p2_6_n_e', 'S');

// Letra O
    this.controlarCheckboxYSelect('p2_6_o_a', 'p2_6_o_b', 'S');
    this.controlarCheckboxYSelect('p2_6_o_a', 'p2_6_o_c', 'S');
    this.controlarCheckboxYSelect('p2_6_o_a', 'p2_6_o_d', 'S');
    this.controlarCheckboxYSelect('p2_6_o_a', 'p2_6_o_e', 'S');

// Letra P
    this.controlarCheckboxYSelect('p2_6_p_a', 'p2_6_p_b', 'S');
    this.controlarCheckboxYSelect('p2_6_p_a', 'p2_6_p_c', 'S');
    this.controlarCheckboxYSelect('p2_6_p_a', 'p2_6_p_d', 'S');
    this.controlarCheckboxYSelect('p2_6_p_a', 'p2_6_p_e', 'S');

// Letra Q
    this.controlarCheckboxYSelect('p2_6_q_a', 'p2_6_q_b', 'S');
    this.controlarCheckboxYSelect('p2_6_q_a', 'p2_6_q_c', 'S');
    this.controlarCheckboxYSelect('p2_6_q_a', 'p2_6_q_d', 'S');
    this.controlarCheckboxYSelect('p2_6_q_a', 'p2_6_q_e', 'S');

// Letra R
    this.controlarCheckboxYSelect('p2_6_r_a', 'p2_6_r_b', 'S');
    this.controlarCheckboxYSelect('p2_6_r_a', 'p2_6_r_c', 'S');
    this.controlarCheckboxYSelect('p2_6_r_a', 'p2_6_r_d', 'S');
    this.controlarCheckboxYSelect('p2_6_r_a', 'p2_6_r_e', 'S');

// Letra S
    this.controlarCheckboxYSelect('p2_6_s_a', 'p2_6_s_b', 'S');
    this.controlarCheckboxYSelect('p2_6_s_a', 'p2_6_s_c', 'S');
    this.controlarCheckboxYSelect('p2_6_s_a', 'p2_6_s_d', 'S');
    this.controlarCheckboxYSelect('p2_6_s_a', 'p2_6_s_e', 'S');

// Letra T
    this.controlarCheckboxYSelect('p2_6_t_a', 'p2_6_t_b', 'S');
    this.controlarCheckboxYSelect('p2_6_t_a', 'p2_6_t_c', 'S');
    this.controlarCheckboxYSelect('p2_6_t_a', 'p2_6_t_d', 'S');
    this.controlarCheckboxYSelect('p2_6_t_a', 'p2_6_t_e', 'S');

// Letra U
    this.controlarCheckboxYSelect('p2_6_u_a', 'p2_6_u_b', 'S');
    this.controlarCheckboxYSelect('p2_6_u_a', 'p2_6_u_c', 'S');
    this.controlarCheckboxYSelect('p2_6_u_a', 'p2_6_u_d', 'S');
    this.controlarCheckboxYSelect('p2_6_u_a', 'p2_6_u_e', 'S');

// Letra V
    this.controlarCheckboxYSelect('p2_6_v_a', 'p2_6_v_b', 'S');
    this.controlarCheckboxYSelect('p2_6_v_a', 'p2_6_v_c', 'S');
    this.controlarCheckboxYSelect('p2_6_v_a', 'p2_6_v_d', 'S');
    this.controlarCheckboxYSelect('p2_6_v_a', 'p2_6_v_e', 'S');

  /////////////////////////////////////////////////////////////////////////


    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_2a', 'A');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_3a', 'A');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_4a', 'A');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_5a', 'A');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_6a', 'A');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_7a', 'A');

    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_8a', 'A');
   // this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_9a', 'A');

    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_2b', 'B');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_3b', 'B');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_4b', 'B');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_5b', 'B');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_6b', 'B');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_7b', 'B');

    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_8b', 'B');
   // this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_9b', 'B');


    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_2c', 'C');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_3c', 'C');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_4c', 'C');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_5c', 'C');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_6c', 'C');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_7c', 'C');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_8c', 'C');
    // this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_9c', 'C');


    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_2d', 'D');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_6d', 'D');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_7d', 'D');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_8d', 'D');
    //this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_9d', 'D');

    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_6e', 'E');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_7e', 'E');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_8e', 'E');
    // this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_9e', 'E');

    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_6f', 'F');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_7f', 'F');
    this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_8f', 'F');
    // this.controlarCheckboxYSelect('p2_7_1a', 'p2_7_9f', 'F');

    this.controlarCampoDetalle1('p2_7_7a', 'p2_7_8a', 'S');
    this.controlarCampoDetalle1('p2_7_8a', 'p2_7_9a', 'S');


    this.controlarCampoDetalle1('p2_7_7b', 'p2_7_8b', 'S');
    this.controlarCampoDetalle1('p2_7_8b', 'p2_7_9b', 'S');


    this.controlarCampoDetalle1('p2_7_8c', 'p2_7_9c', 'S');
    this.controlarCampoDetalle1('p2_7_7c', 'p2_7_8c', 'S');

    this.controlarCampoDetalle1('p2_7_8d', 'p2_7_9d', 'S');
    this.controlarCampoDetalle1('p2_7_8e', 'p2_7_9e', 'S');
    this.controlarCampoDetalle1('p2_7_8f', 'p2_7_9f', 'S');


     this.controlarCampoDetalle3('p2_7_7b', 'p2_7_1', 'N');
     this.controlarCampoDetalle3('p2_7_8b', 'p2_7_1', 'N');

    this.controlarCampoDetalle3('p2_7_7c', 'p2_7_1', 'N');
    this.controlarCampoDetalle3('p2_7_8c', 'p2_7_1', 'N');

      this.controlarCampoDetalle3('p2_7_7a', 'p2_7_1', 'N');
    this.controlarCampoDetalle3('p2_7_8a', 'p2_7_1', 'N');

     this.controlarCampoDetalle3('p2_7_7d', 'p2_7_1', 'N');
    this.controlarCampoDetalle3('p2_7_8d', 'p2_7_1', 'N');

     this.controlarCampoDetalle3('p2_7_7e', 'p2_7_1', 'N');
        this.controlarCampoDetalle3('p2_7_8e', 'p2_7_1', 'N');


  // this.controlarCampoDetalle2('p2_7_7f', 'p2_7_1', 'N');
    //this.controlarCampoDetalle2('p2_7_8f', 'p2_7_1', 'N');
    this.controlarCampoDetalle3('p2_7_7f', 'p2_7_1', 'N');
    this.controlarCampoDetalle3('p2_7_8f', 'p2_7_1', 'N');


    this.controlarCampoDetalle1('p2_7_7d', 'p2_7_8d', 'S');
   // this.controlarCampoDetalle1('p2_7_8d', 'p2_7_9d', 'S');


    this.controlarCampoDetalle1('p2_7_7e', 'p2_7_8e', 'S');
   // this.controlarCampoDetalle1('p2_7_8e', 'p2_7_9e', 'S');


    this.controlarCampoDetalle1('p2_7_7f', 'p2_7_8f', 'S');
    //this.controlarCampoDetalle1('p2_7_8f', 'p2_7_9f', 'S');






    this.controlarCampoDetalle1('p2_7_1', 'p2_7_2', 'S');
  
    ////////////////////
    this.controlarCheckboxParaRadio('p2_8_a1', 'p2_8_a2', 'S');
    this.controlarSelectSegunValor('p2_8_a2', 'p2_8_a5', ['A', 'B']);
    this.controlarCampoDetalle1('p2_8_a2', 'p2_8_a3', 'C');
    this.controlarCampoDetalle1('p2_8_a3', 'p2_8_a4', 'S');

    this.controlarCheckboxParaRadio('p2_8_b1', 'p2_8_b2', 'S');
    this.controlarSelectSegunValor('p2_8_b2', 'p2_8_b5', ['A', 'B']);
    this.controlarCampoDetalle1('p2_8_b2', 'p2_8_b3', 'C');
    this.controlarCampoDetalle1('p2_8_b3', 'p2_8_b4', 'S');

    this.controlarCheckboxParaRadio('p2_8_c1', 'p2_8_c2', 'S');
    this.controlarSelectSegunValor('p2_8_c2', 'p2_8_c5', ['A', 'B']);
    this.controlarCampoDetalle1('p2_8_c2', 'p2_8_c3', 'C');
    this.controlarCampoDetalle1('p2_8_c3', 'p2_8_c4', 'S');

    this.controlarCheckboxParaRadio('p2_8_d1', 'p2_8_d2', 'S');
    this.controlarSelectSegunValor('p2_8_d2', 'p2_8_d5', ['A', 'B']);
    this.controlarCampoDetalle1('p2_8_d2', 'p2_8_d3', 'C');
    this.controlarCampoDetalle1('p2_8_d3', 'p2_8_d4', 'S');

    this.controlarCheckboxParaRadio('p2_8_e1', 'p2_8_e2', 'S');
    this.controlarSelectSegunValor('p2_8_e2', 'p2_8_e5', ['A', 'B']);
    this.controlarCampoDetalle1('p2_8_e2', 'p2_8_e3', 'C');
    this.controlarCampoDetalle1('p2_8_e3', 'p2_8_e4', 'S');

    this.controlarCampoDetalle1('p2_10_1', 'p2_10_2', 'S');
    this.controlarCampoDetalle1('p2_10_1', 'p2_10_3', 'S');

    this.controlarCampoDetalle1('p2_11_1', 'p2_11_2', 'S');
    this.controlarCampoDetalle1('p2_11_1', 'p2_11_3', 'S');

 
  this.controlarRadioSiNo('p2_13_1_a', 'p2_13a_2', 'A');
   this.controlarRadioSiNo('p2_13a_2', 'p2_13a_4', 'N');
   this.controlarRadioSiNo('p2_13a_2', 'p2_13a_3', 'S');
   this.controlarRadioSiNo('p2_13a_4', 'p2_13a_5', 'S');

    this.controlarRadioSiNo('p2_13_1_a', 'p2_13b_2', 'B');
    this.controlarRadioSiNo('p2_13b_2', 'p2_13b_4', 'N');
    this.controlarRadioSiNo('p2_13b_2', 'p2_13b_3', 'S');
    this.controlarRadioSiNo('p2_13b_4', 'p2_13b_5', 'S');
    
  

    this.controlarCampoDetalle1('p2_14_3_d', 'p2_14_3_d_detalle', 'S');
    this.controlarCampoDetalle1('p2_14_1', 'p2_14_2', 'S');
    this.controlarCampoDetalle1('p2_14_2', 'p2_14_3_a', 'S');
    this.controlarCampoDetalle1('p2_14_2', 'p2_14_3_b', 'S');
    this.controlarCampoDetalle1('p2_14_2', 'p2_14_3_c', 'S');
    this.controlarCampoDetalle1('p2_14_2', 'p2_14_3_d', 'S');
    this.controlarCampoDetalle1('p2_14_2', 'p2_14_4', 'S');
    this.controlarCampoDetalle1('p2_14_2', 'p2_14_5', 'S');
    this.controlarCampoDetalle1('p2_14_2', 'p2_14_6', 'S');
    //this.controlarCampoDetalle1('p2_14_2', 'p2_14_7', 'S');

  }

 





  
  
  private normalizaRadiosAString(data: any, campos: string[]) {
  campos.forEach(campo => {
    let valor = data[campo];
    // Si es objeto con propiedad 'value', saca el string
    if (typeof valor === 'object' && valor !== null && 'value' in valor) {
      data[campo] = valor.value;
    }

  });
}

  private populateForm(data: any): void {
    if (!data) return;
    this.ficha2Form.patchValue(data);
    this.idFicha = this.ficha2Form.get('idFicha')?.value;
  }


  rehidratarEdificacionB(): void {
  const terrenoCtrl = this.ficha2Form.get('p2_6_b_b')!;
  const edificaCtrl = this.ficha2Form.get('p2_6_b_c')!;
  const terreno = terrenoCtrl.value;

  // 1) reconstruir opciones
  const opts = this.buildOpcionesEdifica(terreno);
  this.opcionesEdificasMap['p2_6_b_c'] = opts;

  // 2) habilitar / deshabilitar
  if (opts.length) edificaCtrl.enable({ emitEvent: false });
  else { edificaCtrl.disable({ emitEvent: false }); edificaCtrl.reset(null, { emitEvent: false }); return; }

  // 3) re-asignar el valor guardado si existe en las opciones
  const saved = edificaCtrl.value;
  const savedNorm = (saved ?? '').trim().toUpperCase();
  const exists = opts.map(o => o.trim().toUpperCase()).includes(savedNorm);

  if (exists) {
    // asegura coincidencia exacta con compareWith
    if ((saved ?? '').trim().toUpperCase() !== savedNorm) {
      edificaCtrl.setValue(savedNorm, { emitEvent: false });
    }
  } else {
    edificaCtrl.reset(null, { emitEvent: false });
  }
}




  // --- MÉTODOS PÚBLICOS (ACCIONES DE USUARIO) ---

  // guardarSeccion(estado: 'C' | 'I'): void {
  //   if (estado === 'C' && this.ficha2Form.invalid) {
  //     this.ficha2Form.markAllAsTouched();
  //     Swal.fire('Formulario Incompleto', 'Por favor, complete todos los campos requeridos.', 'warning');
  //     return;
  //   }

  //   const seccionData = this.prepareSaveData(estado);
  //   this.fichaService.guardarFichaSeccion2(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
  //     next: (respuesta) => {
  //       this.onGuardar.emit();
  //       this.onEstadoActualizado.emit(seccionData.estado_s2);
  //       Swal.fire({
  //         icon: 'success',
  //         title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
  //         showConfirmButton: false,
  //         timer: 1500
  //       });
  //     },
  //     error: (err) => {
  //       console.error(`Error al guardar sección 2 con estado ${estado}:`, err);
  //       Swal.fire('Error', 'No se pudo guardar la Sección 2.', 'error');
  //     }
  //   });
  // }

   private normalizaNumericosParaSelect(obj: any, campos: string[]) {
    campos.forEach(campo => {
      if (obj[campo] !== null && obj[campo] !== undefined && obj[campo] !== '') {
        obj[campo] = parseInt(obj[campo], 10);
      }
    });
  }


 public validarSeccion(): void {
   const estado = this.ficha2Form.get('estado_s2')?.value;
   const idFicha = this.idFicha;

   if (!idFicha) {
     Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
     return;
   }

   if (estado !== 'C') {
     Swal.fire({
       icon: 'warning',
       title: 'Validación no permitida',
       text: 'La sección 2 debe estar guardada como "Completa" para poder validarla.',
     });
     return;
   }

   const payload = { idFichas2: idFicha, valida_s2: '1' };


   this.fichaService.validarFichaSeccion2(payload)
     .pipe(takeUntil(this.destroy$))
     .subscribe({
       next: () => {
         this.ficha2Form.get('valida_s2')?.setValue('1');
         this.seccionValidada.emit();
         Swal.fire({ icon: 'success', title: 'Sección 2 Validada', showConfirmButton: false, timer: 2000 });
       },
       error: (err) => {
         console.error('Error al validar la sección 2:', err);
         Swal.fire('Error', 'No se pudo validar la sección 2.', 'error');
       }
   });
 }



private controlarCheckboxYSelect(checkboxName: string, selectName: string, valorHabilitado: any): void {
  const checkboxControl = this.ficha2Form.get(checkboxName);
  if (!checkboxControl) return;

  checkboxControl.valueChanges.pipe(
    startWith(checkboxControl.value),
    takeUntil(this.destroy$)
  ).subscribe(value => {
    const selectControl = this.ficha2Form.get(selectName);
    if (selectControl) {
      if (value === valorHabilitado) {
        // --- Si se cumple la condición ---
        selectControl.enable({ emitEvent: false });
        selectControl.setValidators([Validators.required]); // <-- 1. AÑADE el validador 'required'
      } else {
        // --- Si NO se cumple la condición ---
        selectControl.reset(null, { emitEvent: false });
        selectControl.disable({ emitEvent: false });
        selectControl.clearValidators(); // <-- 2. QUITA todos los validadores
      }
      // 3. Notifica a Angular para que re-evalúe el estado de validación del control
      selectControl.updateValueAndValidity({ emitEvent: false });
    }
  });
}



private vincularRadios(radioTriggerName: string, radioTargetName: string, valorHabilitado: any): void {
  const triggerControl = this.ficha2Form.get(radioTriggerName);
  if (!triggerControl) return;

  triggerControl.valueChanges.pipe(
    startWith(triggerControl.value),
    takeUntil(this.destroy$)
  ).subscribe(value => {
    const targetControl = this.ficha2Form.get(radioTargetName);
    if (targetControl) {
      if (value === valorHabilitado) {
        // --- Si se cumple la condición ---
        targetControl.enable({ emitEvent: false });
        targetControl.setValidators([Validators.required]); // AÑADE el validador 'required'
      } else {
        // --- Si NO se cumple la condición ---
        targetControl.reset(null, { emitEvent: false });
        targetControl.disable({ emitEvent: false });
        targetControl.clearValidators(); // QUITA todos los validadores
      }
      // Notifica a Angular para que re-evalúe el estado del control
      targetControl.updateValueAndValidity({ emitEvent: false });
    }
  });
}

  cargarTerrenos(): void {
    if (!this.idFicha) return;
    this.fichaService.listarTerrenosPorFicha(this.idFicha).pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => this.terrenos = data,
      error: (err) => console.error('Error al cargar terrenos', err)
    });
  }


// private cargarEdificas(): void {
//   if (!this.idFicha) return;

//   (this.fichaService.listarTerrenosPorFichaE(this.idFicha) as Observable<EdificaDto[]>)
//     .pipe(
//       takeUntil(this.destroy$),
//       catchError((err: any) => {
//         console.error('Error al cargar edificaciones 2.2:', err);
//         this.edificaciones22 = [];
//         this.cdr.markForCheck();
//         return of<EdificaDto[]>([]);
//       })
//     )
//     .subscribe((data: EdificaDto[]) => {
//       this.edificaciones22 = data ?? [];

//       // ⚠️ AQUI rehidratas, cuando YA tienes datos
//       const letras = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v']; // ← agrega 'u'

//       letras.forEach(letra => {
//         const terrCtrl = this.ficha2Form.get(`p2_6_${letra}_b`);
//         const ediCtrl  = this.ficha2Form.get(`p2_6_${letra}_c`);

//         // 1) Re-emite terreno para reconstruir opciones del select de edificación
//         if (terrCtrl) terrCtrl.setValue(terrCtrl.value, { emitEvent: true });

//         // 2) Recoloca el valor guardado de edificación SIN emitir (ya habrá opciones)
//         if (ediCtrl)  ediCtrl.setValue(ediCtrl.value,  { emitEvent: false });
//       });

//       // si tienes lógica extra, llámala AQUÍ (después de tener opciones)
//       if (this.afterCargarEdificas) this.afterCargarEdificas();

//       this.cdr.markForCheck();
//     });
// }


private cargarEdificas(): void {
  if (!this.idFicha) return;

  (this.fichaService.listarTerrenosPorFichaE(this.idFicha) as Observable<EdificaDto[]>)
    .pipe(
      takeUntil(this.destroy$),
      catchError(err => { console.error('Error 2.2:', err); this.edificaciones22 = []; return of<EdificaDto[]>([]); })
    )
    .subscribe((data: EdificaDto[]) => {
      this.edificaciones22 = data ?? [];

      // 🔽 Rehidrata cada par sin disparar valueChanges del terreno
      const letras = 'abcdefghijklmnopqrstuv'.split('');
      letras.forEach(l => {
        const tName = `p2_6_${l}_b`;
        const eName = `p2_6_${l}_c`;
        const tCtrl = this.ficha2Form.get(tName);
        const eCtrl = this.ficha2Form.get(eName);
        if (!tCtrl || !eCtrl) return;

        const terr = this.norm(tCtrl.value);
        const saved = this.norm(eCtrl.value);

        const opts = this.buildOpcionesEdifica(terr);       // ya normaliza
        this.opcionesEdificasMap[eName] = opts;

        if (opts.length) {
          eCtrl.enable({ emitEvent: false });
          const inOpts = opts.map(this.norm).includes(saved);
          eCtrl.setValue(inOpts ? saved : null, { emitEvent: false });
        } else {
          eCtrl.disable({ emitEvent: false });
          eCtrl.reset(null, { emitEvent: false });
        }
      });

      this.cdr.markForCheck();
    });
}

  cargarEdificas3(): void {
    if (!this.idFicha) return;
    this.fichaService.listarTerrenosPorFichaE3(this.idFicha).pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => this.edificaciones23 = data,
      error: (err) => console.error('Error al cargar edificaciones 2.3', err)
    });
  }

  cargarServicios(): void {
    if (!this.idFicha) return;
    this.fichaService.listarServiciosPorFichaE(this.idFicha).pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => this.servicios1 = data,
      error: (err) => console.error('Error al cargar servicios 2.9', err)
    });
  }

  abrirModal(component: any, config: any, callback: (result: any) => void): void {
    if (!this.idFicha) return;
    const dialogRef = this.dialog.open(component, { ...config, data: { ...config.data, idFicha: this.idFicha } });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe(callback);
  }



  // --- MÉTODOS PRIVADOS DE UTILIDAD ---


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

  private transformarValoresCheckbox(formData: any): any {
    const transformedData = { ...formData };
    Object.keys(transformedData).forEach(key => {
      if (typeof transformedData[key] === 'boolean') {
        transformedData[key] = transformedData[key] ? 'S' : '';
      }
    });
    return transformedData;
  }

  public validarLongitudMaxima(controlName: string, maxLength: number): void {
    const control = this.ficha2Form.get(controlName);
    if (control && control.value && control.value.length > maxLength) {
      control.setValue(control.value.slice(0, maxLength), { emitEvent: false });
    }
  }




  public tieneRolEspecialista(): boolean {
    const roles = this.authService.getRoles();
    return roles.includes('ESPECIALISTA');
  }







 eliminarServicio(servi: any): void {
  Swal.fire({
    title: '¿Eliminar Servicio?',
    text: 'Esta acción no se puede deshacer',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar'
  }).then(result => {
    if (result.isConfirmed) {
      const idFicha = this.ficha2Form.get('idFicha')?.value;

      this.fichaService.eliminarServicio(servi.id29, idFicha).subscribe({
        next: () => {
          Swal.fire('Eliminado', 'Servicio eliminado correctamente', 'success');
          this.cargarServicios();
        },
        error: () => {
          Swal.fire('Error', 'No se pudo eliminar', 'error');
        }
      });
    }
  });
}


  actualizarServicio(servi: any): void {
  const dialogRef = this.dialog.open(ServiciosEdificaComponent, {
    width: '800px',
    disableClose: true,
    data: servi
  });

  dialogRef.afterClosed().subscribe(fueExitoso => {
    if (fueExitoso === true) {

      Swal.fire('Actualizado', 'La edificación fue actualizada correctamente.', 'success');
      this.cargarServicios();
    }
  });
}

abrirModalEdificacion2_9(): void {
  const dialogRef = this.dialog.open(ServiciosEdificaComponent, {
    width: '800px',
    disableClose: true,
    data: { idFicha: this.ficha2Form.get('idFicha')?.value }
  });

  dialogRef.afterClosed().subscribe(fueExitoso => {
    // Si el diálogo devuelve 'true'...
    if (fueExitoso === true) {
      // ESTA LÍNEA ES LA PRUEBA. ¿APARECE EN LA CONSOLA?
      console.log('✅ Diálogo de Servicios cerrado con éxito. Iniciando recarga...');
        setTimeout(() => { this.cargarServicios(); }, 100); // Pequeño retraso de 100ms
      this.cargarServicios(); // Llamamos a la recarga
    }
  });
}



actualizarTerrenoE3(edificacion: any): void {
  const dialogRef = this.dialog.open(TerrenoEdifica3Component, {
    width: '600px',
    disableClose: true, 
    data: edificacion
  });

  dialogRef.afterClosed().subscribe(fueExitoso => {
    if (fueExitoso === true) {
 
      Swal.fire('Actualizado', 'La edificación fue actualizada correctamente.', 'success');
      this.cargarEdificas3(); 
    }
  });
}

  eliminarEdificacion3(edificacion: any): void {
    Swal.fire({
      title: '¿Eliminar terreno?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        this.fichaService.eliminarTerrenoE3(edificacion.id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'Terreno eliminado correctamente', 'success');
            this.cargarEdificas3();
          },
          error: () => {
            Swal.fire('Error', 'No se pudo eliminar', 'error');
          }
        });
      }
    });
  }


  // eliminarEdificacion(edificacion: any): void {
  //   Swal.fire({
  //     title: '¿Eliminar terreno?',
  //     text: 'Esta acción no se puede deshacer',
  //     icon: 'warning',
  //     showCancelButton: true,
  //     confirmButtonText: 'Sí, eliminar',
  //     cancelButtonText: 'Cancelar'
  //   }).then(result => {
  //     if (result.isConfirmed) {
  //       this.fichaService.eliminarEdificacionPorId(edificacion.id).subscribe({
  //         next: () => {
  //           Swal.fire('Eliminado', 'Terreno eliminado correctamente', 'success');
  //           this.cargarEdificas();
  //         },
  //         error: () => {
  //           Swal.fire('Error', 'No se pudo eliminar', 'error');
  //         }
  //       });
  //     }
  //   });
  // }

eliminarEdificacion(edificacion: EdificaDto): void {
  const id = edificacion?.idEdifica;

  if (id == null) {
    console.error('La fila no tiene idEdifica:', edificacion);
    Swal.fire('Error', 'No se puede eliminar porque falta el ID de la edificación.', 'error');
    return;
  }

  Swal.fire({
    title: '¿Eliminar edificación?',
    text: 'Esta acción no se puede deshacer',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar'
  }).then(result => {
    if (result.isConfirmed) {
      this.fichaService.eliminarEdificacionPorId(id).subscribe({
        next: () => {
          Swal.fire('Eliminado', 'Edificación eliminada correctamente', 'success');
          this.cargarEdificas();
        },
        error: (e) => {
          console.error('Error al eliminar', e);
          Swal.fire('Error', 'No se pudo eliminar', 'error');
        }
      });
    }
  });
}

// actualizarTerrenoE(edificacion: any): void {
//     const dialogRef = this.dialog.open(TerrenoEdifica1Component, {
//       width: '600px',
//       data: edificacion
//     });

//     dialogRef.afterClosed().subscribe(result => {
//       if (result) {
//         result.id = edificacion.id;
//         result.idFicha = this.ficha2Form.get('idFicha')?.value;
//         this.fichaService.actualizarTerrenoE(result).subscribe({
//           next: () => {
//             Swal.fire('Actualizado', 'El terreno fue actualizado.', 'success');
//             this.cargarEdificas();
//              this.cargarEdificas3();
//           },
//           error: () => {
//             Swal.fire('Error', 'No se pudo actualizar.', 'error');
//           }
//         });
//       }
//     });
//   }

  actualizarTerrenoE(edificacion: EdificaDto): void {
    const dialogRef = this.dialog.open(TerrenoEdifica1Component, {
      width: '800px', // Se ajusta el ancho
      // Se pasa una copia del objeto edificación junto con el idFicha
      data: { ...edificacion, idFicha: this.ficha2Form.get('idFicha')?.value }
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe(result => {
      // Si el modal se cerró con un resultado exitoso (true)
      if (result) {
        Swal.fire('Actualizado', 'La edificación fue actualizada correctamente.', 'success');
        this.refrescarTablasEdificacion();
      }
    });
  }





  // === Helpers robustos para convertir a número decimal (soporta "123,45") ===
private toNumber(val: unknown): number {
  if (typeof val === 'number') return isFinite(val) ? val : 0;
  if (val == null) return 0;
  const n = parseFloat(String(val).replace(',', '.'));
  return isFinite(n) ? n : 0;
}

// === Códigos únicos para iterar abajo de cada tabla ===
get codigosTerreno(): string[] {
  const set = new Set(this.terrenos?.map(t => t.codigo) ?? []);
  return Array.from(set).sort();
}

get codigosTerrenoEnEdificaciones(): string[] {
  const set = new Set(this.edificaciones22?.map(e => e.terrenoCodigo) ?? []);
  return Array.from(set).sort();
}

// === Totales por código (tabla 2.1 - Terrenos) ===
getTotalAreaTechadaTerrenos(codigo: string): number {
  return (this.terrenos ?? [])
    .filter(t => t.codigo === codigo)
    .reduce((acc, t) => acc + this.toNumber(t.areaTechada), 0);
}

// === Totales por código (tabla 2.2 - Edificaciones) ===
getTotalAreaTechadaEdificaciones(codigo: string): number {
  return (this.edificaciones22 ?? [])
    .filter(e => e.terrenoCodigo === codigo)
    .reduce((acc, e) => acc + this.toNumber(e.areaTechada), 0);
}

/////////////////////////HELPERS PARA OBLIGAR A CORREGIR SI TOTALES EDIFICACIONES ES MAYOR A TOTAL TERRENO///////////////////////////////////

// === Set unión de códigos para comparar ===
private unionCodigos(): string[] {
  const a = new Set(this.codigosTerreno);
  for (const c of this.codigosTerrenoEnEdificaciones) a.add(c);
  return Array.from(a).sort();
}

// ¿Edificaciones supera a Terrenos para un código?
isOver(cod: string): boolean {
  return this.getTotalAreaTechadaEdificaciones(cod) > this.getTotalAreaTechadaTerrenos(cod);
}

// Lista de conflictos para mostrar mensaje y bloquear guardado
get conflictosArea(): Array<{ codigo: string; terreno: number; edific: number; diff: number }> {
  return this.unionCodigos()
    .map(cod => {
      const terreno = this.getTotalAreaTechadaTerrenos(cod);
      const edific = this.getTotalAreaTechadaEdificaciones(cod);
      return { codigo: cod, terreno, edific, diff: +(edific - terreno).toFixed(2) };
    })
    .filter(x => x.edific > x.terreno);
}

hasConflictos(): boolean {
  return this.conflictosArea.length > 0;
}

// Úsalo en tu guardar() ANTES de enviar al backend
validarTotalesAntesDeGuardar(): boolean {
  if (this.hasConflictos()) {
    // aquí puedes usar MatSnackBar o SweetAlert
    // this.snackBar.open('Corrige los totales...', 'Cerrar', { duration: 4000 });
    return false;
  }
  return true;
}

//////////////////////////////////////////// FIN HELPER ///////////////////////////////////////////////////////////////////

    ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

// abrirModalEdificacion(): void {
//   const dialogRef = this.dialog.open(TerrenoEdifica1Component, {
//     width: '800px',
//     data: { idFicha: this.ficha2Form.get('idFicha')?.value }
//   });

//   dialogRef.componentInstance.edificacionGuardada.subscribe(() => {
//     this.refrescarTablasEdificacion(); //recarga la tabla
//   });
// }
// === DEBUG HELPERS (poner DENTRO de la clase, fuera de cualquier método) ===
// Dejamos públicos y como arrow functions para que el template pueda llamarlos sin error.


////////////VINCULACION TERRENO - EDIFICACIONES SELECT - DECLARACIONES 1)//////////////
// === DEBUG HELPERS (visibles desde plantilla) ===



// g = (label: string) => {
//   if (!this.DBG) return;
//   if (typeof console.groupCollapsed === 'function') {
//     console.groupCollapsed('[F2] ' + label);
//   } else {
//     console.log('[F2]', '--- ' + label + ' ---');
//   }
// };

// gEnd = () => {
//   if (!this.DBG) return;
//   if (typeof console.groupEnd === 'function') {
//     console.groupEnd();
//   }
// };

////////////VINCULACION TERRENO - EDIFICACIONES SELECT //////////////
private norm(v: any): string {
  return (v ?? '').toString().trim().toUpperCase();
}

private initCascade(terrenoCtrlName: string, edificaCtrlName: string): void {
  const tCtrl = this.ficha2Form.get(terrenoCtrlName);
  const eCtrl = this.ficha2Form.get(edificaCtrlName);
  if (!tCtrl || !eCtrl) return;

  eCtrl.disable({ emitEvent: false });

  let prevTerreno = this.norm(tCtrl.value);

  tCtrl.valueChanges
    .pipe(startWith(tCtrl.value))
    .subscribe((codigo: string | null) => {
      const terr = this.norm(codigo);
      const opts = this.buildOpcionesEdifica(terr);               // ya normaliza a UPPER
      this.opcionesEdificasMap[edificaCtrlName] = opts;

      // habilita / deshabilita
      if (opts.length) eCtrl.enable({ emitEvent: false });
      else { eCtrl.disable({ emitEvent: false }); }

      // solo resetea si el terreno realmente cambió y el valor NO está en opciones
      const valNorm = this.norm(eCtrl.value);
      const inOpts  = opts.map(this.norm).includes(valNorm);
      const terrenoCambio = this.norm(prevTerreno) !== terr;

      if (terrenoCambio && !inOpts) {
        eCtrl.reset(null, { emitEvent: false });
      }
      prevTerreno = terr;
    });
}

  /** Calcula opciones únicas y ordenadas E1..E10 para el terreno+ficha */
//   private buildOpcionesEdifica(codigoTerreno: string | null): string[] {
//   this.g('buildOpcionesEdifica');
//   this.d('Entrada codigoTerreno:', codigoTerreno);
//   this.d('idFichaActual (para filtrar):', this.idFichaActual);

//   if (!codigoTerreno) { this.gEnd(); return []; }
//   if (!this.edificaciones22?.length) {
//     console.warn('⚠️ edificaciones22 vacío o no cargado');
//     this.gEnd();
//     return [];
//   }

//   this.d('Muestra edificaciones22 (max 5):');
//   console.table(this.edificaciones22.slice(0, 5));

//   const idf = this.idFichaActual;
//   const opcionesRaw = this.edificaciones22
//     .filter(e =>
//       e.terrenoCodigo === codigoTerreno &&
//       (idf != null ? e.idFicha === idf : true) // ← Fallback si idFichaActual está indefinido
//     )
//     .map(e => e.edifica)
//     .filter(Boolean);

//   this.d('Opciones RAW:', opcionesRaw);

//   const opciones = this.uniqueAndSort(opcionesRaw);
//   this.d('Opciones ÚNICAS + ORDEN:', opciones);
//   this.gEnd();
//   return opciones;
// }



private buildOpcionesEdifica(codigoTerreno: string | null): string[] {
  const t = (codigoTerreno ?? '').trim().toUpperCase();
  if (!t || !this.edificaciones22?.length) return [];
  const idf = this.idFichaActual; // si lo tienes; si no, quita el filtro por idFicha
  const raw = this.edificaciones22
    .filter(e => (e.terrenoCodigo ?? '').trim().toUpperCase() === t && (idf != null ? e.idFicha === idf : true))
    .map(e => (e.edifica ?? '').trim().toUpperCase())
    .filter(Boolean);

  const uniq = Array.from(new Set(raw));
  return uniq.sort((a, b) => {
    const na = parseInt(a.replace(/\D+/g, ''), 10), nb = parseInt(b.replace(/\D+/g, ''), 10);
    const an = !isNaN(na), bn = !isNaN(nb);
    if (an && bn) return na - nb;
    if (an && !bn) return -1;
    if (!an && bn) return 1;
    return a.localeCompare(b);
  });
}


private uniqueAndSort(arr: string[]): string[] {
  const uniq = Array.from(new Set(arr));
  return uniq.sort(this.sortEdifica);
}

private sortEdifica(a: string, b: string): number {
  const na = parseInt(a.replace(/\D+/g, ''), 10);
  const nb = parseInt(b.replace(/\D+/g, ''), 10);
  const aNum = !isNaN(na), bNum = !isNaN(nb);
  if (aNum && bNum) return na - nb;
  if (aNum && !bNum) return -1;
  if (!aNum && bNum) return 1;
  return a.localeCompare(b);
}




  abrirModalEdificacion(): void {
    const dialogRef = this.dialog.open(TerrenoEdifica1Component, {
      width: '800px', // Se ajusta el ancho
      data: { idFicha: this.ficha2Form.get('idFicha')?.value } // Se pasa el idFicha al modal
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe(result => {
      // Si el modal se cerró con un resultado exitoso (true)
      if (result) {
        Swal.fire('Registrado', 'La edificación fue registrada correctamente.', 'success');
        this.refrescarTablasEdificacion();
      }
    });
  }

  refrescarTablasEdificacion(): void {
  this.cargarEdificas();   // Recarga tabla 2.2
  this.cargarEdificas3();  // Recarga tabla 2.3
  this.cargarServicios(); 
}



abrirModalTerreno(): void {
  const idFicha = this.ficha2Form.get('idFicha')?.value;

  const dialogRef = this.dialog.open(TerrenoModalComponent, {
    width: '600px',
    data: { idFicha }
  });

  dialogRef.afterClosed().subscribe(resultado => {
    if (resultado) {
      resultado.idFicha = idFicha;

      this.fichaService.guardarTerreno(resultado).subscribe({
        next: () => {
          Swal.fire('Terreno guardado', '', 'success');
          this.cargarTerrenos(); // recarga la tabla
        },
        error: () => {
          Swal.fire('Error al guardar terreno', '', 'error');
        }
      });
    }
  });
}


 eliminarTerreno(terreno: any): void {
  Swal.fire({
    title: '¿Eliminar terreno?',
    text: 'Esta acción no se puede deshacer',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar'
  }).then(result => {
    if (result.isConfirmed) {
      const idFicha = this.ficha2Form.get('idFicha')?.value;

      this.fichaService.eliminarTerreno(terreno.idTerreno, idFicha).subscribe({
        next: () => {
          Swal.fire('Eliminado', 'Terreno eliminado correctamente', 'success');
          this.cargarTerrenos();
        },
        error: () => {
          Swal.fire('Error', 'No se pudo eliminar', 'error');
        }
      });
    }
  });
}


editarTerreno(terreno: any): void {
    const dialogRef = this.dialog.open(TerrenoModalComponent, {
      width: '600px',
      data: terreno
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        result.idTerreno = terreno.idTerreno;
        result.idFicha = this.ficha2Form.get('idFicha')?.value;
        this.fichaService.actualizarTerreno(result).subscribe({
          next: () => {
            Swal.fire('Actualizado', 'El terreno fue actualizado.', 'success');
            this.cargarTerrenos();
          },
          error: () => {
            Swal.fire('Error', 'No se pudo actualizar.', 'error');
          }
        });
      }
    });
  }

  // // 2. Modifica esta función para que llene la lista
  // private verificarCamposInvalidos(): void {
  //   this.listaDeErrores = []; // Reinicia la lista
  //   Object.keys(this.ficha2Form.controls).forEach(nombreControl => {
  //     const control = this.ficha2Form.get(nombreControl);
  //     if (control && control.invalid) {
  //       // En lugar de console.log, añade el nombre a la lista
  //       this.listaDeErrores.push(nombreControl);
  //     }
  //   });
  // }


  private verificarCamposInvalidos(): void {
       this.listaDeErrores = []; // Reinicia la lista
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO ---');
    Object.keys(this.ficha2Form.controls).forEach(nombreControl => {
      const control = this.ficha2Form.get(nombreControl);
      if (control && control.invalid) {
          this.listaDeErrores.push(nombreControl);

      }
    });
    console.warn('--- FIN DE VERIFICACIÓN ---');
  }



// private verificarCamposInvalidos(): void {
//   // 1. Crea un arreglo para guardar los nombres de los campos inválidos.
//   const camposInvalidos: string[] = [];

//   // 2. Itera sobre los controles del formulario para encontrar los inválidos.
//   Object.keys(this.ficha2Form.controls).forEach(nombreControl => {
//     const control = this.ficha2Form.get(nombreControl);
//     if (control && control.invalid) {
//       camposInvalidos.push(nombreControl);
//     }
//   });

//   // 3. Si se encontraron campos inválidos, muestra el SweetAlert.
//   if (camposInvalidos.length > 0) {
//     // Formatea la lista de campos para mostrarla con saltos de línea.
//     const listaHtml = camposInvalidos
//       .map(campo => `<strong>- ${campo}</strong>`)
//       .join('<br>');

//     Swal.fire({
//       icon: 'warning',
//       title: 'Formulario Inválido',
//       html: `
//         <p class="text-start">Por favor, complete los siguientes campos requeridos:</p>
//         <div class="alert alert-danger text-start mt-2 py-2 px-3">
//           ${listaHtml}
//         </div>
//       `,
//       confirmButtonText: 'Entendido'
//     });
//   }
// }

 private controlarRadioSiNo(
    radioControlName: string,
    detalleControlName: string,
    habilitarValor: string
  ): void {
    const radio = this.ficha2Form.get(radioControlName);
    const detalle = this.ficha2Form.get(detalleControlName);
    if (!radio || !detalle) return;

    const aplicar = () => {
      const bloqueado = this.camposBloqueadosPorCheckbox.has(detalleControlName);

      if (radio.value !== habilitarValor) {
        detalle.reset();
        detalle.disable({ onlySelf: true });
      } else if (!bloqueado) {
        detalle.enable({ onlySelf: true });
      }
      // Si está bloqueado por checkbox, no lo habilita
    };

    setTimeout(() => aplicar(), 0);
    radio.valueChanges.subscribe(() => aplicar());
  }
  
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  private controlarCampoDetalle1(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
    const radioControl = this.ficha2Form.get(radioControlName);
    if (!radioControl) return;

    radioControl.valueChanges.pipe(
        startWith(radioControl.value),
        takeUntil(this.destroy$)
    ).subscribe(value => {
        const detalleControl = this.ficha2Form.get(detalleControlName);
        if (detalleControl) {
            if (value === habilitarValor) {
                detalleControl.enable({ emitEvent: false });
            } else {
                detalleControl.reset(null, { emitEvent: false }); // Resetea a null
                detalleControl.disable({ emitEvent: false });
            }
        }
    });
  }
//////////////////////////////////////////////////////
private camposHabilitados: { [detalle: string]: { [radio: string]: boolean } } = {};

  private controlarCampoDetalle2(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
  const radioControl = this.ficha2Form.get(radioControlName);
  if (!radioControl) return;

  // Inicializa el estado si no existe
  if (!this.camposHabilitados[detalleControlName]) {
    this.camposHabilitados[detalleControlName] = {};
  }

  radioControl.valueChanges.pipe(
    startWith(radioControl.value),
    takeUntil(this.destroy$)
  ).subscribe(value => {
    console.log('[DEBUG]', JSON.stringify(this.camposHabilitados[detalleControlName]));

    // Guarda el estado de este radio para este detalle
    this.camposHabilitados[detalleControlName][radioControlName] = (value === habilitarValor);

    const detalleControl = this.ficha2Form.get(detalleControlName);
    if (detalleControl) {
      // Verifica si al menos UNO está en true
      const alMenosUno = Object.values(this.camposHabilitados[detalleControlName]).some(v => v);
      if (alMenosUno) {
        detalleControl.enable({ emitEvent: false });
      } else {
        detalleControl.reset(null, { emitEvent: false });
        detalleControl.disable({ emitEvent: false });
      }
    }
  });
}



private controlarCampoDetalle3(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
  const radioControl = this.ficha2Form.get(radioControlName);
  if (!radioControl) return;

  // Inicializa el estado si no existe
  if (!this.camposHabilitados[detalleControlName]) {
    this.camposHabilitados[detalleControlName] = {};
  }

  radioControl.valueChanges.pipe(
    startWith(radioControl.value),
    takeUntil(this.destroy$)
  ).subscribe(value => {
    // Guarda el estado de este radio para este detalle
    this.camposHabilitados[detalleControlName][radioControlName] = (value === habilitarValor);

    const detalleControl = this.ficha2Form.get(detalleControlName);
    if (detalleControl) {
      // Verifica si al menos UNO está en true
      const alMenosUno = Object.values(this.camposHabilitados[detalleControlName]).some(v => v);
      
      if (alMenosUno) {
        detalleControl.enable({ emitEvent: false });
        // --- 1. AÑADE EL VALIDADOR 'required' ---
        detalleControl.setValidators([Validators.required]);
      } else {
        detalleControl.reset(null, { emitEvent: false });
        detalleControl.disable({ emitEvent: false });
        // --- 2. QUITA TODOS LOS VALIDADORES ---
        detalleControl.clearValidators();
      }
      
      // --- 3. ACTUALIZA EL ESTADO DE VALIDACIÓN DEL CONTROL ---
      detalleControl.updateValueAndValidity({ emitEvent: false });
    }
  });
}



////////////////////////////////////////////////////////////////

  private setupCheckboxDependency(
    controlPrincipal: string,
    controlDependiente: string,
    valorActivador: any = 'S'
  ): void {
    this.ficha2Form.get(controlPrincipal)?.valueChanges.subscribe(value => {
      const dependiente = this.ficha2Form.get(controlDependiente);
      if (value === valorActivador) {
        dependiente?.disable();
        dependiente?.reset();
      } else {
        dependiente?.enable();
      }
    });
  }

  private controlarHabilitacionPorValorN(
    controlesPrincipalesNames: string[],
    controlesDependientesNames: string[],
    valorHabilitador: any = 'N'
  ): void {
    const controlesPrincipales = controlesPrincipalesNames
      .map(name => this.ficha2Form.get(name))
      // Esta guarda de tipo es más explícita y segura que .filter(Boolean)
      .filter((c): c is AbstractControl => c !== null && c !== undefined);

    if (controlesPrincipales.length === 0) {
      console.warn('Ningún control principal encontrado para controlar la habilitación.');
      return;
    }

    // Escuchamos los cambios de CUALQUIERA de los controles principales.
    merge(...controlesPrincipales.map(c => c.valueChanges)).pipe(
      startWith(null), // Para ejecutar la lógica al inicio
      takeUntil(this.destroy$)
    ).subscribe(() => {
      const algunoTieneValorHabilitador = controlesPrincipales.some(ctrl => ctrl.value === valorHabilitador);

      controlesDependientesNames.forEach(depName => {
        const depControl = this.ficha2Form.get(depName);
        if (depControl) {
          if (algunoTieneValorHabilitador) {
            depControl.enable({ emitEvent: false });
          } else {
            depControl.reset(null, { emitEvent: false });
            depControl.disable({ emitEvent: false });
          }
        }
      });
    });
  }


 private controlarCheckboxParaRadio(checkboxControlName: string, radioControlName: string, valorQueHabilita: any): void {
    const checkboxControl = this.ficha2Form.get(checkboxControlName);
    const radioControl = this.ficha2Form.get(radioControlName);

    if (!checkboxControl || !radioControl) {
        console.warn(`Controles no encontrados para la dependencia: ${checkboxControlName} -> ${radioControlName}`);
        return;
    }

    checkboxControl.valueChanges.pipe(
        startWith(checkboxControl.value), // Ejecuta la lógica al inicio
        takeUntil(this.destroy$)          // Previene fugas de memoria
    ).subscribe(value => {
        if (value === valorQueHabilita) {
            radioControl.enable({ emitEvent: false });
        } else {
            radioControl.reset(null, { emitEvent: false }); // Resetea a null
            radioControl.disable({ emitEvent: false });
        }
    });
  }

    private controlarSelectSegunValor(checkboxName: string, selectName: string, valoresHabilitados: any[]): void {
    this.ficha2Form.get(checkboxName)?.valueChanges.subscribe((value) => {
      const selectControl = this.ficha2Form.get(selectName);

      if (valoresHabilitados.includes(value)) {
        selectControl?.enable();
      } else {
        selectControl?.reset();
        selectControl?.disable();
      }
    });
  }

   limitarDigitosTextarea(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value; // Obtener el valor actual del input
    // Limitar la longitud del valor al máximo permitido
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength); // Truncar al máximo
    }
  }

    limitarDigitos(event: Event, maxDigits: number): void {
    const input = event.target as HTMLInputElement;
    const valor = input.value.replace(/\D/g, '');
    if (valor.length > maxDigits) {
      input.value = valor.slice(0, maxDigits);
    } else {
      input.value = valor;
    }
  }

// --- LÓGICA DE GUARDADO ---
  public guardarSeccion2(): void {
    this.guardarDatos('C'); // Guardado completo
  }
  public guardarSeccion2Incompleta(): void {
    this.guardarDatos('I'); // Guardado parcial
  }



  /**
   * MEJORA: Se refactoriza el método para usar async/await, proporcionando
   * una experiencia de usuario más fluida con las alertas.
   */
  private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
     this.listaDeErrores = [];

    if (estado === 'C' && this.ficha2Form.invalid) {
      this.ficha2Form.markAllAsTouched();
      this.verificarCamposInvalidos();
      Swal.fire('Formulario Inválido', 'Por favor, complete todos los campos requeridos.', 'warning');
      return;
    }

     if (!this.validarTotalesAntesDeGuardar()) {
    // opcional: scroll al bloque de error
    document.getElementById('bloque-errores-edificaciones')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }


    // 1. Mostrar la alerta de "cargando"
    Swal.fire({
      title: 'Guardando...',
      text: 'Por favor espere',
      backdrop: `rgba(0, 0, 0, 0.69)`,
      allowOutsideClick: false,
      showConfirmButton: false,
      willOpen: () => {
        Swal.showLoading();
      }
    });

    const seccionData = this.prepareSaveData(estado);
    console.log('FRONTEND: Enviando este objeto al backend ->', seccionData);

    try {
      const respuesta = await lastValueFrom(
        this.fichaService.guardarFichaSeccion2(seccionData).pipe(takeUntil(this.destroy$))
      );

      Swal.fire({
        icon: 'success',
        title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
        showConfirmButton: true,
      });

      this.onGuardar.emit();
      this.onEstadoActualizado.emit(seccionData.estado_s2);
      this.ficha2Form.markAsPristine();

    } catch (err) {
      console.error('Error al guardar sección 2:', err);
      Swal.fire('Error', 'No se pudo guardar la Sección 2.', 'error');
    }
  }


  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha2Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s2 = estado;
    return seccionData;
  }



  ///////////////





}
