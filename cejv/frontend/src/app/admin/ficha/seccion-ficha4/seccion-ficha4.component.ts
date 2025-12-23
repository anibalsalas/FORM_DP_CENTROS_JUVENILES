import { Component, EventEmitter, Output, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, inject } from '@angular/core';
import { HttpClient, HttpEventType } from '@angular/common/http';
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
import { MY_DATE_FORMATS } from '../seccion-ficha1/seccion-ficha1.component'; // Asumiendo que esta es la fuente de los formatos
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-seccion-ficha4',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatCheckboxModule, MatDatepickerModule,
    MatNativeDateModule
  ],
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'es-PE' },
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS }
  ],
  templateUrl: './seccion-ficha4.component.html',
    styleUrls: ['./seccion-ficha4.component.scss'] 
})
export class SeccionFicha4Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha4: any;
  @Input() activarAutosave!: boolean;
  @Output() seccionValidada = new EventEmitter<void>();
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();

  // --- Propiedades del Componente ---
  ficha4Form: FormGroup;
  private idFicha: number | null = null;
  private destroy$ = new Subject<void>();

  // --- Inyección de Dependencias Moderna ---
  private readonly fb = inject(FormBuilder);
  private readonly fichaService = inject(FichaService);
  private readonly authService = inject(AuthService);
  private readonly http = inject(HttpClient);

  constructor() {
    this.ficha4Form = this.fb.group({
      // Se mantienen los controles base y de auditoría
      idFicha: [null],
      idFichas4: [null], // Asumiendo que existe un ID para la sección 4
      usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
      estado_s4: [''], usuValida: [''], fchValida: [null],valida_s4: [null],

   p4_1_t1_varones: [0, [Validators.min(0)]],
      p4_1_t2_varones: [0, [Validators.min(0)]],
      p4_1_t3_varones: [0, [Validators.min(0)]],
      p4_1_t1_mujeres: [0, [Validators.min(0)]],
      p4_1_t2_mujeres: [0, [Validators.min(0)]],
      p4_1_t3_mujeres: [0, [Validators.min(0)]],
      p4_1_total_hombres: [''],
      p4_1_total_mujeres: [''],

      p4_2a_pmt:['', Validators.required],
      p4_2a_estado:[''],
      p4_2a_observaciones:[''],
      p4_2b_pmt:['', Validators.required],
      p4_2b_estado:[''],
      p4_2b_observaciones:[''],
      p4_2c_pmt:['', Validators.required],
      p4_2c_estado:[''],
      p4_2c_observaciones:[''],
      p4_total_pmt:[''],
      p4_3_2a:['', Validators.required],
      p4_3_3a:[''],
      p4_3_4a:[''],
      p4_3_5a:[''],
      p4_3_2b:['', Validators.required],
      p4_3_3b:[''],
      p4_3_4b:[''],
      p4_3_5b:[''],
      p4_3_2c:[''],
      p4_3_3c:[''],
      p4_3_4c:[''],
      p4_3_5c:[''],
      p4_3_2d:['', Validators.required],
      p4_3_3d:[''],
      p4_3_4d:[''],
      p4_3_5d:[''],
      p4_3_2e:['', Validators.required],
      p4_3_3e:[''],
      p4_3_4e:[''],
      p4_3_5e:[''],
      p4_3_2f:['', Validators.required],
      p4_3_3f:[''],
      p4_3_4f:[''],
      p4_3_5f:[''],

      p4_4:['', Validators.required],
      p4_4_1:[''],
      p4_4_2a:[''],
      p4_4_2b:[''],
      p4_4_2c:[''],
      p4_4_2d:[''],
      p4_4_2e:[''],
      p4_4_2eDetalle:[''],
      p4_5:[''],
      p4_5Detalle:[''],
      p4_6_1:[''],
      p4_6_2:[''],
      p4_6_3:[''],
      p4_6_4:[''],
      p4_6_5:[''],
      p4_6_6:[''],
      p4_6_7:[''],
      p4_6_7Detalle:[''],
      p4_7_1:[''],
      p4_7_2:[''],
      p4_7_3:[''],
      p4_7_4:[''],
      p4_7_4Detalle:[''],
      p4_7_5:[''],
      p4_7_1_h:[''],
      p4_7_1_f:[''],
      p4_7_2Detalle:[''],
      p4_8_1:[''],
      p4_8_2:[''],
      p4_8_3:[''],
      p4_8_4:[''],
      p4_8_5:[''],
      p4_8_1Detalle:[''],
      comentarios:[''],
      p4_9a: [''],
      p4_9b:[''],
      p4_9c:[''],
      p4_9d:[''],
      p4_9e:[''],
      p4_9eDetalle:[''],
      p4_10a:[''],
      p4_10b:[''],
      p4_10c:[''],
      p4_10d:[''],
      p4_10e:[''],
      p4_10eDetalle:['']

    });
  }

  // =================================================
  // === CICLOS DE VIDA DE ANGULAR (REESTRUCTURADOS) ===
  // =================================================

  ngOnInit(): void {
    this.setupAllFormListeners();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['datosFicha4'] && changes['datosFicha4'].currentValue) {
      this.populateForm(changes['datosFicha4'].currentValue);
    }
    if (changes['activarAutosave']?.currentValue === true && !this.ficha4Form.pristine) {
      this.autosaveSilencioso();
    }
  }

  ngOnDestroy(): void {
    // 3. Se asegura de que todas las suscripciones se destruyan para prevenir fugas de memoria.
    this.destroy$.next();
    this.destroy$.complete();
  }

  // =================================================
  // === MÉTODOS PRIVADOS DE CONFIGURACIÓN Y LÓGICA ===
  // =================================================

 
  private setupAllFormListeners(): void {
    this.configurarValidacionP410();
    
    // Resta
    this.operarCampos(['campoA', 'campoB'], 'diferencia', '-');
    // Multiplicación
    this.operarCampos(['base', 'factor'], 'producto', '*');
   // Suma
    this.operarCampos(['p4_1_t1_varones', 'p4_1_t2_varones', 'p4_1_t3_varones'], 'p4_1_total_hombres', '+');
    this.operarCampos(['p4_1_t1_mujeres', 'p4_1_t2_mujeres', 'p4_1_t3_mujeres'], 'p4_1_total_mujeres', '+');

// Para todas las operaciones
    this.operarCamposDecimal(['campo1', 'campo2'], 'resultado', '*');
// Para solo suma
    this.operarCamposDecimal(['p4_2a_pmt','p4_2b_pmt', 'p4_2c_pmt'], 'p4_total_pmt','+');

    this.setupNumberDependency('p4_3_2a', ['p4_3_3a']);
    this.controlarCampoDetalle1('p4_3_3a', 'p4_3_4a', 'N');
    this.controlarCampoDetalle1('p4_3_3a', 'p4_3_5a', 'N');

    this.setupNumberDependency('p4_3_2b', ['p4_3_3b']);
    this.controlarCampoDetalle1('p4_3_3b', 'p4_3_4b', 'N');
    this.controlarCampoDetalle1('p4_3_3b', 'p4_3_5b', 'N');

    this.setupNumberDependency('p4_3_2c', ['p4_3_3c']);
    this.controlarCampoDetalle1('p4_3_3c', 'p4_3_4c', 'N');
    this.controlarCampoDetalle1('p4_3_3c', 'p4_3_5c', 'N');

    this.setupNumberDependency('p4_3_2d', ['p4_3_3d']);
    this.controlarCampoDetalle1('p4_3_3d', 'p4_3_4d', 'N');
   this.controlarCampoDetalle1('p4_3_3d', 'p4_3_5d', 'N');

    this.setupNumberDependency('p4_3_2e', ['p4_3_3e']);
    this.controlarCampoDetalle1('p4_3_3e', 'p4_3_4e', 'N');
    this.controlarCampoDetalle1('p4_3_3e', 'p4_3_5e', 'N');

    this.setupNumberDependency('p4_3_2f', ['p4_3_3f']);
   this.controlarCampoDetalle1('p4_3_3f', 'p4_3_4f', 'N');
    this.controlarCampoDetalle1('p4_3_3f', 'p4_3_5f', 'N');


    this.controlarCampoDetalle1('p4_4', 'p4_4_1', 'S');

    this.controlarCampoDetalle1('p4_4_1', 'p4_4_2a', 'S');
    this.controlarCampoDetalle1('p4_4_1', 'p4_4_2b', 'S');
    this.controlarCampoDetalle1('p4_4_1', 'p4_4_2c', 'S');
    this.controlarCampoDetalle1('p4_4_1', 'p4_4_2d', 'S');
    this.controlarCampoDetalle1('p4_4_1', 'p4_4_2e', 'S');


    // this.setupCheckboxDependencyxx('p4_4_2d', 'p4_4_2a', 'S');
    // this.setupCheckboxDependencyxx('p4_4_2d', 'p4_4_2b', 'S');
    // this.setupCheckboxDependencyxx('p4_4_2d', 'p4_4_2c', 'S');
    // this.setupCheckboxDependencyxx('p4_4_2d', 'p4_4_2e', 'S');

    this.controlarCampoDetalle1('p4_4_2e', 'p4_4_2eDetalle', 'S');






    this.controlarCampoDetalle1('p4_5', 'p4_5Detalle', 'D');

    this.controlarCampoDetalle1('p4_6_7', 'p4_6_7Detalle', 'S');
    this.controlarCampoDetalle1('p4_7_4', 'p4_7_4Detalle', 'S');

    this.setupCheckboxDependency('p4_7_5', 'p4_7_4', 'S');
    this.setupCheckboxDependency('p4_7_5', 'p4_7_3', 'S');
    this.setupCheckboxDependency('p4_7_5', 'p4_7_2', 'S');
    this.setupCheckboxDependency('p4_7_5', 'p4_7_1', 'S');

    this.setupCheckboxDependency('p4_8_5', 'p4_8_4', 'S');
    this.setupCheckboxDependency('p4_8_5', 'p4_8_3', 'S');
    this.setupCheckboxDependency('p4_8_5', 'p4_8_2', 'S');
    this.setupCheckboxDependency('p4_8_5', 'p4_8_1', 'S');
    this.setupCheckboxDependency('p4_8_5', 'p4_8_1', 'S');

    this.setupCheckboxDependency('p4_8_5', 'p4_8_1Detalle', 'S');
    this.setupCheckboxDependency('p4_8_5', 'comentarios', 'S');

    this.setupCheckboxDependency('p4_9d', 'p4_9e', 'S');
    this.setupCheckboxDependency('p4_9d', 'p4_9c', 'S');
    this.setupCheckboxDependency('p4_9d', 'p4_9b', 'S');
    this.setupCheckboxDependency('p4_9d', 'p4_9a', 'S');
    this.controlarCampoDetalle1('p4_9e', 'p4_9eDetalle', 'S');

    this.setupCheckboxDependency('p4_10d', 'p4_10e', 'S');
    this.setupCheckboxDependency('p4_10d', 'p4_10c', 'S');
    this.setupCheckboxDependency('p4_10d', 'p4_10b', 'S');
    this.setupCheckboxDependency('p4_10d', 'p4_10a', 'S');
    this.controlarCampoDetalle1('p4_10e', 'p4_10eDetalle', 'S');

  }


  private populateForm(data: any): void {
    if (!data) return;
  //  console.log("Datos recibidos en populateForm (Sección 4):", data);
    this.ficha4Form.patchValue(data);
    this.idFicha = this.ficha4Form.get('idFicha')?.value;
   // console.log(`%c[DEPURACIÓN SECCIÓN 4] - Valor de idFicha asignado: ${this.idFicha}`, 'color: blue; font-weight: bold;');

  }

//  ngAfterViewInit() {
//   // Chequeo para detectar mismatches entre form y HTML
//   const formControls = Object.keys(this.ficha4Form.controls);
//   const formControlsFromHTML = Array.from(document.querySelectorAll('[formControlName]')).map(
//     (el: any) => el.getAttribute('formControlName')
//   );
//   const diff1 = formControls.filter(fc => !formControlsFromHTML.includes(fc));
//   const diff2 = formControlsFromHTML.filter(fc => !formControls.includes(fc));
//   if (diff1.length > 0) {
//     console.warn('Controles en el form pero no en el HTML:', diff1);
//   }
//   if (diff2.length > 0) {
//     console.warn('Controles en el HTML pero no en el form:', diff2);
//   }
// }



  private configurarValidacionP410(): void {
    const controlP410 = this.ficha4Form.get('p4_10');
    if (!controlP410) return;

    controlP410.valueChanges.pipe(
      startWith(controlP410.value),
      takeUntil(this.destroy$)
    ).subscribe(valor => {
      const detalleControl = this.ficha4Form.get('p4_10Detalle');
      if (valor === 'C') {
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

  // --- MÉTODOS PÚBLICOS (ACCIONES DE USUARIO) ---

  limitLengthAndValueCero(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    value = value.replace(/[^0-9]/g, '').slice(0, 4);
    input.value = value;
    if (value === '') {
      this.ficha4Form.get(controlName)?.setValue(null);
    } else {
      const numericValue = parseInt(value, 10);
      this.ficha4Form.get(controlName)?.setValue(numericValue);
    }
  }

    limitarDigitosGenerico(event: any, controlName: string, maxDigits: number = 4): void {
  const valor = event.target.value;

  // Limpiamos cualquier caracter no numérico
  const soloNumeros = valor.replace(/\D/g, '');

  if (soloNumeros.length > maxDigits) {
    const nuevoValor = soloNumeros.slice(0, maxDigits);
    event.target.value = nuevoValor;
    this.ficha4Form.get(controlName)?.setValue(+nuevoValor);
  } else {
    this.ficha4Form.get(controlName)?.setValue(+soloNumeros);
  }
}

  onNumberKeyDown(event: KeyboardEvent) {
    // Permitir solo teclas numéricas y comandos especiales
    const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (!/[0-9]/.test(event.key) && !allowedKeys.includes(event.key)) {
      event.preventDefault();
    }
  }

  limitLengthAndValue(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    if (value.length > 4) {
      input.value = value.slice(0, 4);
      this.ficha4Form.get(controlName)?.setValue(input.value);
      return;
    }
    const numericValue = parseInt(value);
    if (numericValue <= 0) {
      input.value = '';
      this.ficha4Form.get(controlName)?.setValue(null);
    }
  }

    limitarDigitosTextareaa(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value; // Obtener el valor actual del input
    // Limitar la longitud del valor al máximo permitido
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength); // Truncar al máximo
    }
  }

   validarLongitudMaxima(controlName: string, maxLength: number): void {
    const control = this.ficha4Form.get(controlName);
    if (control) {
      const valor = control.value;
      if (valor && valor.length > maxLength) {
        control.setValue(valor.slice(0, maxLength));
      }
    }
  }

  // private setupCheckboxDependency(
  //   controlPrincipal: string,
  //   controlDependiente: string,
  //   valorActivador: any = 'S'
  // ): void {
  //   this.ficha4Form.get(controlPrincipal)?.valueChanges.subscribe(value => {
  //     const dependiente = this.ficha4Form.get(controlDependiente);
  //     if (value === valorActivador) {
  //       dependiente?.disable();
  //       dependiente?.reset();
  //     } else {
  //       dependiente?.enable();
  //     }
  //   });
  // }


    private setupCheckboxDependency(
    controlPrincipal: string,
    controlDependiente: string,
    valorActivador: any = 'S'
  ): void {
    this.ficha4Form.get(controlPrincipal)?.valueChanges.subscribe(value => {
      const dependiente = this.ficha4Form.get(controlDependiente);
      if (value === valorActivador) {
        dependiente?.disable();
        dependiente?.reset();
      } else {
        dependiente?.enable();
      }
    });

  }




  
private setupCheckboxDependencyxx(
  controlPrincipal: string,
  controlDependiente: string,
  valorActivador: any = 'S'
): void {
  const principal = this.ficha4Form.get(controlPrincipal);
  const dependiente = this.ficha4Form.get(controlDependiente);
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


  //   private controlarCampoDetalle1(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
  //   this.ficha4Form.get(radioControlName)?.valueChanges.subscribe(value => {
  //     const detalleControl = this.ficha4Form.get(detalleControlName);
  //     if (value !== habilitarValor) {
  //       detalleControl?.reset();
  //       detalleControl?.disable();
  //     } else {
  //       detalleControl?.enable();
  //     }
  //   });
  // }

  
   private controlarCampoDetalle1(radioControlName: string, detalleControlName: string, habilitarValor: string): void {
  const radioControl = this.ficha4Form.get(radioControlName);
  const detalleControl = this.ficha4Form.get(detalleControlName);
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

operarCamposDecimal(
    camposEntrada: string[],
    campoSalida: string,
    operador: '+' | '-' | '*' | '/' = '+',
    formGroup: FormGroup = this.ficha4Form
  ): void {
    this.calcularResultadoDecimal(camposEntrada, campoSalida, operador, formGroup);
    camposEntrada.forEach(campo => {
      formGroup.get(campo)?.valueChanges.subscribe(() => {
        this.calcularResultadoDecimal(camposEntrada, campoSalida, operador, formGroup);
      });
    });
  }

  // private setupNumberDependency(controlPrincipal: string, controlesDependientes: string[]): void {
  //   this.ficha4Form.get(controlPrincipal)?.valueChanges.subscribe(value => {
  //     const tieneValor = value !== null && value !== '';
  //     controlesDependientes.forEach(dep => {
  //       const control = this.ficha4Form.get(dep);
  //       if (control) {
  //         if (tieneValor) {
  //           control.enable();
  //         } else {
  //           control.disable();
  //           control.reset();
  //         }
  //       }
  //     });
  //   });
  // }
  


  
  private setupNumberDependency(controlPrincipal: string, controlesDependientes: string[]): void {
  const principalControl = this.ficha4Form.get(controlPrincipal);

  if (!principalControl) {
    console.warn(`El control principal '${controlPrincipal}' no existe`);
    return;
  }

  const actualizarDependientes = (valor: any): void => {
    const esNumeroValido = !isNaN(valor) && Number(valor) >= 0;
    controlesDependientes.forEach(dep => {
      const control = this.ficha4Form.get(dep);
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

///suma/ resta / multiplicacion cual quier campo
  operarCampos(
    camposEntrada: string[],
    campoSalida: string,
    operador: '+' | '-' | '*' | '/' = '+',
    formGroup: FormGroup = this.ficha4Form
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


  ///suma/ resta / multiplicacion cual quier campo en DECIMALES
///////////////////////
  limitDigi(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    const regex = /^(\d{0,10})(\.\d{0,2})?$/;
    if (!regex.test(value)) {
      value = value.replace(/[^0-9.]/g, '');
      const parts = value.split('.');
      if (parts[0]) {
        parts[0] = parts[0].slice(0, 5);
      }
      if (parts.length > 1) {
        parts[1] = parts[1].slice(0, 2);
        value = parts[0] + '.' + parts[1];
      } else {
        value = parts[0];
      }
      input.value = value;
      this.ficha4Form.get(controlName)?.setValue(value === '' ? null : value);
      return;
    }
    this.ficha4Form.get(controlName)?.setValue(value === '' ? null : value);
  }
  /**
   * 
   * Métodos públicos que llaman a la lógica de guardado privada.
   * Estos son los métodos que tu plantilla HTML debe llamar.
   */
  public guardarSeccion4(): void {
    this.guardarDatos('C');
  }
  
  public guardarSeccion4Incompleta(): void {
    this.guardarDatos('I');
  }

  /**
   * Lógica de guardado centralizada.
   */
  
  // MEJORA: El método ahora es 'async' para poder usar 'await'.


  private guardarDatos(estado: 'C' | 'I'): void {
  if (estado === 'C' && this.ficha4Form.invalid) {
    this.ficha4Form.markAllAsTouched();
    this.verificarCamposInvalidos();
    Swal.fire('Formulario Inválido', 'Por favor, complete todos los campos requeridos.', 'warning');
    return;
  }

  // --- MEJORA 1: Indicador de carga con mejor UX visual ---
  Swal.fire({
    title: 'Guardando...',
    text: 'Por favor espere',
    backdrop: `rgba(0, 0, 0, 0.4);`,
    allowOutsideClick: false,
    showConfirmButton: false, 
    willOpen: () => { 
      Swal.showLoading();
    }
  });

  const seccionData = this.prepareSaveData(estado);
  console.log('FRONTEND: Enviando este objeto al backend ->', seccionData);

  this.fichaService.guardarFichaSeccion4(seccionData)
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (respuesta) => {
        // MEJORA 2: Se actualiza el Swal de éxito para que no se cierre solo.
        Swal.fire({
          icon: 'success',
          title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
          showConfirmButton: true, // El usuario lo cierra manualmente
          timer: undefined // Se elimina el cierre automático
        });
        
        this.onGuardar.emit();
        this.onEstadoActualizado.emit(seccionData.estado_s4);
        this.ficha4Form.markAsPristine();
      },
      error: (err) => {
        console.error('Error al guardar sección 4:', err);
        // Se asegura de cerrar el Swal de "cargando" en caso de error.
        Swal.fire('Error', 'No se pudo guardar la Sección 4.', 'error');
      }
    });
}

 public validarSeccion(): void {
  // 1. Obtiene el estado directamente del formulario.
  const estado = this.ficha4Form.get('estado_s4')?.value;
  // 2. Usa la propiedad de la clase 'this.idFicha', que es más fiable.
  const idFicha = this.idFicha;

  // 3. Las validaciones ahora usan el estado interno del componente.
  if (!idFicha) {
    Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
    return;
  }

  if (estado !== 'C') {
    Swal.fire({
      icon: 'warning',
      title: 'Validación no permitida',
      text: 'La sección 4 debe estar guardada como "Completa" para poder validarla.',
    });
    return;
  }

  const payload = { idFichas4: idFicha, valida_s4: '1' };

  this.fichaService.validarFichaSeccion4(payload)
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: () => {
        // 5. En caso de éxito, se actualiza el estado del formulario y se emite el evento.
        this.ficha4Form.get('valida_s4')?.setValue('1');
        this.seccionValidada.emit();
        Swal.fire({ icon: 'success', title: 'Sección 4 Validada', showConfirmButton: false, timer: 2000 });
      },
      error: (err) => {
        console.error('Error al validar la sección 4:', err);
        Swal.fire('Error', 'No se pudo validar la sección 4.', 'error');
      }
  });
}

  // --- MÉTODOS PRIVADOS DE UTILIDAD ---

  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha4Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s4 = estado;
    // Se asegura de que el idFicha esté presente
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }
  
  private autosaveSilencioso(): void {
    if (!this.idFicha || this.ficha4Form.pristine) return;
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion4(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.onEstadoActualizado.emit('I');
        this.ficha4Form.markAsPristine();
        console.log('Autosave sección 4 exitoso.');
      },
      error: (err) => console.error('Error en autosave de sección 4:', err)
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
    Object.keys(this.ficha4Form.controls).forEach(nombreControl => {
      const control = this.ficha4Form.get(nombreControl);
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



    permitirSoloNumeros(event: KeyboardEvent): void {
  const tecla = event.key;
  const teclasPermitidas = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab', 'Delete'];

  if (!/^[0-9]$/.test(tecla) && !teclasPermitidas.includes(tecla)) {
    event.preventDefault();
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

}