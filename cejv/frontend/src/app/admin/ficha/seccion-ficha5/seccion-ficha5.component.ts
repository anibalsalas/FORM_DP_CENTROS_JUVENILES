import { Component, EventEmitter, Output, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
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
import { MatNativeDateModule, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';

// --- Servicios y Configuración ---
import { FichaService } from '../../../services/ficha.service';
import { AuthService } from '../../../services/auth.service';
import { MY_DATE_FORMATS } from '../seccion-ficha1/seccion-ficha1.component';
import { environment } from '../../../../environments/environment';

// --- Directivas ---
import { NoNegativosDirective } from '../../../shared/directives/no-negativos.directive';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-seccion-ficha5',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatInputModule, MatCardModule, MatExpansionModule, MatCheckboxModule, MatDatepickerModule,
    MatNativeDateModule, NoNegativosDirective, MatSelectModule
  ],
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'es-PE' },
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS }
  ],
  templateUrl: './seccion-ficha5.component.html',
  styleUrls: ['./seccion-ficha5.component.scss']
})
export class SeccionFicha5Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha5: any;
  @Input() activarAutosave!: boolean;
  @Output() seccionValidada = new EventEmitter<void>();
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();

  // --- Propiedades Públicas del Componente ---
  ficha5Form: FormGroup;
  today: Date = new Date();

  // --- Propiedades Privadas ---
  private idFicha: number | null = null;
  private destroy$ = new Subject<void>();
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly fichaService = inject(FichaService); // Asumiendo que se usará

  constructor() {
    this.ficha5Form = this.fb.group({
      // El FormGroup se mantiene igual, ya que refleja tu modelo de datos.
      idFicha: [null],
      usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
      estado_s5: [''], usuValida: [''], fchValida: [null], valida_s5: [null],

      p5_1: ['', Validators.required],
      p5_2: [''],
      p5_2_1_especificar: [''],
      p5_3: [''],
      p5_3_1: [''],
      p5_3_1_detalle: [''],
      p5_4a: [''],
      p5_4b: [''],
      p5_4c: [''],
      p5_4d: [''],
      p5_4e: [''],
      p5_4f: [''],
      p5_4g: [''],
      p5_4h: [''],
      p5_4i: [''],
      p5_4i_detalle: [''],
      p5_5: ['', Validators.required],
      p5_6: ['', Validators.required],
      p5_7: [''],

      p5_13b_tiene: [''],
      p5_13b_sufi: [''],

      p5_7_detallar: [''],
      p5_8_1_cantid: [''],
      p5_8_1_estado: [''],
      p5_8_1_insufi: [''],
      p5_8_1_adicio: [''],
      p5_8_1_detalle: [''],
      p5_8_2_cantid: [''],
      p5_8_2_estado: [''],
      p5_8_2_insufi: [''],
      p5_8_2_adicio: [''],
      p5_8_2_detalle: [''],
      p5_8_3_cantid: [''],
      p5_8_3_estado: [''],
      p5_8_3_insufi: [''],
      p5_8_3_adicio: [''],
      p5_8_3_detalle: [''],
      p5_8_4_cantid: [''],
      p5_8_4_estado: [''],
      p5_8_4_insufi: [''],
      p5_8_4_adicio: [''],
      p5_8_4_detalle: [''],
      p5_8_5_cantid: [''],
      p5_8_5_estado: [''],
      p5_8_5_insufi: [''],
      p5_8_5_adicio: [''],
      p5_8_5_detalle: [''],
      p5_9_1: [''],
      p5_9_1_cuenta: [''],
      p5_9_1_gestion: [''],
      p5_9_2: [''],
      p5_9_2_cuenta: [''],
      p5_9_2_gestion: [''],
      p5_9_3: [''],
      p5_9_3_cuenta: [''],
      p5_9_3_gestion: [''],
      p5_9_4: [''],
      p5_9_4_cuenta: [''],
      p5_9_4_gestion: [''],
      p5_9_5: [''],
      p5_9_5_cuenta: [''],
      p5_9_5_gestion: [''],
      p5_9_6: [''],
      p5_9_6_detalle: [''],
      p5_9_6_cuenta: [''],
      p5_9_6_gestion: [''],
      p5_10: ['', Validators.required],
      p5_10_1: [''],
      p5_10_1_anio: [''],
      p5_10_2_1: [''],
      p5_10_2_2: [''],
      p5_10_2_3: [''],
      p5_10_2_4: [''],
      p5_10_2_4_detalle: [''],
      p5_11a_cantidad: ['', Validators.required],
      p5_11a_estado: [''],
      p5_11a_insufici: [''],
      p5_11a_adiciona: [''],
      p5_11a_gestion: [''],
      p5_11b_cantidad: [''],
      p5_11b_estado: [''],
      p5_11b_insufici: [''],
      p5_11b_adiciona: [''],
      p5_11b_gestion: [''],
      p5_11c_cantidad: [''],
      p5_11c_estado: [''],
      p5_11c_insufici: [''],
      p5_11c_adiciona: [''],
      p5_11c_gestion: [''],
      p5_11d_cantidad: [''],
      p5_11d_estado: [''],
      p5_11d_insufici: [''],
      p5_11d_adiciona: [''],
      p5_11d_gestion: [''],
      p5_11e_cantidad: [''],
      p5_11e_estado: [''],
      p5_11e_insufici: [''],
      p5_11e_adiciona: [''],
      p5_11e_gestion: [''],
      p5_11f_cantidad: [''],
      p5_11f_estado: [''],
      p5_11f_insufici: [''],
      p5_11f_adiciona: [''],
      p5_11f_gestion: [''],
      p5_11g_cantidad: [''],
      p5_11g_estado: [''],
      p5_11g_insufici: [''],
      p5_11g_adiciona: [''],
      p5_11g_gestion: [''],
      p5_11h_cantidad: [''],
      p5_11h_estado: [''],
      p5_11h_insufici: [''],
      p5_11h_adiciona: [''],
      p5_11h_gestion: [''],
      p5_12: ['', Validators.required],
      p5_13a_tiene: [''],
      p5_13a_sufi: [''],
      p5_13a_gestion: [''],
      p5_13b_gestion: [''],
      p5_13c_tiene: [''],
      p5_13c_sufi: [''],
      p5_13c_gestion: [''],
      p5_13d_tiene: [''],
      p5_13d_sufi: [''],
      p5_13d_gestion: [''],
      p5_13e_tiene: [''],
      p5_13e_sufi: [''],
      p5_13e_gestion: [''],
      p5_13f_tiene: [''],
      p5_13f_sufi: [''],
      p5_13f_gestion: [''],
      p5_14a_adolescente: [''],
      p5_14a_estrategia: [''],
      p5_14a_ambiente: [''],
      p5_14a_motivo: [''],
      p5_14b_adolescente: [''],
      p5_14b_estrategia: [''],
      p5_14b_ambiente: [''],
      p5_14b_motivo: [''],
      p5_14c_adolescente: [''],
      p5_14c_estrategia: [''],
      p5_14c_ambiente: [''],
      p5_14c_motivo: [''],
      p5_15a_17: [''],
      p5_15a_27: [''],
      p5_15a_tratamiento: [''],
      p5_15a_acciones: [''],
      p5_15b_17: [''],
      p5_15b_27: [''],
      p5_15b_tratamiento: [''],
      p5_15b_acciones: [''],
      p5_15c: [''],
      p5_15c_a1: [''],
      p5_15c_a2: [''],
      p5_15c_a3: [''],
      p5_15c_a4: [''],
      p5_15c_a4_detalle: [''],
      p5_15c_b1: [''],
      p5_15c_b2: [''],
      p5_15c_b3: [''],
      p5_15c_b3_detalle: [''],
      p5_16: ['', Validators.required],
      p5_16_1a: [''],
      p5_16_1b: [''],
      p5_16_1c: [''],
      p5_16_1d: [''],
      p5_16_1d_detalle: [''],
      p5_16_1e: [''],
      p5_17_a: [0, [Validators.min(0)]],
      p5_17_b: [0, [Validators.min(0)]],
      p5_17_c: [0, [Validators.min(0)]],
      p5_17_d: [0, [Validators.min(0)]],
      p5_17_e: [0, [Validators.min(0)]],
      p5_17_f: [0, [Validators.min(0)]],
      p5_17_total: [''],

    });
  }



  ngOnInit(): void {
    this.setupAllFormListeners();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['datosFicha5'] && changes['datosFicha5'].currentValue) {
      this.populateForm(changes['datosFicha5'].currentValue);
    }
    if (changes['activarAutosave']?.currentValue === true && !this.ficha5Form.pristine) {
      this.autosaveSilencioso();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }




  private setupAllFormListeners(): void {
    this.vincularRadioConMotivo('p5_14a_estrategia', 'p5_14a_motivo');
    this.vincularRadioConMotivo('p5_14b_estrategia', 'p5_14b_motivo');
    this.vincularRadioConMotivo('p5_14c_estrategia', 'p5_14c_motivo');


    this.controlarCampoDetalle1('p5_1', 'p5_2', 'S');
    this.controlarCampoDetalle1('p5_2', 'p5_2_1_especificar', 'S');
    //this.controlarCampoDetalle1('p5_1', 'p5_3', 'N');

    //this.controlarCampoDetalle1('p5_1', 'p5_3_1', 'S');

    this.controlarCampoDetalle1('p5_3', 'p5_3_1', 'S');

    this.controlarCampoDetalle1('p5_3_1', 'p5_3_1_detalle', 'D');

    this.setupCheckboxDependency('p5_4h', 'p5_4a', 'S');
    this.setupCheckboxDependency('p5_4h', 'p5_4b', 'S');
    this.setupCheckboxDependency('p5_4h', 'p5_4c', 'S');
    this.setupCheckboxDependency('p5_4h', 'p5_4d', 'S');
    this.setupCheckboxDependency('p5_4h', 'p5_4e', 'S');
    this.setupCheckboxDependency('p5_4h', 'p5_4f', 'S');
    this.setupCheckboxDependency('p5_4h', 'p5_4g', 'S');
    this.setupCheckboxDependency('p5_4h', 'p5_4i', 'S');
    this.controlarCampoDetalle1('p5_4i', 'p5_4i_detalle', 'S');

    this.controlarCampoDetalle1('p5_7', 'p5_7_detallar', 'S');
    this.controlarCampoDetalle1('p5_6', 'p5_7', 'S');

    this.setupNumberDependency('p5_8_1_cantid', ['p5_8_1_estado', 'p5_8_1_insufi', 'p5_8_1_adicio', 'p5_8_1_detalle']);
    this.setupNumberDependency('p5_8_2_cantid', ['p5_8_2_estado', 'p5_8_2_insufi', 'p5_8_2_adicio', 'p5_8_2_detalle']);
    this.setupNumberDependency('p5_8_3_cantid', ['p5_8_3_estado', 'p5_8_3_insufi', 'p5_8_3_adicio', 'p5_8_3_detalle']);
    this.setupNumberDependency('p5_8_4_cantid', ['p5_8_4_estado', 'p5_8_4_insufi', 'p5_8_4_adicio', 'p5_8_4_detalle']);
    this.setupNumberDependency('p5_8_5_cantid', ['p5_8_5_estado', 'p5_8_5_insufi', 'p5_8_5_adicio', 'p5_8_5_detalle']);
    ///////////////////////




    this.controlarCampoDetalle1('p5_8_1_insufi', 'p5_8_1_adicio', 'S');
    this.controlarCampoDetalle1('p5_8_1_insufi', 'p5_8_1_detalle', 'S');

    this.controlarCampoDetalle1('p5_8_2_insufi', 'p5_8_2_adicio', 'S');
    this.controlarCampoDetalle1('p5_8_2_insufi', 'p5_8_2_detalle', 'S');

    this.controlarCampoDetalle1('p5_8_3_insufi', 'p5_8_3_adicio', 'S');
    this.controlarCampoDetalle1('p5_8_3_insufi', 'p5_8_3_detalle', 'S');

    this.controlarCampoDetalle1('p5_8_4_insufi', 'p5_8_4_adicio', 'S');
    this.controlarCampoDetalle1('p5_8_4_insufi', 'p5_8_4_detalle', 'S');

    this.controlarCampoDetalle1('p5_8_5_insufi', 'p5_8_5_adicio', 'S');
    this.controlarCampoDetalle1('p5_8_5_insufi', 'p5_8_5_detalle', 'S');






    this.controlarCampoDetalle1('p5_11a_insufici', 'p5_11a_adiciona', 'S');
    this.controlarCampoDetalle1('p5_11a_insufici', 'p5_11a_gestion', 'S');

    this.controlarCampoDetalle1('p5_11b_insufici', 'p5_11b_adiciona', 'S');
    this.controlarCampoDetalle1('p5_11b_insufici', 'p5_11b_gestion', 'S');

    this.controlarCampoDetalle1('p5_11c_insufici', 'p5_11c_adiciona', 'S');
    this.controlarCampoDetalle1('p5_11c_insufici', 'p5_11c_gestion', 'S');

    this.controlarCampoDetalle1('p5_11d_insufici', 'p5_11d_adiciona', 'S');
    this.controlarCampoDetalle1('p5_11d_insufici', 'p5_11d_gestion', 'S');

    this.controlarCampoDetalle1('p5_11e_insufici', 'p5_11e_adiciona', 'S');
    this.controlarCampoDetalle1('p5_11e_insufici', 'p5_11e_gestion', 'S');

    this.controlarCampoDetalle1('p5_11f_insufici', 'p5_11f_adiciona', 'S');
    this.controlarCampoDetalle1('p5_11f_insufici', 'p5_11f_gestion', 'S');

    this.controlarCampoDetalle1('p5_11g_insufici', 'p5_11g_adiciona', 'S');
    this.controlarCampoDetalle1('p5_11g_insufici', 'p5_11g_gestion', 'S');

    this.controlarCampoDetalle1('p5_11h_insufici', 'p5_11h_adiciona', 'S');
    this.controlarCampoDetalle1('p5_11h_insufici', 'p5_11h_gestion', 'S');






    this.setupNumberDependency('p5_11a_cantidad', ['p5_11a_estado', 'p5_11a_insufici', 'p5_11a_adiciona', 'p5_11a_gestion']);

    this.setupNumberDependency('p5_11b_cantidad', ['p5_11b_estado', 'p5_11b_insufici', 'p5_11b_adiciona', 'p5_11b_gestion']);

    this.setupNumberDependency('p5_11c_cantidad', ['p5_11c_estado', 'p5_11c_insufici', 'p5_11c_adiciona', 'p5_11c_gestion']);



    this.setupNumberDependency('p5_11d_cantidad', ['p5_11d_estado', 'p5_11d_insufici', 'p5_11d_adiciona', 'p5_11d_gestion']);



    this.setupNumberDependency('p5_11e_cantidad', ['p5_11e_estado', 'p5_11e_insufici', 'p5_11e_adiciona', 'p5_11e_gestion']);

    this.setupNumberDependency('p5_11f_cantidad', ['p5_11f_estado', 'p5_11f_insufici', 'p5_11f_adiciona', 'p5_11f_gestion']);

    this.setupNumberDependency('p5_11g_cantidad', ['p5_11g_estado', 'p5_11g_insufici', 'p5_11g_adiciona', 'p5_11g_gestion']);


    this.setupNumberDependency('p5_11h_cantidad', ['p5_11h_estado', 'p5_11h_insufici', 'p5_11h_adiciona', 'p5_11h_gestion']);

    //////////////////////////////////
    this.controlarCheckboxParaRadio('p5_9_1', 'p5_9_1_cuenta', 'S');
    this.controlarCheckboxParaRadio('p5_9_1', 'p5_9_1_gestion', 'S');
    //this.controlarCampoDetalle1('p5_9_1_cuenta', 'p5_9_1_gestion', 'S');
    this.controlarCheckboxParaRadio('p5_9_2', 'p5_9_2_cuenta', 'S');
    this.controlarCheckboxParaRadio('p5_9_2', 'p5_9_2_gestion', 'S');
    // this.controlarCampoDetalle1('p5_9_2_cuenta', 'p5_9_2_gestion', 'S');
    this.controlarCheckboxParaRadio('p5_9_3', 'p5_9_3_cuenta', 'S');
    this.controlarCheckboxParaRadio('p5_9_3', 'p5_9_3_gestion', 'S');
    // this.controlarCampoDetalle1('p5_9_3_cuenta', 'p5_9_3_gestion', 'S');
    this.controlarCheckboxParaRadio('p5_9_4', 'p5_9_4_cuenta', 'S');
    this.controlarCheckboxParaRadio('p5_9_4', 'p5_9_4_gestion', 'S');
    // this.controlarCampoDetalle1('p5_9_4_cuenta', 'p5_9_4_gestion', 'S');
    this.controlarCheckboxParaRadio('p5_9_5', 'p5_9_5_cuenta', 'S');
    this.controlarCheckboxParaRadio('p5_9_5', 'p5_9_5_gestion', 'S');
    // this.controlarCampoDetalle1('p5_9_5_cuenta', 'p5_9_5_gestion', 'S');
    this.controlarCheckboxParaRadio('p5_9_6', 'p5_9_6_cuenta', 'S');
    this.controlarCheckboxParaRadio('p5_9_6', 'p5_9_6_gestion', 'S');
    this.controlarCheckboxParaRadio('p5_9_6', 'p5_9_6_detalle', 'S');
    // this.controlarCampoDetalle1('p5_9_6_cuenta', 'p5_9_6_gestion', 'S');

    this.controlarCampoDetalle1('p5_10', 'p5_10_1', 'S');
    this.controlarCampoDetalle1('p5_10', 'p5_10_1_anio', 'S');

    this.controlarCampoDetalle1('p5_10_2_4', 'p5_10_2_4_detalle', 'S');

    this.controlarCampoDetalle1('p5_10', 'p5_10_2_1', 'N');
    this.controlarCampoDetalle1('p5_10', 'p5_10_2_2', 'N');
    this.controlarCampoDetalle1('p5_10', 'p5_10_2_3', 'N');
    this.controlarCampoDetalle1('p5_10', 'p5_10_2_4', 'N');

    this.controlarCampoDetalle1('p5_15c', 'p5_15c_a1', 'A');
    this.controlarCampoDetalle1('p5_15c', 'p5_15c_a2', 'A');
    this.controlarCampoDetalle1('p5_15c', 'p5_15c_a3', 'A');
    this.controlarCampoDetalle1('p5_15c', 'p5_15c_a4', 'A');
    this.controlarCampoDetalle1('p5_15c_a4', 'p5_15c_a4_detalle', 'S');


    this.controlarCampoDetalle1('p5_15c', 'p5_15c_b1', 'B');
    this.controlarCampoDetalle1('p5_15c', 'p5_15c_b2', 'B');
    this.controlarCampoDetalle1('p5_15c', 'p5_15c_b3', 'B');
    this.controlarCampoDetalle1('p5_15c_b3', 'p5_15c_b3_detalle', 'S');

    //  this.controlarCampoDetalle1('p5_16', 'p5_16_1a', 'S');
    //  this.controlarCampoDetalle1('p5_16', 'p5_16_1b', 'S');
    //  this.controlarCampoDetalle1('p5_16', 'p5_16_1c', 'S');
    //  this.controlarCampoDetalle1('p5_16', 'p5_16_1d', 'S');
    //  this.controlarCampoDetalle1('p5_16', 'p5_16_1e', 'S');


    //  this.setupCheckboxDependencyxx('p5_16_1e', 'p5_16_1a', 'S');
    //  this.setupCheckboxDependencyxx('p5_16_1e', 'p5_16_1b', 'S');
    //  this.setupCheckboxDependencyxx('p5_16_1e', 'p5_16_1c', 'S');
    //  this.setupCheckboxDependencyxx('p5_16_1e', 'p5_16_1d', 'S');
    //  this.controlarCampoDetalle1('p5_16_1d', 'p5_16_1d_detalle', 'S');




    this.controlarCampoDetalleDP('p5_16', 'p5_16_1a', 'S');
    this.controlarCampoDetalleDP('p5_16', 'p5_16_1b', 'S');
    this.controlarCampoDetalleDP('p5_16', 'p5_16_1c', 'S');
    this.controlarCampoDetalleDP('p5_16', 'p5_16_1d', 'S');
    this.controlarCampoDetalleDP('p5_16', 'p5_16_1e', 'S');

    this.setupCheckboxDependencyDP('p5_16_1e', 'p5_16_1a', 'S');
    this.setupCheckboxDependencyDP('p5_16_1e', 'p5_16_1b', 'S');
    this.setupCheckboxDependencyDP('p5_16_1e', 'p5_16_1c', 'S');
    this.setupCheckboxDependencyDP('p5_16_1e', 'p5_16_1d', 'S');
    this.controlarCampoDetalleDP('p5_16_1d', 'p5_16_1d_detalle', 'S');


    this.operarCampos(['p5_17_a', 'p5_17_b', 'p5_17_c', 'p5_17_d', 'p5_17_e', 'p5_17_f'], 'p5_17_total', '+');

  }

  /**
   * Orquesta la población de datos en el formulario.
   */
  private populateForm(data: any): void {
    if (!data) return;
    this.ficha5Form.patchValue(data);
    this.idFicha = this.ficha5Form.get('idFicha')?.value;
  }

  // --- MÉTODOS PÚBLICOS (ACCIONES DE USUARIO) ---

  private controlarCampoDetalle1(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
    const radioControl = this.ficha5Form.get(radioControlName);
    const detalleControl = this.ficha5Form.get(detalleControlName);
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

  campoInvalido(campo: string): boolean {
    const control = this.ficha5Form.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  private setupCheckboxDependencyxx(
    controlPrincipal: string,
    controlDependiente: string,
    valorActivador: any = 'S'
  ): void {
    const principal = this.ficha5Form.get(controlPrincipal);
    const dependiente = this.ficha5Form.get(controlDependiente);
    if (!principal || !dependiente) return;

    principal.valueChanges.pipe(
      startWith(principal.value)
    ).subscribe(value => {
      if (value === valorActivador) {
        dependiente.disable();
        dependiente.reset();
      } else {
        dependiente.enable();
      }
    });
  }

  operarCampos(
    camposEntrada: string[],
    campoSalida: string,
    operador: '+' | '-' | '*' | '/' = '+',
    formGroup: FormGroup = this.ficha5Form
  ): void {
    this.calcularResultado(camposEntrada, campoSalida, operador, formGroup);
    camposEntrada.forEach(campo => {
      formGroup.get(campo)?.valueChanges.subscribe(() => {
        this.calcularResultado(camposEntrada, campoSalida, operador, formGroup);
      });
    });
  }



  private calcularResultado(
    camposEntrada: string[],
    campoSalida: string,
    operador: string,
    formGroup: FormGroup
  ): void {
    let resultado = 0;
    camposEntrada.forEach((campo, index) => {
      const valor = Number(formGroup.get(campo)?.value) || 0;
      if (index === 0) {
        resultado = valor;
      } else {
        switch (operador) {
          case '+': resultado += valor; break;
          case '-': resultado -= valor; break;
          case '*': resultado *= valor; break;
          case '/': resultado /= valor; break;
          default: resultado += valor;
        }
      }
    });
    formGroup.get(campoSalida)?.setValue(resultado, { emitEvent: false });
  }


  //  private controlarCheckboxParaRadio(
  //   checkboxControlName: string,
  //   radioControlName: string,
  //   valorQueHabilita: any
  // ): void {
  //   const checkboxControl = this.ficha5Form.get(checkboxControlName);
  //   const radioControl = this.ficha5Form.get(radioControlName);
  //   if (!checkboxControl || !radioControl) return;
  //   checkboxControl.valueChanges.subscribe(value => {
  //     if (value === valorQueHabilita) {
  //       radioControl.enable();
  //     } else {
  //       radioControl.setValue(null);
  //       radioControl.disable();
  //     }
  //   });
  //   if (checkboxControl.value === valorQueHabilita) {
  //     radioControl.enable();
  //   } else {
  //     radioControl.disable();
  //     radioControl.setValue(null);
  //   }
  // }

  private controlarCheckboxParaRadio(
    checkboxControlName: string,
    radioControlName: string,
    valorQueHabilita: any
  ): void {
    const checkboxControl = this.ficha5Form.get(checkboxControlName);
    const radioControl = this.ficha5Form.get(radioControlName);
    if (!checkboxControl || !radioControl) return;

    checkboxControl.valueChanges.pipe(
      startWith(checkboxControl.value)
    ).subscribe(value => {
      if (value === valorQueHabilita) {
        radioControl.enable();
      } else {
        radioControl.setValue(null);
        radioControl.disable();
      }
    });
  }


  private setupNumberDependency(controlPrincipal: string, controlesDependientes: string[]): void {
    const principalControl = this.ficha5Form.get(controlPrincipal);

    if (!principalControl) {
      console.warn(`El control principal '${controlPrincipal}' no existe`);
      return;
    }

    const actualizarDependientes = (valor: any): void => {
      const esNumeroValido = !isNaN(valor) && Number(valor) > 0;
      controlesDependientes.forEach(dep => {
        const control = this.ficha5Form.get(dep);
        if (control) {
          if (esNumeroValido) {
            control.enable();
          } else {
            control.disable();
            control.reset();
          }
        }
      });
    };

    principalControl.valueChanges.pipe(
      startWith(principalControl.value)
    ).subscribe(valor => {
      actualizarDependientes(valor);
    });
  }


  private setupCheckboxDependency(
    controlPrincipal: string,
    controlDependiente: string,
    valorActivador: any = 'S'
  ): void {
    this.ficha5Form.get(controlPrincipal)?.valueChanges.subscribe(value => {
      const dependiente = this.ficha5Form.get(controlDependiente);
      if (value === valorActivador) {
        dependiente?.disable();
        dependiente?.reset();
      } else {
        dependiente?.enable();
      }
    });

  }


  limitLengthAndValueCero(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    value = value.replace(/[^0-9]/g, '').slice(0, 2);
    input.value = value;
    if (value === '') {
      this.ficha5Form.get(controlName)?.setValue(null);
    } else {
      const numericValue = parseInt(value, 10);
      this.ficha5Form.get(controlName)?.setValue(numericValue);
    }
  }


  limitLengthAndValueCero2(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    value = value.replace(/[^0-9]/g, '').slice(0, 3);
    input.value = value;
    if (value === '') {
      this.ficha5Form.get(controlName)?.setValue(null);
    } else {
      const numericValue = parseInt(value, 10);
      this.ficha5Form.get(controlName)?.setValue(numericValue);
    }
  }

  limitLengthAndValue(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    if (value.length > 4) {
      input.value = value.slice(0, 4);
      this.ficha5Form.get(controlName)?.setValue(input.value);
      return;
    }
    const numericValue = parseInt(value);
    if (numericValue <= 0) {
      input.value = '';
      this.ficha5Form.get(controlName)?.setValue(null);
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
    const control = this.ficha5Form.get(controlName);
    if (control) {
      const valor = control.value;
      if (valor && valor.length > maxLength) {
        control.setValue(valor.slice(0, maxLength));
      }
    }
  }



  limitLengthAndValueCerodosDigitos(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    value = value.replace(/[^1-9]/g, '').slice(0, 2);
    input.value = value;
    if (value === '') {
      this.ficha5Form.get(controlName)?.setValue(null);
    } else {
      const numericValue = parseInt(value, 10);
      this.ficha5Form.get(controlName)?.setValue(numericValue);
    }
  }

  limitarDigitosTextarea500(event: any, maxLength: number = 500): void {
    const input = event.target;
    const valor = input.value; // Obtener el valor actual del input
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength); // Truncar al máximo
    }
  }

  limitarDigitosTextareaa(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value;
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength);
    }
  }
  ////////////////////////////////////////////////

  public guardarSeccion5(): void {
    this.guardarDatos('C'); // Guardado completo
  }
  public guardarSeccion5Incompleta(): void {
    this.guardarDatos('I'); // Guardado parcial
  }


  private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
    if (estado === 'C' && this.ficha5Form.invalid) {
      this.ficha5Form.markAllAsTouched();
      this.verificarCamposInvalidos();
      Swal.fire('Formulario Inválido', 'Por favor, complete todos los campos requeridos.', 'warning');
      return;
    }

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
        this.fichaService.guardarFichaSeccion5(seccionData).pipe(takeUntil(this.destroy$))
      );


      Swal.fire({
        icon: 'success',
        title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
        showConfirmButton: true,
      });

      this.onGuardar.emit();
      this.onEstadoActualizado.emit(seccionData.estado_s5);
      this.ficha5Form.markAsPristine();

    } catch (err) {
      console.error('Error al guardar sección 5:', err);
      Swal.fire('Error', 'No se pudo guardar la Sección 5.', 'error');
    }
  }


  public validarSeccion(): void {
    const estado = this.ficha5Form.get('estado_s5')?.value;
    const idFicha = this.idFicha; // Se usa la propiedad de la clase, que es más fiable.

    if (!idFicha) {
      Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
      return;
    }

    if (estado !== 'C') {
      Swal.fire('Validación no permitida', 'La sección 5 debe estar guardada como "Completa" para poder validarla.', 'warning');
      return;
    }

    const payload = { idFichas5: idFicha, valida_s5: '1' };

    this.fichaService.validarFichaSeccion5(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {

        this.ficha5Form.get('valida_s5')?.setValue('1');
        this.seccionValidada.emit();
        Swal.fire({ icon: 'success', title: 'Sección 5 Validada', showConfirmButton: false, timer: 2000 });
      },
      error: (err) => {
        console.error('Error al validar la sección 5:', err);
        Swal.fire('Error', 'No se pudo validar la sección 5.', 'error');
      }
    });
  }




  // --- MÉTODOS PRIVADOS DE UTILIDAD Y LÓGICA REACTIVA ---

  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha5Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s5 = estado;
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }

  private autosaveSilencioso(): void {
    if (!this.idFicha || this.ficha5Form.pristine) return;
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion5(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.onEstadoActualizado.emit('I');
        this.ficha5Form.markAsPristine();
        console.log('Autosave sección 5 exitoso.');
      },
      error: (err) => console.error('Error en autosave de sección 5:', err)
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
    const radioControl = this.ficha5Form.get(radioControlName);
    if (!radioControl) return;

    radioControl.valueChanges.pipe(
      startWith(radioControl.value),
      takeUntil(this.destroy$)
    ).subscribe(value => {
      const detalleControl = this.ficha5Form.get(detalleControlName);
      if (value === habilitarValor) {
        detalleControl?.enable();
        detalleControl?.setValidators(Validators.required);
      } else {
        detalleControl?.disable();
        detalleControl?.clearValidators();
        detalleControl?.reset(null, { emitEvent: false });
      }
      detalleControl?.updateValueAndValidity({ emitEvent: false });
    });
  }

  private verificarCamposInvalidos(): void {
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO ---');
    Object.keys(this.ficha5Form.controls).forEach(nombreControl => {
      const control = this.ficha5Form.get(nombreControl);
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





  private vincularRadioConMotivo(radioControlName: string, motivoControlName: string): void {
    const radioControl = this.ficha5Form.get(radioControlName);
    const motivoControl = this.ficha5Form.get(motivoControlName);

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

  //////////////////////////
  private setupCheckboxDependencyDP(
    controlPrincipal: string,
    controlDependiente: string,
    valorActivador: any = 'S'
  ): void {
    const principal = this.ficha5Form.get(controlPrincipal);
    const dependiente = this.ficha5Form.get(controlDependiente);
    if (!principal || !dependiente) return;

    principal.valueChanges.pipe(startWith(principal.value)).subscribe(value => {
      if (value === valorActivador) {
        if (dependiente.enabled) {
          dependiente.disable({ emitEvent: false });
          dependiente.reset();
          (dependiente as any)['_disabledBy'] = 'checkbox';
        }
      } else {

        if (dependiente.disabled && (dependiente as any)['_disabledBy'] === 'checkbox') {
          dependiente.enable({ emitEvent: false });
          dependiente?.reset();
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
    const radioControl = this.ficha5Form.get(radioControlName);
    const detalleControl = this.ficha5Form.get(detalleControlName);
    if (!radioControl || !detalleControl) return;

    const toggle = (value: any) => {
      if (value !== habilitarValor) {
        if (detalleControl.enabled) {
          detalleControl.disable({ emitEvent: false });
          detalleControl.reset();
          (detalleControl as any)['_disabledBy'] = 'radio';
        } else {
          detalleControl.reset();
        }
        if (radioControlName === 'p5_16') {
          ['p5_16_1a', 'p5_16_1b', 'p5_16_1c', 'p5_16_1d', 'p5_16_1e'].forEach(campo => {
            const ctrl = this.ficha5Form.get(campo);
            if (ctrl) {
              ctrl.disable({ emitEvent: false });
              ctrl.reset();

              (ctrl as any)['_disabledBy'] = 'radio';
            }
          });
        }
      } else {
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
}
