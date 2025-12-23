// import { CommonModule } from '@angular/common';
// import { Component, EventEmitter, Inject, OnDestroy, OnInit, Output } from '@angular/core';
// import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
// import { MatButtonModule } from '@angular/material/button';
// import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA, MatDialogConfig } from '@angular/material/dialog';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatRadioModule } from '@angular/material/radio';
// import { FichaService } from '../../../services/ficha.service';
// import { MatSelectChange, MatSelectModule } from '@angular/material/select';
// import Swal from 'sweetalert2';
// import { Servicios1Dto } from '../../../models/servicio1.dto';
// import { Subject, takeUntil } from 'rxjs';
// import { JuvenilesPersonalS3Dto } from '../../../models/JuvenilesPersonalS3Dto';
// import { MatIconModule } from '@angular/material/icon';

// @Component({
//   selector: 'app-personal',
//    standalone: true,
//   imports: [
//     CommonModule,
//     ReactiveFormsModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatDialogModule,
//     MatButtonModule,
//     MatRadioModule,
//     MatSelectModule,
//     MatButtonModule, 
//     MatIconModule  
//   ],
//   templateUrl: './personal.component.html',
//   styleUrls: ['./personal.component.scss'] // <- corregido
// })
//  export class PersonalComponent implements OnInit {

//   @Output() personalGuardado = new EventEmitter<void>();
//   personalForm: FormGroup;
//   private destroy$ = new Subject<void>();

//   // Datos para los dropdowns/selects
  
//   regimenes: any[] = [
//     { codigo: '1', desc: '728' },
//     { codigo: '2', desc: '1057 (CAS)' },
//     { codigo: '3', desc: 'DL 276' },
//     { codigo: '4', desc: 'Locación Servicios' },
//     { codigo: '5', desc: 'No sabe/No precisa' }
//   ];

//   private readonly numericPattern = '^[0-9]*$';


//   constructor(
//     private fb: FormBuilder,
//     private fichaService: FichaService,
//     public dialogRef: MatDialogRef<PersonalComponent>,
//     @Inject(MAT_DIALOG_DATA) public data: any
//   ) {
//     // --- FORMULARIO ADAPTADO PARA LA SECCIÓN DE PERSONAL ---
//     this.personalForm = this.fb.group({
//       // Campos de control que no se muestran pero son necesarios
//       id3: [null],
//       idFicha: [null, Validators.required],
      
//       // Campos del formulario según la nueva entidad
//       cargo: ['', Validators.required],
//       total: [null, [Validators.required, Validators.min(0)]],
//       sexo: ['', Validators.required], // Se espera 'H', 'M' o 'A' (Ambos)
//       regimen: ['', Validators.required], // Se espera un código del régimen
//       personalRequerido: [null, [Validators.required, Validators.min(0)]],
//       gestionesRealizadas: ['', [Validators.required, Validators.maxLength(2000)]],


// // --- CAMPOS NUMÉRICOS DETALLADOS ---
//       // Cantidad por Sexo
//       cantidadMujeres: [null, [
//         Validators.maxLength(4), 
//         Validators.pattern(this.numericPattern)
//       ]],
//       cantidadHombres: [null, [
//         Validators.maxLength(4), 
//         Validators.pattern(this.numericPattern)
//       ]],
      
//       // Cantidad por Régimen Laboral
//       regimen728: [null, [
//         Validators.maxLength(4), 
//         Validators.pattern(this.numericPattern)
//       ]],
//       regimen1057: [null, [
//         Validators.maxLength(4), 
//         Validators.pattern(this.numericPattern)
//       ]],
//       regimen276: [null, [
//         Validators.maxLength(4), 
//         Validators.pattern(this.numericPattern)
//       ]],
//       regimenLocacion: [null, [
//         Validators.maxLength(4), 
//         Validators.pattern(this.numericPattern)
//       ]],
//     });
   
//   }

//   guardar(): void {
//     if (this.personalForm.invalid) {
//       this.personalForm.markAllAsTouched();
//       Swal.fire('Formulario Incompleto', 'Por favor, complete todos los campos requeridos.', 'warning');
//       return;
//     }

//     // getRawValue() incluye todos los campos, incluso si alguno estuviera deshabilitado.
//     const payload: JuvenilesPersonalS3Dto = this.personalForm.getRawValue();

//     console.log('🔵 PAYLOAD DE PERSONAL A ENVIAR:', payload);

//     // Llamamos al servicio y al endpoint correctos que creamos en el backend.
//     this.fichaService.guardarPersonalS3(payload).subscribe({
//       next: (respuesta) => {
//         Swal.fire('Éxito', respuesta.mensaje, 'success');
//         this.personalGuardado.emit(); // Emitimos el evento genérico
//         this.dialogRef.close(true);   // Cerramos el diálogo con señal de éxito
//       },
//       error: (err) => {
//         console.error('Error al guardar personal:', err);
//         Swal.fire('Error Inesperado', 'No se pudo guardar el registro de personal.', 'error');
//       }
//     });
//   }

//   cerrar(): void {
//     this.dialogRef.close();
//   }

//   limitarDigitos(event: Event, maxDigits: number): void {
//     const input = event.target as HTMLInputElement;
//     const valor = input.value.replace(/\D/g, '');
//     if (valor.length > maxDigits) {
//       input.value = valor.slice(0, maxDigits);
//     } else {
//       input.value = valor;
//     }
//   }

//    validarLongitudMaxima(controlName: string, maxLength: number): void {
//   const control = this.personalForm.get(controlName);
//   if (control) {
//     const valor = control.value;
//     if (valor && valor.length > maxLength) {
//       control.setValue(valor.slice(0, maxLength));
//     }
//   }
// }

// listaCargos = [
//     { value: 'DIRECTOR/A DE CJDR', viewValue: 'Director/a de CJDR' },
//     { value: 'COORDINADOR', viewValue: 'Coordinador' },
//     { value: 'ADMINISTRADOR/A I', viewValue: 'Administrador/a I' },
//     { value: 'ADMINISTRADOR/A II', viewValue: 'Administrador/a II' },
//     { value: 'SECRETARIO/A', viewValue: 'Secretario/a' },
//     { value: 'ASISTENTE ADMINISTRATIVO/A', viewValue: 'Asistente Administrativo/a' },
//     { value: 'TÉCNICO ADMINISTRATIVO/A', viewValue: 'Técnico Administrativo/a' },
//     { value: 'AUXILIAR ADMINISTRATIVO/A', viewValue: 'Auxiliar Administrativo/a' },
//     { value: 'AGENTE DE SEGURIDAD', viewValue: 'Agente de Seguridad' },
//     { value: 'JEFE/A DE PATIO', viewValue: 'Jefe/a de Patio' },
//     { value: 'JEFE/A DE SEGURIDAD', viewValue: 'Jefe/a de Seguridad' },
//     { value: 'CHOFER', viewValue: 'Chofer' },
//     { value: 'ANALISTA', viewValue: 'Analista' },
//     { value: 'EDUCADOR/A SOCIAL', viewValue: 'Educador/a Social' },
//     { value: 'DOCENTE', viewValue: 'Docente' },
//     { value: 'PSICÓLOGO/A', viewValue: 'Psicólogo/a' },
//     { value: 'PSIQUIATRA', viewValue: 'Psiquiatra' },
//     { value: 'TRABAJADOR/A SOCIAL', viewValue: 'Trabajador/a Social' },
//     { value: 'ABOGADO/A', viewValue: 'Abogado/a' },
//     { value: 'NUTRICIONISTA', viewValue: 'Nutricionista' },
//     { value: 'MÉDICO CIRUJANO', viewValue: 'Médico Cirujano' },
//     { value: 'ENFERMERO/A', viewValue: 'Enfermero/a' },
//     { value: 'ODONTÓLOGO/A', viewValue: 'Odontólogo/a' },
//     { value: 'NEUMÓLOGO', viewValue: 'Neumólogo' },
//     { value: 'GINECÓLOGO/A', viewValue: 'Ginecólogo/a' },
//     { value: 'PEDIATRA', viewValue: 'Pediatra' },
//     { value: 'BIÓLOGO', viewValue: 'Biólogo' },
//     { value: 'QUÍMICO FARMACÉUTICO', viewValue: 'Químico Farmacéutico' },
//     { value: 'COCINERO', viewValue: 'Cocinero' },
//     { value: 'AYUDANTES DE COCINA', viewValue: 'Ayudantes de Cocina' },
//     { value: 'OTROS', viewValue: 'Otros' }
//   ];



 
//     ngOnDestroy(): void {
//         this.destroy$.next();
//         this.destroy$.complete();
//     }



// ngOnInit(): void {
//     // Si estamos en modo edición, cargamos los datos en el formulario.
//     if (this.data) {
//       // Asignamos idFicha desde los datos iniciales
//       this.personalForm.get('idFicha')?.setValue(this.data.idFicha);
      
//       // Si es una edición de un registro existente, poblamos el resto del formulario
//       if (this.data.id3) {
//         this.personalForm.patchValue(this.data);
//       }
//     }

//      this.setupInputLimiter('total', 3);
//      this.setupInputLimiter('personalRequerido', 3);
//   }


  
// private setupInputLimiter(controlName: string, maxDigits: number): void {
//     const control = this.personalForm.get(controlName);
//     if (!control) return;

//     control.valueChanges.pipe(
//       takeUntil(this.destroy$)
//     ).subscribe(value => {
//       if (value === null || value === undefined) return;

//       let stringValue = String(value);

//       // Elimina cualquier caracter que no sea un dígito
//       stringValue = stringValue.replace(/\D/g, '');

//       if (stringValue.length > maxDigits) {
//         const truncatedValue = stringValue.slice(0, maxDigits);
//         // Se usa patchValue para actualizar el control sin disparar un nuevo valueChanges
//         control.patchValue(parseInt(truncatedValue, 10), { emitEvent: false });
//       }
//     });
//   }

// }


import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Inject, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, startWith, Subject, takeUntil } from 'rxjs';

// Angular Material Modules
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

// Services & DTOs
import { FichaService } from '../../../services/ficha.service';
import { JuvenilesPersonalS3Dto } from '../../../models/JuvenilesPersonalS3Dto';

// Third-party
import Swal from 'sweetalert2';

@Component({
  selector: 'app-personal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    MatButtonModule,
    MatRadioModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './personal.component.html',
  styleUrls: ['./personal.component.scss']
})
export class PersonalComponent implements OnInit, OnDestroy {
  // --- PROPERTIES ---
  @Output() personalGuardado = new EventEmitter<void>();
  personalForm!: FormGroup;
  private readonly destroy$ = new Subject<void>();
  private readonly numericPattern = '^[0-9]*$';

  // Data for UI selectors
  public readonly listaCargos = [
      { value: 'DIRECTOR/A DE CJDR', viewValue: 'Director/a de CJDR' },
    { value: 'COORDINADOR', viewValue: 'Coordinador' },
    { value: 'ADMINISTRADOR/A I', viewValue: 'Administrador/a I' },
    { value: 'ADMINISTRADOR/A II', viewValue: 'Administrador/a II' },
    { value: 'SECRETARIO/A', viewValue: 'Secretario/a' },
    { value: 'ASISTENTE ADMINISTRATIVO/A', viewValue: 'Asistente Administrativo/a' },
    { value: 'TÉCNICO ADMINISTRATIVO/A', viewValue: 'Técnico Administrativo/a' },
    { value: 'AUXILIAR ADMINISTRATIVO/A', viewValue: 'Auxiliar Administrativo/a' },
    { value: 'AGENTE DE SEGURIDAD', viewValue: 'Agente de Seguridad' },
    { value: 'JEFE/A DE PATIO', viewValue: 'Jefe/a de Patio' },
    { value: 'JEFE/A DE SEGURIDAD', viewValue: 'Jefe/a de Seguridad' },
    { value: 'CHOFER', viewValue: 'Chofer' },
    { value: 'ANALISTA', viewValue: 'Analista' },
    { value: 'EDUCADOR/A SOCIAL', viewValue: 'Educador/a Social' },
    { value: 'DOCENTE', viewValue: 'Docente' },
    { value: 'PSICÓLOGO/A', viewValue: 'Psicólogo/a' },
    { value: 'PSIQUIATRA', viewValue: 'Psiquiatra' },
    { value: 'TRABAJADOR/A SOCIAL', viewValue: 'Trabajador/a Social' },
    { value: 'ABOGADO/A', viewValue: 'Abogado/a' },
    { value: 'NUTRICIONISTA', viewValue: 'Nutricionista' },
    { value: 'MÉDICO CIRUJANO', viewValue: 'Médico Cirujano' },
    { value: 'ENFERMERO/A', viewValue: 'Enfermero/a' },
    { value: 'ODONTÓLOGO/A', viewValue: 'Odontólogo/a' },
    { value: 'NEUMÓLOGO', viewValue: 'Neumólogo' },
    { value: 'GINECÓLOGO/A', viewValue: 'Ginecólogo/a' },
    { value: 'PEDIATRA', viewValue: 'Pediatra' },
    { value: 'BIÓLOGO', viewValue: 'Biólogo' },
    { value: 'QUÍMICO FARMACÉUTICO', viewValue: 'Químico Farmacéutico' },
    { value: 'COCINERO', viewValue: 'Cocinero' },
    { value: 'AYUDANTES DE COCINA', viewValue: 'Ayudantes de Cocina' },
    { value: 'OTROS', viewValue: 'Otros' }
  ];




  public readonly regimenes = [
    { codigo: '1', desc: '728' },
    { codigo: '2', desc: '1057 (CAS)' },
    { codigo: '3', desc: 'DL 276' },
    { codigo: '4', desc: 'Locación Servicios' },
    { codigo: '5', desc: 'No sabe/No precisa' }
  ];

  // --- CONSTRUCTOR ---
  constructor(
    private fb: FormBuilder,
    private fichaService: FichaService,
    public dialogRef: MatDialogRef<PersonalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  // --- LIFECYCLE HOOKS ---
  ngOnInit(): void {

    this.personalForm = this.fb.group({
      cantidadMujeres: [0, [Validators.min(0)]],
      cantidadHombres: [0, [Validators.min(0)]],
      total: [{ value: 0, disabled: false }, [Validators.min(0)]], // mantener habilitado si quieres enviar al backend
    });

    this.wireUpAutoTotal();

    this.inicializarFormulario();
    this.cargarDatosParaEdicion();
    this.configurarLimitadoresDeEntrada();
    this.configurarSumaAutomaticaTotal();
  }





  private wireUpAutoTotal(): void {
    const mujeresCtrl = this.personalForm.get('cantidadMujeres')!;
    const hombresCtrl = this.personalForm.get('cantidadHombres')!;
    const totalCtrl   = this.personalForm.get('total')!;

    // Suscripción única que recalcula siempre que cambie cualquiera
    combineLatest([
      mujeresCtrl.valueChanges.pipe(startWith(mujeresCtrl.value)),
      hombresCtrl.valueChanges.pipe(startWith(hombresCtrl.value))
    ])
    .pipe(takeUntil(this.destroy$))
    .subscribe(([m, h]) => {
      const mujeres = this.sanitizarNumero(m);
      const hombres = this.sanitizarNumero(h);
      const total = mujeres + hombres;

      // Opcional: clamp a 4 dígitos (0–9999) si lo necesitas
      // const totalClamped = Math.min(total, 9999);

      // Escribimos sin disparar loops
      if (totalCtrl.value !== total) {
        totalCtrl.setValue(total, { emitEvent: false });
      }
    });
  }

  private sanitizarNumero(v: any): number {
    let n = Number(v);
    if (!Number.isFinite(n) || n < 0) n = 0;
    // Opcional: forzar entero y tope 9999 si tu UI lo requiere
    n = Math.trunc(n);
    if (n > 9999) n = 9999;
    return n;
  }

  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // --- PUBLIC METHODS (for Template) ---
  public guardar(): void {
    if (this.personalForm.invalid) {
      this.personalForm.markAllAsTouched();
      Swal.fire('Formulario Incompleto', 'Por favor, complete todos los campos requeridos.', 'warning');
      return;
    }

    const payload: JuvenilesPersonalS3Dto = this.personalForm.getRawValue();
    console.log('🔵 PAYLOAD DE PERSONAL A ENVIAR:', payload);

    this.fichaService.guardarPersonalS3(payload).subscribe({
      next: (respuesta) => {
        Swal.fire('Éxito', respuesta.mensaje, 'success');
        this.personalGuardado.emit();
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Error al guardar personal:', err);
        Swal.fire('Error Inesperado', 'No se pudo guardar el registro de personal.', 'error');
      }
    });
  }

  public cerrar(): void {
    this.dialogRef.close();
  }

  // --- PRIVATE METHODS ---
  private inicializarFormulario(): void {
    this.personalForm = this.fb.group({
      // Control fields
      id3: [null],
      idFicha: [null, Validators.required],
      
      // General fields based on the entity
      cargo: ['', Validators.required],
      total: [null, [Validators.required, Validators.min(0)]],
      personalRequerido: [null, [Validators.required, Validators.min(0)]],
      gestionesRealizadas: ['', [Validators.required, Validators.maxLength(2000)]],

      // Detailed numeric fields for quantities
      cantidadMujeres: [null, [Validators.maxLength(4), Validators.pattern(this.numericPattern)]],
      cantidadHombres: [null, [Validators.maxLength(4), Validators.pattern(this.numericPattern)]],
      regimen728: [null, [Validators.maxLength(4), Validators.pattern(this.numericPattern)]],
      regimen1057: [null, [Validators.maxLength(4), Validators.pattern(this.numericPattern)]],
      regimen276: [null, [Validators.maxLength(4), Validators.pattern(this.numericPattern)]],
      regimenLocacion: [null, [Validators.maxLength(4), Validators.pattern(this.numericPattern)]],
    });
  }

  private cargarDatosParaEdicion(): void {
    if (this.data) {
      this.personalForm.get('idFicha')?.setValue(this.data.idFicha);
      if (this.data.id3) {
        this.personalForm.patchValue(this.data);
      }
    }
  }

  private configurarLimitadoresDeEntrada(): void {
    this.setupInputLimiter('total', 3);
    this.setupInputLimiter('personalRequerido', 3);
  }
  
  private setupInputLimiter(controlName: string, maxDigits: number): void {
    const control = this.personalForm.get(controlName);
    if (!control) return;

    control.valueChanges.pipe(
      takeUntil(this.destroy$)
    ).subscribe(value => {
      if (value === null || value === undefined) return;

      let stringValue = String(value).replace(/\D/g, '');

      if (stringValue.length > maxDigits) {
        const truncatedValue = stringValue.slice(0, maxDigits);
        control.patchValue(parseInt(truncatedValue, 10), { emitEvent: false });
      }
    });
  }

  private configurarSumaAutomaticaTotal(): void {
    const mujeresCtrl = this.personalForm.get('cantidadMujeres');
    const hombresCtrl = this.personalForm.get('cantidadHombres');
    const totalCtrl = this.personalForm.get('total');

    if (!mujeresCtrl || !hombresCtrl || !totalCtrl) {
      return;
    }

    // combineLatest se suscribe a ambos campos y emite cuando cualquiera de ellos cambia
    combineLatest([
      mujeresCtrl.valueChanges,
      hombresCtrl.valueChanges
    ]).pipe(
      takeUntil(this.destroy$)
    ).subscribe(([mujeres, hombres]) => {
      const numMujeres = Number(mujeres) || 0;
      const numHombres = Number(hombres) || 0;
      
      // Actualiza el valor del campo 'total'
      totalCtrl.setValue(numMujeres + numHombres);
    });
  }


  limitarDigitosGenerico(event: any, controlName: string, maxDigits: number = 4): void {
  const valor = event.target.value;

  // Limpiamos cualquier caracter no numérico
  const soloNumeros = valor.replace(/\D/g, '');

  if (soloNumeros.length > maxDigits) {
    const nuevoValor = soloNumeros.slice(0, maxDigits);
    event.target.value = nuevoValor;
    this.personalForm.get(controlName)?.setValue(+nuevoValor);
  } else {
    this.personalForm.get(controlName)?.setValue(+soloNumeros);
  }
}
  
}