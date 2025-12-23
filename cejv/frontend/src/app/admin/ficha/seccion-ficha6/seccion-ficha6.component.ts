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
import { MatNativeDateModule, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';

// --- Servicios y Configuración ---
import { FichaService } from '../../../services/ficha.service';
import { AuthService } from '../../../services/auth.service';
import { MY_DATE_FORMATS } from '../seccion-ficha1/seccion-ficha1.component'; // Asumiendo que la fuente es correcta

// --- Directivas ---
import { NoNegativosDirective } from '../../../shared/directives/no-negativos.directive';

@Component({
  selector: 'app-seccion-ficha6',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatCheckboxModule, MatDatepickerModule,
    MatNativeDateModule, NoNegativosDirective
  ],
  templateUrl: './seccion-ficha6.component.html',
  styleUrls: ['./seccion-ficha6.component.scss'] 
})
export class SeccionFicha6Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha6: any;
  @Input() activarAutosave!: boolean;
  @Output() seccionValidada = new EventEmitter<void>();
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();

  // --- Propiedades Públicas del Componente ---
  ficha6Form: FormGroup;
  today: Date = new Date();

  // --- Propiedades Privadas ---
  private idFicha: number | null = null;
  private destroy$ = new Subject<void>();
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly fichaService = inject(FichaService);

  constructor() {
    this.ficha6Form = this.fb.group({
      // El FormGroup se mantiene igual, ya que refleja tu modelo de datos.
      idFicha: [null],
      idFichas6: [null], // Asumiendo que existe un ID para la sección 6
      usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
      estado_s6: [''], usuValida: [''], fchValida: [null],valida_s6: [null],

       p6_1:['', Validators.required],
      p6_2:[''],
    p6_2_1a_freq:[''],
    p6_2_1b_freq:[''],
    p6_2_1c_freq:[''],
    p6_2_1d_freq:[''],
    p6_2_1e_freq:[''],
    p6_2_1f_freq:[''],
    p6_2_1g_freq:[''],
      p6_2_1a_diaria:[''],
      p6_2_1a_semana:[''],
      p6_2_1a_quince:[''],
      p6_2_1a_mensual:[''],
      p6_2_1a_otra:[''],
      p6_2_1a_otra_detalle:[''],
      p6_2_1a_sufi:[''],
      p6_2_1b_diaria:[''],
      p6_2_1b_semana:[''],
      p6_2_1b_quince:[''],
      p6_2_1b_mensual:[''],
      p6_2_1b_otra:[''],
      p6_2_1b_otra_detalle:[''],
      p6_2_1b_sufi:[''],
      p6_2_1c_diaria:[''],
      p6_2_1c_semana:[''],
      p6_2_1c_quince:[''],
      p6_2_1c_mensual:[''],
      p6_2_1c_otra:[''],
      p6_2_1c_otra_detalle:[''],
      p6_2_1c_sufi:[''],
      p6_2_1d_diaria:[''],
      p6_2_1d_semana:[''],
      p6_2_1d_quince:[''],
      p6_2_1d_mensual:[''],
      p6_2_1d_otra:[''],
      p6_2_1d_otra_detalle:[''],
      p6_2_1d_sufi:[''],
      p6_2_1e_diaria:[''],
      p6_2_1e_semana:[''],
      p6_2_1e_quince:[''],
      p6_2_1e_mensual:[''],
      p6_2_1e_otra:[''],
      p6_2_1e_otra_detalle:[''],
      p6_2_1e_sufi:[''],
      p6_2_1f_diaria:[''],
      p6_2_1f_semana:[''],
      p6_2_1f_quince:[''],
      p6_2_1f_mensual:[''],
      p6_2_1f_otra:[''],
      p6_2_1f_otra_detalle:[''],
      p6_2_1f_sufi:[''],
      p6_2_1g_diaria:[''],
      p6_2_1g_semana:[''],
      p6_2_1g_quince:[''],
      p6_2_1g_mensual:[''],
      p6_2_1g_otra:[''],
      p6_2_1g_otra_detalle:[''],
      p6_2_1g_sufi:[''],
      p6_3:[''],
      p6_4_1:[''],
      p6_4_2:[''],
      p6_4_3:[''],
      p6_4_observaciones:[''],
      p6_5_1_diaria:['', Validators.required],
      p6_5_1_24x24:['', Validators.required],
      p6_5_1_24x48:['', Validators.required],
      p6_5_1_otros:['', Validators.required],
      p6_5_2_diaria:['', Validators.required],
      p6_5_2_24x24:['', Validators.required],
      p6_5_2_24x48:['', Validators.required],
      p6_5_2_otros:['', Validators.required],
      p6_5_3_diaria:['', Validators.required],
      p6_5_3_24x24:['', Validators.required],
      p6_5_3_24x48:['', Validators.required],
      p6_5_3_otros:['', Validators.required],
      p6_6:['', Validators.required],
      p6_7_1:[''],
      p6_7_2:[''],
      p6_7_3:[''],
      p6_7_4:[''],
      p6_7_4_detalle:['']
    });
  }

  // =================================================
  // === CICLOS DE VIDA DE ANGULAR (REESTRUCTURADOS) ===
  // =================================================

  ngOnInit(): void {
    this.setupAllFormListeners();


     [
    ['p6_2_1a_freq','p6_2_1a_otra_detalle'],
    ['p6_2_1b_freq','p6_2_1b_otra_detalle'],
    ['p6_2_1c_freq','p6_2_1c_otra_detalle'],
    ['p6_2_1d_freq','p6_2_1d_otra_detalle'],
    ['p6_2_1e_freq','p6_2_1e_otra_detalle'],
    ['p6_2_1f_freq','p6_2_1f_otra_detalle'],
    ['p6_2_1g_freq','p6_2_1g_otra_detalle'],
  ].forEach(([f, d]) => this.linkOtra(f, d));

  }





  linkOtra(freqKey: string, detalleKey: string) {
  const freq = this.ficha6Form.get(freqKey);
  const det  = this.ficha6Form.get(detalleKey);
  if (!freq || !det) return;

  const apply = (v: string) => {
    if (v === 'O') {
      det.enable({ emitEvent: false });
      det.setValidators([Validators.maxLength(499)]);
    } else {
      det.reset('', { emitEvent: false });
      det.clearValidators();
      det.disable({ emitEvent: false });
    }
    det.updateValueAndValidity({ emitEvent: false });
  };

  apply(freq.value);
  freq.valueChanges.subscribe(apply);
}




  ngOnChanges(changes: SimpleChanges): void {
    if (changes['datosFicha6'] && changes['datosFicha6'].currentValue) {
      this.populateForm(changes['datosFicha6'].currentValue);
    }
    if (changes['activarAutosave']?.currentValue === true && !this.ficha6Form.pristine) {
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

    this.controlarCampoDetalle106('p6_1', 'p6_2', 'N');
    this.controlarBloqueCampos('p6_2', 'div_p6_2_1', 'S');
    this.controlarBloqueCampos('p6_2', 'div_p6_2_1', 'S', ['p6_2_1a_otra_detalle','p6_2_1b_otra_detalle','p6_2_1c_otra_detalle','p6_2_1d_otra_detalle','p6_2_1e_otra_detalle','p6_2_1f_otra_detalle','p6_2_1g_otra_detalle']);
    this.controlarCampoDetalle106('p6_1', 'p6_3', 'N');
    this.controlarBloqueCampos('p6_1', 'div_p6_4', 'N');
    this.controlarCampoDetalle106('p6_1', 'p6_4_observaciones', 'N');

  //  this.controlarBloqueCampos('p6_1', 'div_p6_5', 'S');
   // this.controlarCampoDetalle106('p6_1', 'p6_6', 'N');

    this.controlarCampoDetalle106('p6_6', 'p6_7_1', 'S');
    
    this.controlarCampoDetalle106('p6_6', 'p6_7_2', 'S');
    this.controlarCampoDetalle106('p6_6', 'p6_7_3', 'S');

    this.controlarCampoDetalle106('p6_6', 'p6_7_4', 'S');


    this.controlarCampoDetalle106('p6_2_1a_otra', 'p6_2_1a_otra_detalle', 'S');
    this.controlarCampoDetalle106('p6_2_1b_otra', 'p6_2_1b_otra_detalle', 'S');
    this.controlarCampoDetalle106('p6_2_1c_otra', 'p6_2_1c_otra_detalle', 'S');
    this.controlarCampoDetalle106('p6_2_1d_otra', 'p6_2_1d_otra_detalle', 'S');
    this.controlarCampoDetalle106('p6_2_1e_otra', 'p6_2_1e_otra_detalle', 'S');
    this.controlarCampoDetalle106('p6_2_1f_otra', 'p6_2_1f_otra_detalle', 'S');
    this.controlarCampoDetalle106('p6_2_1g_otra', 'p6_2_1g_otra_detalle', 'S');

    this.controlarCampoDetalle106('p6_7_4', 'p6_7_4_detalle', 'S');

  }

  private populateForm(data: any): void {
    if (!data) return;
    this.ficha6Form.patchValue(data);
    this.idFicha = this.ficha6Form.get('idFicha')?.value;
  }

  // --- MÉTODOS PÚBLICOS (ACCIONES DE USUARIO) ---


 private controlarCampoDetalle106(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
    this.ficha6Form.get(radioControlName)?.valueChanges.subscribe(value => {
      const detalleControl = this.ficha6Form.get(detalleControlName);
      if (value !== habilitarValor) {
        detalleControl?.reset();
        detalleControl?.disable();
      } else {
        detalleControl?.enable();
      }
    });
  }

  private controlarBloqueCampos(
    radioControlName: string,
    divId: string,
    habilitarValor: string = 'S',
    excludeControls: string[] = []
  ): void {this.ficha6Form.get(radioControlName)?.valueChanges.subscribe(value => {
      const divElement = document.getElementById(divId);
      if (!divElement) return;const formControls = Array.from(divElement.querySelectorAll('[formControlName]'))
        .map(el => el.getAttribute('formControlName'))
        .filter((name): name is string => !!name && !excludeControls.includes(name));
      const radioGroups = Array.from(divElement.querySelectorAll('mat-radio-button'))
        .map(el => el.getAttribute('name'))
        .filter((name): name is string => !!name && name.startsWith('radio_'))
        .map(name => name.replace('radio_', ''));
      const allControls = [...new Set([...formControls, ...radioGroups])];
      const debeHabilitar = value === habilitarValor;
      allControls.forEach(controlName => {
        const control = this.ficha6Form.get(controlName);
        if (!control) return;
        if (debeHabilitar) {control.enable();
        } else {control.reset();control.disable();}
      });
      if (!debeHabilitar) {Array.from(divElement.querySelectorAll('mat-radio-button')).forEach(radio => {
          const radioName = radio.getAttribute('name');
          if (radioName && radioName.startsWith('radio_')) {const controlName = radioName.replace('radio_', '');
            if (!excludeControls.includes(controlName)) {const input = radio.querySelector('input');
              if (input) input.checked = false;
            }}});}});
    const currentValue = this.ficha6Form.get(radioControlName)?.value;
    this.ficha6Form.get(radioControlName)?.setValue(currentValue);
  }

//////////////////////////////////////////////////////////////////////////////////////
  // --- MÉTODOS PRIVADOS DE UTILIDAD Y LÓGICA REACTIVA ---

  limitLengthAndValueCero(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    value = value.replace(/[^0-9]/g, '').slice(0, 2);
    input.value = value;
    if (value === '') {
      this.ficha6Form.get(controlName)?.setValue(null);
    } else {
      const numericValue = parseInt(value, 10);
      this.ficha6Form.get(controlName)?.setValue(numericValue);
    }
  }

  limitarDigitosTextareaa(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value; // Obtener el valor actual del input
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
      this.ficha6Form.get(controlName)?.setValue(null);
    } else {
      const numericValue = parseInt(value, 10);
      this.ficha6Form.get(controlName)?.setValue(numericValue);
    }
  }


   limitLengthAndValue(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    if (value.length > 4) {
      input.value = value.slice(0, 4);
      this.ficha6Form.get(controlName)?.setValue(input.value);
      return;
    }
    const numericValue = parseInt(value);
    if (numericValue <= 0) {
      input.value = '';
      this.ficha6Form.get(controlName)?.setValue(null);
    }
  }
  onNumberKeyDown(event: KeyboardEvent) {
    const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (!/[0-9]/.test(event.key) && !allowedKeys.includes(event.key)) {
      event.preventDefault();
    }
  }

  operarCampos(
    camposEntrada: string[],
    campoSalida: string,
    operador: '+' | '-' | '*' | '/' = '+',
    formGroup: FormGroup = this.ficha6Form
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



  limitDigi(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    const regex = /^(\d{0,3})(\.\d{0,2})?$/;
    if (!regex.test(value)) {
      value = value.replace(/[^0-9.]/g, '');
      const parts = value.split('.');
      if (parts[0]) {
        parts[0] = parts[0].slice(0, 3);
      }
      if (parts.length > 1) {
        parts[1] = parts[1].slice(0, 2);
        value = parts[0] + '.' + parts[1];
      } else {
        value = parts[0];
      }
      input.value = value;
      this.ficha6Form.get(controlName)?.setValue(value === '' ? null : value);
      return;
    }
    this.ficha6Form.get(controlName)?.setValue(value === '' ? null : value);
  }

  ////////////////////
  /////////////////////
  operarCamposDecimal(
    camposEntrada: string[],
    campoSalida: string,
    operador: '+' | '-' | '*' | '/' = '+',
    formGroup: FormGroup = this.ficha6Form
  ): void {
    this.calcularResultadoDecimal(camposEntrada, campoSalida, operador, formGroup);
    camposEntrada.forEach(campo => {
      formGroup.get(campo)?.valueChanges.subscribe(() => {
        this.calcularResultadoDecimal(camposEntrada, campoSalida, operador, formGroup);
      });
    });
  }


    limitarDigitosTextarea(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value;
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength);
    }
  }


   validarLongitudMaxima(controlName: string, maxLength: number): void {
    const control = this.ficha6Form.get(controlName);
    if (control) {
      const valor = control.value;
      if (valor && valor.length > maxLength) {
        control.setValue(valor.slice(0, maxLength));
      }
    }
  }

  private calcularResultadoDecimal(
    camposEntrada: string[],
    campoSalida: string,
    operador: string,
    formGroup: FormGroup
  ): void {
    const decimales = 2;
    const factor = Math.pow(10, decimales);
    let resultado = 0;
    camposEntrada.forEach((campo, index) => {
      const valor = parseFloat(formGroup.get(campo)?.value) || 0;
      const valorAjustado = Math.round(valor * factor);

      if (index === 0) {
        resultado = valorAjustado;
      } else {
        switch (operador) {
          case '+': resultado += valorAjustado; break;
          case '-': resultado -= valorAjustado; break;
          case '*': resultado *= valorAjustado / factor; break;
          case '/': resultado = (resultado * factor) / valorAjustado; break;
          default: resultado += valorAjustado;
        }
      }
    });
    if (operador === '*' || operador === '/') {
      resultado = Math.round(resultado * factor) / factor;
    } else {
      resultado = resultado / factor;
    }
    formGroup.get(campoSalida)?.setValue(resultado, { emitEvent: false });
  }
  ///////////////////////////////////////////////////////////////
  
  
  public guardarSeccion6(): void {
     this.guardarDatos('C'); // Guardado completo
   }
   public guardarSeccion6Incompleta(): void {
     this.guardarDatos('I'); // Guardado parcial
   }

  private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
    
       if (estado === 'C' && this.ficha6Form.invalid) {
         this.ficha6Form.markAllAsTouched();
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
           this.fichaService.guardarFichaSeccion6(seccionData).pipe(takeUntil(this.destroy$))
         );
         Swal.fire({
           icon: 'success',
           title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
           showConfirmButton: true,
         });
         this.onGuardar.emit();
         this.onEstadoActualizado.emit(seccionData.estado_s6);
         this.ficha6Form.markAsPristine();
       } catch (err) {
         console.error('Error al guardar sección 6:', err);
         Swal.fire('Error', 'No se pudo guardar la Sección 6.', 'error');
       }
     }

  
  private verificarCamposInvalidos(): void {
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO ---');
    Object.keys(this.ficha6Form.controls).forEach(nombreControl => {
      const control = this.ficha6Form.get(nombreControl);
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

  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha6Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s6 = estado;
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }



  
    public validarSeccion(): void {
      const estado = this.ficha6Form.get('estado_s6')?.value;
      const idFicha = this.idFicha; 
  
      if (!idFicha) {
        Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
        return;
      }
  
      if (estado !== 'C') {
        Swal.fire('Validación no permitida', 'La sección 6 debe estar guardada como "Completa" para poder validarla.', 'warning');
        return;
      }
  
      const payload = { idFichas6: idFicha, valida_s6: '1' };
  
      this.fichaService.validarFichaSeccion6(payload).pipe(takeUntil(this.destroy$)).subscribe({
        next: () => {
  
          this.ficha6Form.get('valida_s6')?.setValue('1');
          this.seccionValidada.emit();
          Swal.fire({ icon: 'success', title: 'Sección 6 Validada', showConfirmButton: false, timer: 2000 });
        },
        error: (err) => {
          console.error('Error al validar la sección 6:', err);
          Swal.fire('Error', 'No se pudo validar la sección 6.', 'error');
        }
      });
    }
  

  private autosaveSilencioso(): void {
    if (!this.idFicha || this.ficha6Form.pristine) return;
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion6(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.onEstadoActualizado.emit('I');
        this.ficha6Form.markAsPristine();
        console.log('Autosave sección 6 exitoso.');
      },
      error: (err) => console.error('Error en autosave de sección 6:', err)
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
  


  public tieneRolEspecialista(): boolean {
    return this.authService.getRoles().includes('ESPECIALISTA');
  }
}

