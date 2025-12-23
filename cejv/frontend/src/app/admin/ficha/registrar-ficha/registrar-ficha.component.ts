import { Component, Directive, EventEmitter, HostListener, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl, ValidatorFn, ValidationErrors, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import Swal from 'sweetalert2';
import { SeccionFicha1Component } from '../seccion-ficha1/seccion-ficha1.component';
import { SeccionFicha2Component } from '../seccion-ficha2/seccion-ficha2.component';
import { SeccionFicha3Component } from '../seccion-ficha3/seccion-ficha3.component';
import { SeccionFicha4Component } from '../seccion-ficha4/seccion-ficha4.component';
import { SeccionFicha5Component } from '../seccion-ficha5/seccion-ficha5.component';
import { SeccionFicha6Component } from '../seccion-ficha6/seccion-ficha6.component';
import { SeccionFicha7Component } from '../seccion-ficha7/seccion-ficha7.component';
import { SeccionFicha8Component } from '../seccion-ficha8/seccion-ficha8.component'; 

import { FichaPadronEntity } from '../../../models/ficha-padron.model';
import { FichaService } from '../../../services/ficha.service';
import { environment } from '../../../../environments/environment';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';

import { Observable, startWith, map, takeUntil, Subject } from 'rxjs';
import { NoNegativosDirective } from '../../../shared/directives/no-negativos.directive';
import { UsuarioRolService } from '../../../services/usuario-rol.service';
import { SeccionFicha9Component } from '../seccion-ficha9/seccion-ficha9.component';
import { SeccionFicha10Component } from '../seccion-ficha10/seccion-ficha10.component';
import { SeccionFicha11Component } from '../seccion-ficha11/seccion-ficha11.component';
import { MatIconModule } from '@angular/material/icon';


export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'DD/MM/YYYY',
  },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'MMMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};


export function yearValidator(requiredYear: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    
    if (!value) {
      return null;
    }
    const dateValue = new Date(value);

    if (isNaN(dateValue.getTime())) {
      return { fechaInvalida: true }; 
    }

    const year = dateValue.getFullYear();
    
    return year !== requiredYear 
      ? { anioInvalido: { anioRequerido: requiredYear, anioActual: year } } 
      : null;
  };
}
// Definición del tipo para las secciones
type SeccionKey = 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8' | 's9' | 's10' | 's11';



@Component({
  selector: 'app-registrar-ficha',
  standalone: true,
  templateUrl: './registrar-ficha.component.html',
   styleUrls: ['./registrar-ficha.component.scss'] ,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule,
    MatRadioModule,
    MatDividerModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatExpansionModule,
    SeccionFicha1Component, 
    SeccionFicha2Component, 
    SeccionFicha3Component, 
    SeccionFicha4Component,
    SeccionFicha5Component,
    SeccionFicha6Component,
    SeccionFicha7Component,
    SeccionFicha8Component,
    SeccionFicha9Component,
    SeccionFicha10Component,
    SeccionFicha11Component,
    MatSelectModule,        
    MatOptionModule,
    MatAutocompleteModule,
    MatSnackBarModule, MatIconModule
  ],
  encapsulation: ViewEncapsulation.None
})



export class RegistrarFichaComponent implements OnInit {

  fichaForm: FormGroup;
  idFichaGuardado: number | null = null;
  mensajeEstadoFicha: 'I' | 'C' | null = null;

  totalP1_1_total_total: number | null = null;

//////////Busqueda dinámica /////////////////////////////
filtroEntidadControl = new FormControl('');

  padronList: any[] = []; 
  entidadesFiltradas!: Observable<any[]>;

  mostrar: Record<SeccionKey, boolean> = {
    s1: false, s2: false, s3: false, s4: false, s5: false, s6: false, s7: false, s8: false, s9: false, s10: false, s11: false
  };

  completadas: Record<SeccionKey, boolean> = {
    s1: false, s2: false, s3: false, s4: false, s5: false, s6: false, s7: false, s8: false, s9: false, s10: false, s11: false
  };

  validadas: Record<SeccionKey, boolean> = {
  s1: false, s2: false, s3: false, s4: false, s5: false, s6: false, s7: false, s8: false, s9: false, s10: false, s11: false
};


  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private snackBar: MatSnackBar,
    private fichaService: FichaService,
    private usuarioRolService: UsuarioRolService
  ) {
    this.fichaForm = this.fb.group({


      usuRegistro: [''],
      fchRegistro: [null],
      usuActualiza: [''],
      fchActualiza: [null],
      estado: [''],

      txt_desc_depe_tde: [''],
      txt_comisionado: [''],

      codUnico: ['', [Validators.required, Validators.maxLength(11)]],
      nomComisionado: [
        '',
        [
          Validators.required,
          Validators.maxLength(498),
          Validators.pattern(/^[A-ZÁÉÍÓÚÑ ]*$/) // Letras mayúsculas con tildes y espacios
        ]
      ],
      dniComisionado: ['', [Validators.required, Validators.maxLength(8), Validators.pattern(/^\d{8}$/)]],
      celComisionado: ['', [Validators.required, Validators.maxLength(9), Validators.pattern(/^\d{1,9}$/)]],
    

       fchSupervision: [null, [Validators.required, yearValidator(2025)]],
       fchSupervisionFin: [null, [Validators.required, yearValidator(2025)]],

      nomEntidad: ['', Validators.required],
      departamento: [''],
      provincia: [''],
      distrito: [''],
      correoInstitucional: ['', [Validators.required, Validators.maxLength(200)]],
      telInstitucional: [''],
      aceptar: [''],
      flagValidar: [''],
      usuValida: [''],
      fchValida: [null],
      codiDepeTde: [''],
      correoEntrevistador: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
      tipodocEntrevistador: [''],
      categoria: [''],
      nomFuncionario: [''],
      dniFuncionario:  ['', [Validators.required, Validators.maxLength(8), Validators.pattern(/^\d{8}$/)]],
      cargoFuncionario: ['', [Validators.required, Validators.maxLength(200)]],
      docFuncionario: ['', [Validators.required]],
      profesionFuncionario:  ['', [Validators.required, Validators.maxLength(100)]],
      especialidadFuncionario:  ['', [Validators.required, Validators.maxLength(100)]],
      celFuncionario: ['',
        [
          Validators.required,
          Validators.pattern(/^\d{1,9}$/)
        ]
      ],
      correoFuncionario: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
      fechaInicioCargo: [null, Validators.required],
      estudiosFuncionario: [''],
      estudiosFuncionarioOtros: [''],
      direccion: [
        '',
        [
          Validators.maxLength(198),
        ]
      ],
      nomUnidad: [
        '',
        [
          Validators.maxLength(198),
        ]
      ],
    },
      {
        validators: RegistrarFichaComponent.fechaFinMayorIgualInicioValidator()
      });
  }



    ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

    setCodi_depe_tde(value: string) {
    this.fichaForm.get('codi_depe_tde')?.setValue(value);
  }

  today: Date = new Date();



    private destroy$ = new Subject<void>();

    
activarAutosaveS1 = false;
activarAutosaveS2 = false;
activarAutosaveS3 = false;
activarAutosaveS4 = false;
activarAutosaveS5 = false;
activarAutosaveS6 = false;
activarAutosaveS7 = false;
activarAutosaveS8 = false;
activarAutosaveS9 = false;
activarAutosaveS10 = false;
activarAutosaveS11 = false;

avisarSeccion1Opened() { setTimeout(() => this.activarAutosaveS1 = true);  }
avisarSeccion2Opened() { this.activarAutosaveS2 = true; }
avisarSeccion3Opened() { this.activarAutosaveS3 = true; }
avisarSeccion4Opened() { this.activarAutosaveS4 = true; }
avisarSeccion5Opened() { this.activarAutosaveS5 = true; }
avisarSeccion6Opened() { this.activarAutosaveS6 = true; }
avisarSeccion7Opened() { this.activarAutosaveS7 = true; }
avisarSeccion8Opened() { this.activarAutosaveS8 = true; }
avisarSeccion9Opened() { this.activarAutosaveS9 = true; }
avisarSeccion10Opened() { this.activarAutosaveS10 = true; }
avisarSeccion11Opened() { this.activarAutosaveS11 = true; }

verificarCamposInvalidos(): void {
  Object.keys(this.fichaForm.controls).forEach(controlName => {
    const control = this.fichaForm.get(controlName);
    if (control && control.invalid) {
      console.warn(`⚠️ Campo inválido: ${controlName}`, control.errors);
    }
  });
}


guardarFicha(): void {
    if (this.fichaForm.invalid) {
      this.fichaForm.markAllAsTouched();
      this.snackBar.open('Por favor, completa todos los campos requeridos.', 'Cerrar', { duration: 3000 });
      return;
    }

    const fichaData = this.fichaForm.value;
    fichaData.estado = 'I';
    const token = localStorage.getItem('token');
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;

    if (this.idFichaGuardado) {
      // --- LÓGICA DE ACTUALIZACIÓN (ya la tienes) ---
    
      this.fichaService.obtenerFichaCompletaPorId(this.idFichaGuardado).subscribe({
    next: (dto) => {
      const fichaOriginal = dto.ficha;

      const fichaData = {
        ...fichaOriginal,
        ...this.fichaForm.value,
        estado: 'I'
      };

      this.http.put(`${environment.api_url}/api/ficha/actualizarFicha/${this.idFichaGuardado}`, fichaData, { headers }).subscribe({
            next: () => {
              localStorage.setItem('fichaPantbc', JSON.stringify(fichaData));
              Swal.fire({ icon: 'success', title: 'Ficha actualizada correctamente', showConfirmButton: false, timer: 2000 });
            },
            error: (err) => {
              console.error('Error al actualizar la ficha:', err);
              Swal.fire('Error', 'No se pudo actualizar la ficha.', 'error');
            }
          });
        },
        error: (err) => {
          console.error('Error al cargar ficha original para actualizar:', err);
        }
      });

    } else {
      // --- LÓGICA DE CREACIÓN ---
      this.http.post<any>(environment.api_url + '/api/ficha/guardarFicha', fichaData, { headers }).subscribe({
        next: (response: any) => {
          this.idFichaGuardado = response.idFicha || null;
          
      setTimeout(() => {
          this.datosFicha1 = { ...this.datosFicha1, idFicha: this.idFichaGuardado };
          this.datosFicha2 = { ...this.datosFicha2, idFicha: this.idFichaGuardado };
          this.datosFicha3 = { ...this.datosFicha3, idFicha: this.idFichaGuardado };
          this.datosFicha4 = { ...this.datosFicha4, idFicha: this.idFichaGuardado };
          this.datosFicha5 = { ...this.datosFicha5, idFicha: this.idFichaGuardado };
          this.datosFicha6 = { ...this.datosFicha6, idFicha: this.idFichaGuardado };
          this.datosFicha7 = { ...this.datosFicha7, idFicha: this.idFichaGuardado };
          this.datosFicha8 = { ...this.datosFicha8, idFicha: this.idFichaGuardado };
          this.datosFicha9 = { ...this.datosFicha9, idFicha: this.idFichaGuardado };
          this.datosFicha10 = { ...this.datosFicha10, idFicha: this.idFichaGuardado };
          this.datosFicha11 = { ...this.datosFicha11, idFicha: this.idFichaGuardado };
          }, 0);

          // El resto de tu lógica (localStorage, Swal) puede permanecer.
          Object.keys(this.mostrar).forEach((key) => this.mostrar[key as SeccionKey] = true);
          this.mensajeEstadoFicha = 'I';
          Swal.fire({ icon: 'success', title: 'Ficha guardada correctamente', text: `ID: ${this.idFichaGuardado}`, showConfirmButton: false, timer: 2500 });
        },
        error: (err) => {
          console.error('Error al guardar la ficha:', err);
          Swal.fire('Error', 'No se pudo guardar la ficha.', 'error');
        }
      });
    }
  }


  

  cancelar(): void {
    this.router.navigate(['/dashboard/ficha']);
  }

// actualizarEstadoSeccion(seccion: SeccionKey, estado: string) {
//   this.completadas[seccion] = (estado === 'C');
//   this.estadoSecciones[seccion] = estado; //  ACTUALIZA también el estado

//   localStorage.setItem('pantbc_completadas', JSON.stringify(this.completadas));

//   //  Re-evalúa si ya está toda la ficha completa
//   this.evaluarEstadoFichaCompleta();
// }

 actualizarEstadoSeccion(seccionKey: SeccionKey, estado: string): void {
    this.completadas[seccionKey] = estado === 'C';
    this.evaluarEstadoFichaCompleta();
  }


todasSeccionesGuardadas(): boolean {
  for (let i = 1; i <= 11; i++) {
    const datos = localStorage.getItem(`pantbc_s${i}`);
    
    // Validación para evitar el error
    if (!datos) return false;

    try {
      const parsed = JSON.parse(datos);

      if (!parsed || typeof parsed !== 'object') return false;

      const valores = Object.values(parsed);
      if (valores.some(v => v === null || v === '')) return false;
    } catch (e) {
      console.error(`❌ Error parseando sección ${i}:`, e);
      return false;
    }
  }
  return true;
}



 private habilitarPanelesDeSeccion(): void {
    Object.keys(this.mostrar).forEach(key => (this.mostrar as any)[key] = true);
  }


cargarDatosUsuario(): void {
  this.usuarioRolService.obtenerDatosUsuario().subscribe(usuario => {
    this.fichaForm.patchValue({
      usuRegistro: usuario.usuarioUsu,
      codiDepeTde: usuario.codiDepeTde
    });
  });
}



  ngOnInit(): void {

    this.cargarDatosUsuario();
    const token = localStorage.getItem('token');
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;

      this.fichaForm.get('nomFuncioPca')?.valueChanges.subscribe((valor: string | null) => {
      if (valor && valor !== valor.toUpperCase()) {
        this.fichaForm.get('nomFuncioPca')?.setValue(valor.toUpperCase(), { emitEvent: false });
      }
    });

    this.fichaForm.get('estado_s1')?.valueChanges.subscribe(valor => {
      if (valor === 'I') {
        this.validadas.s1 = false;
      }
    });

    this.fichaForm.get('estado_s2')?.valueChanges.subscribe(valor => {
      if (valor === 'I') {
        this.validadas.s2 = false;
      }
    });

    this.fichaForm.get('estado_s3')?.valueChanges.subscribe(valor => {
      if (valor === 'I') {
        this.validadas.s3 = false;
      }
    });

this.fichaForm.get('estado_s4')?.valueChanges.subscribe(valor => {
  if (valor === 'I') {
    this.validadas.s4 = false;
  }
});

this.fichaForm.get('estado_s5')?.valueChanges.subscribe(valor => {
  if (valor === 'I') {
    this.validadas.s5 = false;
  }
});

this.fichaForm.get('estado_s6')?.valueChanges.subscribe(valor => {
  if (valor === 'I') {
    this.validadas.s6 = false;
  }
});

this.fichaForm.get('estado_s7')?.valueChanges.subscribe(valor => {
  if (valor === 'I') {
    this.validadas.s7 = false;
  }
});

this.fichaForm.get('estado_s8')?.valueChanges.subscribe(valor => {
  if (valor === 'I') {
    this.validadas.s8 = false;
  }
});

this.fichaForm.get('estado_s9')?.valueChanges.subscribe(valor => {
  if (valor === 'I') {
    this.validadas.s9 = false;
  }
});

this.fichaForm.get('estado_s10')?.valueChanges.subscribe(valor => {
  if (valor === 'I') {
    this.validadas.s10 = false;
  }
});

this.fichaForm.get('estado_s11')?.valueChanges.subscribe(valor => {
  if (valor === 'I') {
    this.validadas.s11 = false;
  }
});

/////////////////////////////////////////////////////

      this.fichaService.obtenerDatosEntrevistador().subscribe({
        next: (data: any) => {
          this.fichaForm.patchValue({
            txt_desc_depe_tde: data.txt_desc_depe_tde,
            txt_comisionado: data.txt_comisionado
          });
        },
        error: (err) => {
          console.error('Error al obtener datos del entrevistador:', err);
        }
      });

    // Recupera y aplica los datos del formulario principal
    const datosGuardados = localStorage.getItem('fichaPantbc');
    if (datosGuardados) {
      const fichaParsed = JSON.parse(datosGuardados);
      this.fichaForm.patchValue(fichaParsed);
  
      // Restaura el estado de la ficha desde los datos guardados
      if (fichaParsed.estado) {
        this.mensajeEstadoFicha = fichaParsed.estado;
      }
    }
  
    // Recupera el ID de la ficha guardada
    const idGuardado = localStorage.getItem('idFichaPantbc');
                if (idGuardado) {
                  this.idFichaGuardado = +idGuardado;

                  // Limpia antes de llamar al backend
                  this.fichaForm.reset();
                  this.mostrar = { s1: false, s2: false, s3: false, s4: false, s5: false, s6: false, s7: false, s8: false, s9: false , s10: false , s11: false   };
                  this.completadas = { s1: false, s2: false, s3: false, s4: false, s5: false, s6: false, s7: false , s8: false , s9: false , s10: false , s11: false  };

                  for (let i = 1; i <= 11; i++) {
                    localStorage.removeItem(`pantbc_s${i}`);
                  }
                  localStorage.removeItem('pantbc_completadas');
                  localStorage.removeItem('fichaPantbc');

                  this.cargarFichaCompleta(this.idFichaGuardado);
                }

  
    // Restaura qué secciones se están mostrando
    const seccionesGuardadas = localStorage.getItem('pantbc_secciones');
    if (seccionesGuardadas) {
      this.mostrar = JSON.parse(seccionesGuardadas);
    }
  
    // Restaura el estado de completado de cada sección
    // const completadasGuardadas = localStorage.getItem('pantbc_completadas');
    // if (completadasGuardadas) {
    //   this.completadas = JSON.parse(completadasGuardadas);
    // }

    const completadasGuardadas = localStorage.getItem('pantbc_completadas');
    if (completadasGuardadas) {
      this.completadas = JSON.parse(completadasGuardadas);
    } else {
      this.completadas = { s1: false, s2: false, s3: false, s4: false, s5: false, s6: false, s7: false , s8: false, s9: false , s10: false , s11: false};
    }

    
    this.fichaForm.get('nivelPca')?.valueChanges.subscribe((valor) => {
      const detalleControl = this.fichaForm.get('nivelDetallePca');
    
      if (valor === 'E') {
        detalleControl?.setValidators([Validators.required, Validators.maxLength(498)]);
      } else {
        detalleControl?.clearValidators();
        detalleControl?.setValue('');
      }
    
      detalleControl?.updateValueAndValidity();
    });

    
    
    this.fichaForm.get('nivelPantbc')?.valueChanges.subscribe((valor) => {
      const detalleControl = this.fichaForm.get('nivelDetallePantbc');
    
      if (valor === 'E') {
        detalleControl?.setValidators([Validators.maxLength(498)]);
      } else {
        detalleControl?.clearValidators();
        detalleControl?.setValue('');
      }
    
      detalleControl?.updateValueAndValidity();
    });

    this.fichaForm.get('timeFuncioPca')?.valueChanges.subscribe((valor) => {
      const detalleControl = this.fichaForm.get('timeFuncioDetallePca');
    
      if (valor === 'F') {
        detalleControl?.setValidators([Validators.required, Validators.maxLength(498)]);
      } else {
        detalleControl?.clearValidators();
        detalleControl?.setValue('');
      }
    
      detalleControl?.updateValueAndValidity();
    }); 

//////////////
    this.fichaForm.get('timeFuncioPantbc')?.valueChanges.subscribe((valor) => {
      const detalleControl = this.fichaForm.get('timeFuncioDetallePantbc');
    
      if (valor === 'F') {
        detalleControl?.setValidators([Validators.required, Validators.maxLength(498)]);
      } else {
        detalleControl?.clearValidators();
        detalleControl?.setValue('');
      }
    
      detalleControl?.updateValueAndValidity();
    });

////////carga el padrón en select////////

    this.fichaService.obtenerPadron().subscribe({
      next: (data) => {
        this.padronList = data.sort((a, b) => {
          const getClave = (nombre: string) => {
            const palabras = nombre.split(' ');
            return palabras.length >= 4 ? palabras.slice(3).join(' ') : palabras.join(' ');
          };
    
          const claveA = getClave(a.nom_entidad).toLowerCase();
          const claveB = getClave(b.nom_entidad).toLowerCase();
          return claveA.localeCompare(claveB);
        });
      },
      error: (err) => console.error('Error al obtener padrón:', err)
    });
    
    
///////////////////////
    const usuario = this.obtenerUsuarioDelToken(); 
  this.fichaForm.patchValue({ usuRegistro: usuario });

////////////////////////////

    this.entidadesFiltradas = this.fichaForm.get('nomEntidad')!.valueChanges.pipe(
      startWith(''),
      map(valor => this._filtrarEntidades(valor || ''))
    );

  }

  obtenerUsuarioDelToken(): string {
    const payload = JSON.parse(atob(localStorage.getItem('token')!.split('.')[1]));
    return payload.sub; // o el claim que tenga el username
  }

    private _filtrarEntidades(valor: string): any[] {
    const valorLower = valor.toLowerCase();
    return this.padronList.filter(entidad =>
      entidad.nom_entidad.toLowerCase().includes(valorLower)
    );
  }

  // onEntidadSelected(nomEntidad: string) {
  //   console.log('Entidad seleccionada:', nomEntidad);
  //   // Puedes buscar más info si necesitas
  // }
  
 // onEntidadSelected(nombreSeleccionado: string): void {
// onEntidadSelected(event: MatAutocompleteSelectedEvent): void {
//   const nombreSeleccionado = event.option.value;

//   const seleccionado = this.padronList.find(p => p.nom_entidad === nombreSeleccionado);

//   if (seleccionado) {
//     this.fichaForm.patchValue({
//       nomEntidad: seleccionado.nom_entidad,
//       codUnico: seleccionado.ruc,
//       departamento: seleccionado.des_departament,
//       provincia: seleccionado.des_provincia,
//       distrito: seleccionado.des_distrito,
//       correoInstitucional: seleccionado.correo,
//       telInstitucional: seleccionado.telefono
//     });

//     this.fichaService.verificarEntidadExistente(seleccionado.nom_entidad).subscribe({
//       next: (existe) => {
//         const control = this.fichaForm.get('nomEntidad');
//         control?.setErrors(existe ? { entidadDuplicada: true } : null);
//       },
//       error: (err) => {
//         console.error('❌ Error al verificar entidad existente:', err);
//       }
//     });
//   }
// }
///////////////////////////////////////////////////////////////////





    get txtDescDepeTdeControl(): FormControl {
      return this.fichaForm.get('txt_desc_depe_tde') as FormControl;
    }
    
    get txtComisionadoControl(): FormControl {
      return this.fichaForm.get('txt_comisionado') as FormControl;
    
    }

  guardarFichaCompleta(): void {
    const token = localStorage.getItem('token');
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;
  
    const dto = {
      ficha: this.fichaForm.value,
      ficha1: JSON.parse(localStorage.getItem('pantbc_s1') || '{}'),
      ficha2: JSON.parse(localStorage.getItem('pantbc_s2') || '{}'),
      ficha3: JSON.parse(localStorage.getItem('pantbc_s3') || '{}'),
      ficha4: JSON.parse(localStorage.getItem('pantbc_s4') || '{}'),
      ficha5: JSON.parse(localStorage.getItem('pantbc_s5') || '{}'),
      ficha6: JSON.parse(localStorage.getItem('pantbc_s6') || '{}'),
      ficha7: JSON.parse(localStorage.getItem('pantbc_s7') || '{}'),
      ficha8: JSON.parse(localStorage.getItem('pantbc_s8') || '{}'),
      ficha9: JSON.parse(localStorage.getItem('pantbc_s9') || '{}'),
      ficha10: JSON.parse(localStorage.getItem('pantbc_s10') || '{}'),
      ficha11: JSON.parse(localStorage.getItem('pantbc_s11') || '{}')
    };
  
    dto.ficha.idFicha = this.idFichaGuardado;
    dto.ficha1.idFichas1 = this.idFichaGuardado;
    dto.ficha2.idFichas2 = this.idFichaGuardado;
    dto.ficha3.idFichas3 = this.idFichaGuardado;
    dto.ficha4.idFichas4 = this.idFichaGuardado;
    dto.ficha5.idFichas5 = this.idFichaGuardado;
    dto.ficha6.idFichas6 = this.idFichaGuardado;
    dto.ficha7.idFichas7 = this.idFichaGuardado;
    dto.ficha8.idFichas8 = this.idFichaGuardado;
    dto.ficha9.idFichas9 = this.idFichaGuardado;
    dto.ficha10.idFichas10 = this.idFichaGuardado;
    dto.ficha11.idFichas11 = this.idFichaGuardado;

    const todasCompletadas = Object.values(this.completadas).every(val => val === true);
    dto.ficha.estado = todasCompletadas ? 'C' : 'I';
  
    this.http.post('/api/ficha/guardarFichaCompleta', dto, { headers }).subscribe({
      next: () => {
        this.mensajeEstadoFicha = dto.ficha.estado;

  
        if (dto.ficha.estado === 'C') {
          Swal.fire('Éxito', 'Felicidades, ficha guardada completa.', 'success');
        } else {
          Swal.fire('Aviso', 'Aún falta completar el llenado de la ficha.', 'info');
        }
      },
      error: () => {
        Swal.fire('Error', 'No se pudo guardar la ficha completa.', 'error');
      }
    });
  }
  

  get estadoFichaMensaje(): { texto: string; clase: string } | null {
    if (this.mensajeEstadoFicha === 'I') {
      return { texto: 'Registro de ficha incompleta', clase: 'alert-warning' };
    } else if (this.mensajeEstadoFicha === 'C') {
      return { texto: 'Registro de ficha completa', clase: 'alert-success' };
    }
    return null;
  }

  estadoSecciones = {
  s1: 'I',
  s2: 'I',
  s3: 'I',
  s4: 'I',
  s5: 'I',
  s6: 'I',
  s7: 'I',
  s8: 'I',
  s9: 'I',
  s10: 'I',
  s11: 'I'
};

actualizarFichaComoCompleta(): void {
  if (this.idFichaGuardado) {
    this.http.put(`${environment.api_url}/api/ficha/marcarcompleta/${this.idFichaGuardado}`, {}).subscribe({
      next: () => {
        console.log('Ficha marcada como completa');
      },
      error: err => {
        console.error('Error al marcar como completa', err);
      }
    });
  }
}



 private evaluarEstadoFichaCompleta(): void {
    const todosCompletos = Object.values(this.completadas).every(c => c === true);
    this.mensajeEstadoFicha = todosCompletos ? 'C' : 'I';
    if (todosCompletos) {
      this.actualizarFichaComoCompleta();
    }
  }

/////////////////////////////////////////////
permitirSoloLetrasEspacios(event: KeyboardEvent): void {
  const tecla = event.key;

  // Permitir teclas de control
  const teclasPermitidas = [
    'Backspace', 'ArrowLeft', 'ArrowRight', 'Tab', 'Delete'
  ];

  const esLetra = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]$/.test(tecla);

  if (!esLetra && !teclasPermitidas.includes(tecla)) {
    event.preventDefault(); // Bloquea la tecla
  }
}

convertirAMayusculas(controlName: string): void {
  const control = this.fichaForm.get(controlName);
  if (control) {
    const valor = control.value || '';
    control.setValue(valor.toUpperCase(), { emitEvent: false });
  }
}



private obtenerHeaders(): HttpHeaders | undefined {
  const token = localStorage.getItem('token');
  return token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;
}



datosFicha1: any; // al nivel de la clase
datosFicha2: any; // al nivel de la clase
datosFicha3: any; // al nivel de la clase
datosFicha4: any; // al nivel de la clase
datosFicha5: any; // al nivel de la clase
datosFicha6: any; // al nivel de la clase
datosFicha7: any; // al nivel de la clase
datosFicha8: any; // al nivel de la clase
datosFicha9: any; // al nivel de la clase
datosFicha10: any; // al nivel de la clase
datosFicha11: any; // al nivel de la clase


  cargarFichaCompleta(id: number | null): void {
    if (!id) {
        console.warn("Intento de cargar ficha completa con un ID nulo. Operación cancelada.");
        return;
    }

    this.fichaService.obtenerFichaCompletaPorId(id).pipe(takeUntil(this.destroy$)).subscribe({
      next: (dto) => {
          // console.log('%c[DEPURANDO PADRE] DTO completo recibido del backend:', 'color: red; font-size: 16px;', dto);
        this.fichaForm.reset();

        if (dto.ficha) {
          this.fichaForm.patchValue(dto.ficha);
          this.idFichaGuardado = dto.ficha.idFicha;
          this.mensajeEstadoFicha = dto.ficha.estado ?? null;
        }

        for (let i = 1; i <= 11; i++) {
          const key = `s${i}` as SeccionKey;
          const fichaKey = `ficha${i}` as keyof typeof dto;
          const datosSeccion = dto[fichaKey];
          const datosPropName = `datosFicha${i}`;

          if (datosSeccion) {
            (this as any)[datosPropName] = { ...datosSeccion, idFicha: this.idFichaGuardado };
            const estadoKey = `estado_${key}` as keyof typeof datosSeccion;
            const validaKey = `valida_${key}` as keyof typeof datosSeccion;
            this.completadas[key] = datosSeccion[estadoKey] === 'C';
            this.validadas[key] = datosSeccion[validaKey] === '1';
          } else {
            (this as any)[datosPropName] = { idFicha: this.idFichaGuardado };
          }
        }
        
        // CORRECCIÓN: Después de cargar todos los datos, hacemos visibles las secciones.
        this.habilitarPanelesDeSeccion();
        this.evaluarEstadoFichaCompleta();
      },
      error: (err) => Swal.fire('Error', 'No se pudo cargar la ficha completa.', 'error')
    });
  }

////////////////////FUNCTIONES VALIDACIÓN ////////////////
permitirSoloNumeros(event: KeyboardEvent): void {
  const tecla = event.key;
  const teclasPermitidas = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab', 'Delete'];

  if (!/^[0-9]$/.test(tecla) && !teclasPermitidas.includes(tecla)) {
    event.preventDefault();
  }
}


static fechaFinMayorIgualInicioValidator(): ValidatorFn {
  return (formGroup: AbstractControl): ValidationErrors | null => {
    const inicio = formGroup.get('fchSupervision')?.value;
    const fin = formGroup.get('fchSupervisionFin')?.value;

    if (inicio && fin && new Date(fin) < new Date(inicio)) {
      return { fechaInvalida: true };
    }
    return null;
  };
}


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
get fichaCompletamenteValidada(): boolean {
  return Object.values(this.validadas).every(v => v);
}



actualizarFlagFichaValidada(): void {
  if (this.idFichaGuardado) {
    this.fichaService.marcarFichaComoValidada(this.idFichaGuardado).subscribe({
      next: () => {
        console.log('✅ Flag de ficha validada actualizado correctamente.');
        Swal.fire('Ficha Validada', 'La ficha ha sido validada completamente.', 'success');
      },
      error: err => {
        console.error('Error al actualizar el flag_validar', err);
      }
    });
  }
}


marcarSeccionValidada(numero: number): void {
  const key = `s${numero}` as SeccionKey;
  this.validadas[key] = true; // <-- Actualiza el estado interno

  // Comprueba si TODAS las secciones están validadas para la acción final
  if (this.fichaCompletamenteValidada) { 
    this.actualizarFlagFichaValidada();
  }
}





/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


entidadReadonly: boolean = false;
entidadValida: boolean = false;
entidadesDisponibles: any[] = []; // Array con todas las entidades disponibles




  onEntidadSelected(event: MatAutocompleteSelectedEvent): void {
    const nombreSeleccionado = event.option.value;
    console.log('Entidad seleccionada:', nombreSeleccionado);

      this.entidadValida = true;
      this.entidadReadonly = true;
  console.log('✅ Entidad válida y campo puesto en readonly');


    const seleccionado = this.padronList.find(p => p.nom_entidad === nombreSeleccionado);

    if (seleccionado) {
      this.fichaForm.patchValue({
       // nomEntidad: seleccionado.nom_autoridad,
        // nomEntidadSupervisar: seleccionado.nom_entidad,
        // ruc: seleccionado.ruc,
        // codUnico: seleccionado.cod_unico,
        // departamento: seleccionado.des_departament,
        // provincia: seleccionado.des_provincia,
        // distrito: seleccionado.des_distrito,
        // correoInstitucional: seleccionado.correo,
        // //telefono: seleccionado.telefono,
        // direccion: seleccionado.direccion

          nomEntidad: seleccionado.nom_entidad,
          codUnico: seleccionado.ruc,
          departamento: seleccionado.des_departament,
          provincia: seleccionado.des_provincia,
          distrito: seleccionado.des_distrito,
          correoInstitucional: seleccionado.correo,
          telInstitucional: seleccionado.telefono
      });

      this.fichaService.verificarEntidadExistente(seleccionado.nom_entidad).subscribe({
        next: (existe) => {
          const control = this.fichaForm.get('nomEntidad');
          control?.setErrors(existe ? { entidadDuplicada: true } : null);
        },
        error: (err) => {
          console.error('❌ Error al verificar entidad existente:', err);
        }
      });
    }
  }


// 3. Método para validar cuando el usuario pierde el foco del campo (blur)
onEntidadBlur(): void {
  // ⛔ Si el campo está en readonly, no validar ni tocar errores
  if (this.entidadReadonly) return;

  const valorIngresado = this.fichaForm.get('nomEntidad')?.value;

  if (!valorIngresado || valorIngresado.trim() === '') {
    this.entidadValida = false;
    this.entidadReadonly = false;
    return;
  }

  const entidadEncontrada = this.entidadesDisponibles.find(
    entidad => entidad.nom_entidad === valorIngresado
  );

  if (entidadEncontrada) {
    this.entidadValida = true;
    this.entidadReadonly = true;
    console.log('✅ Entidad válida por escritura exacta');
  } else {
    this.entidadValida = false;
    this.entidadReadonly = false;
    this.fichaForm.get('nomEntidad')?.setErrors({ entidadNoValida: true });
    console.log('❌ Texto ingresado no es una entidad válida');
  }
}

// 4. Método para validar mientras escribe (input)
onEntidadInput(): void {
  const valorActual = this.fichaForm.get('nomEntidad')?.value;
  
  // Si está escribiendo después de haber seleccionado algo, resetear validación
  if (this.entidadValida && !this.entidadReadonly) {
    this.entidadValida = false;
    
    // Limpiar el error personalizado si existe
    const errores = this.fichaForm.get('nomEntidad')?.errors;
    if (errores && errores['entidadNoValida']) {
      delete errores['entidadNoValida'];
      if (Object.keys(errores).length === 0) {
        this.fichaForm.get('nomEntidad')?.setErrors(null);
      } else {
        this.fichaForm.get('nomEntidad')?.setErrors(errores);
      }
    }
  }
}



// 6. Método para limpiar completamente
limpiarEntidad(): void {
  this.fichaForm.get('nomEntidad')?.setValue('');
  this.entidadReadonly = false;
  this.entidadValida = false;
  this.fichaForm.get('nomEntidad')?.setErrors(null);
  
  console.log('🗑️ Campo limpiado');
}

// 7. Método para inicializar las entidades disponibles
// LLAMA ESTE MÉTODO cuando cargues las entidades desde el backend
cargarEntidadesDisponibles(entidades: any[]): void {
  this.entidadesDisponibles = entidades;
}

// 8. Getters para el template
get mostrarBotonHabilitar(): boolean {
  return this.entidadReadonly && !!this.fichaForm.get('nomEntidad')?.value;
}

get tieneErrorEntidadNoValida(): boolean {
  return this.fichaForm.get('nomEntidad')?.hasError('entidadNoValida') || false;
}

get campoEstaVacio(): boolean {
  const valor = this.fichaForm.get('nomEntidad')?.value;
  return !valor || valor.trim() === '';
}


}
  

