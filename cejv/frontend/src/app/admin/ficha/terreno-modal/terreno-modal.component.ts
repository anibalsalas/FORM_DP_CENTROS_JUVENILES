import { CommonModule } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule, MatDialogActions } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { FichaService } from '../../../services/ficha.service';
import Swal from 'sweetalert2';
import { startWith, Subject, takeUntil } from 'rxjs';



@Component({
   selector: 'app-terreno-modal',
  standalone: true,
  imports: [
     CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,         
    MatDialogActions,        
    MatButtonModule,
    MatRadioModule,
    MatSelectModule,
    MatOptionModule
  ],
  templateUrl: './terreno-modal.component.html',
  styleUrls: ['./terreno-modal.component.scss']
})

export class TerrenoModalComponent implements OnInit, OnDestroy {
  
  private destroy$ = new Subject<void>();
  
  terrenoForm: FormGroup;

  // opcionesCodigo: string[] = Array.from({ length: 50 }, (_, i) => `T${i + 1}`);

  constructor(
    private fb: FormBuilder, private fichaService: FichaService,
    public dialogRef: MatDialogRef<TerrenoModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.terrenoForm = this.fb.group({
        codigo: ['', Validators.required],
        condicion: ['', Validators.required],
        condicionOtro: [''],
        saneamientoLegal: [''],
        propietario: [''],
        propietarioOtro: [''],
        inscritoSunarp: [''],
        tipoDocumento: [''],
        tipoDocumentoOtro: [''], //nuevo1
        cuentaPlano: [''],
        usoExclusivo: [''],
        // areaTotal: [null],
        // areaTechada: [null],
        // areaDisponible: [null]

        areaTotal: ['', [
          Validators.required,
          Validators.pattern(/^\d{1,7}(\.\d{1,2})?$/), // Hasta 7 dígitos y 2 decimales
          Validators.min(1),
          Validators.max(9999999)
        ]],
        areaTechada: ['', [
          Validators.required,
          Validators.pattern(/^\d{1,7}(\.\d{1,2})?$/),
          Validators.min(0),
          Validators.max(9999999)
        ]],
        areaDisponible: ['', [
          Validators.required,
          Validators.pattern(/^\d{1,7}(\.\d{1,2})?$/),
          Validators.min(0),
          Validators.max(9999999)
        ]]

    }, { validators: this.validarAreasRelacionadas });
    if (this.data) {
      this.terrenoForm.patchValue(this.data);
    }
  }
 

 
 campoInvalido(campo: string): boolean {
    const control = this.terrenoForm.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

validarAreasRelacionadas(group: FormGroup) {
  const total = parseFloat(group.get('areaTotal')?.value);
  const techada = parseFloat(group.get('areaTechada')?.value);
  const disponible = parseFloat(group.get('areaDisponible')?.value);

  if (!isNaN(total) && !isNaN(techada) && techada > total) {
    return { areaTechadaMayor: true };
  }
  if (!isNaN(total) && !isNaN(disponible) && disponible > total) {
    return { areaDisponibleMayor: true };
  }
  if (!isNaN(total) && !isNaN(techada) && !isNaN(disponible) && (techada + disponible > total)) {
    return { sumaTechadaDisponibleMayor: true };
  }
  return null;
}

  validarLongitudMaxima(controlName: string, maxLength: number): void {
  const control = this.terrenoForm.get(controlName);
  if (control) {
    const valor = control.value;
    if (valor && valor.length > maxLength) {
      control.setValue(valor.slice(0, maxLength));
    }
  }
}

guardar() {
  if (this.terrenoForm.invalid) {
    this.terrenoForm.markAllAsTouched();
    return;
  }

  const formData = this.terrenoForm.value;
  const idFicha = this.data?.idFicha;
  const idTerrenoSiendoEditado = this.data?.idTerreno; // Asumimos que el ID viene en los datos del modal

  // --- LÓGICA CORREGIDA ---

  // 1. Si estamos en modo de edición (existe un ID de terreno),
  // simplemente cerramos el modal y devolvemos los datos para que el padre los actualice.
  if (idTerrenoSiendoEditado) {
    // Devolvemos los datos del formulario junto con el ID original para la actualización.
    this.dialogRef.close({ ...formData, idTerreno: idTerrenoSiendoEditado });
    return; // Finaliza la ejecución aquí para no hacer la verificación de duplicado.
  }

  // 2. Si estamos en modo de creación (NO existe un ID de terreno),
  // procedemos con la verificación de duplicados como antes.
  this.fichaService.verificarCodigoTerreno(idFicha, formData.codigo).subscribe({
    next: (existe) => {
      if (existe) {
        Swal.fire({
          icon: 'warning',
          title: 'Código duplicado',
          text: `Ya existe un terreno con el código '${formData.codigo}' para esta ficha.`,
          confirmButtonText: 'Aceptar'
        });
      } else {
        // Si el código no existe, cerramos el modal para que el padre cree el nuevo registro.
        this.dialogRef.close(formData);
      }
    },
    error: (err) => {
      console.error('Error al verificar el código del terreno', err);
      Swal.fire({
        icon: 'error',
        title: 'Error de Verificación',
        text: 'No se pudo verificar el código. Intente nuevamente.'
      });
    }
  });
}

  cerrar() {
    this.dialogRef.close();
  }

onTipoDocumentoChange(value: string): void {
  const tipoDocumentoOtroControl = this.terrenoForm.get('tipoDocumentoOtro');
  if (value === '8') {
    // Si selecciona "8. Otro, especificar", hacer requerido
    tipoDocumentoOtroControl?.setValidators([Validators.required, Validators.maxLength(1000)]);
    console.log('✅ tipoDocumentoOtro ahora es REQUERIDO');
  } else {
    // Si selecciona otra opción, quitar validación requerida
    tipoDocumentoOtroControl?.setValidators([Validators.maxLength(1000)]);
    tipoDocumentoOtroControl?.setValue(''); // Limpiar el valor
    console.log('❌ tipoDocumentoOtro ya NO es requerido');
  }
  // Importante: actualizar el estado de validación
  tipoDocumentoOtroControl?.updateValueAndValidity();
}

onTipoPropietarioChange(value: string): void {
  const tipoPropietarioOtroControl = this.terrenoForm.get('propietarioOtro');
  if (value === '8') {
    tipoPropietarioOtroControl?.setValidators([Validators.required, Validators.maxLength(1000)]);
    console.log('✅ tipoDocumentoOtro ahora es REQUERIDO');
  } else {
    tipoPropietarioOtroControl?.setValidators([Validators.maxLength(1000)]);
    tipoPropietarioOtroControl?.setValue(''); 
    console.log('❌ tipoDocumentoOtro ya NO es requerido');
  }
  tipoPropietarioOtroControl?.updateValueAndValidity();
}

  limitarDigitos(event: any, maxDigits: number): void {
  const input = event.target;
  const valor = input.value.replace(/\D/g, ''); 
  if (valor.length > maxDigits) {
    input.value = valor.slice(0, maxDigits); // Truncar al máximo
  }
}

   limitarDigitosTextarea(event: any, maxLength: number = 1000): void {
    const input = event.target;
    const valor = input.value; // Obtener el valor actual del input
    // Limitar la longitud del valor al máximo permitido
    if (valor.length > maxLength) {
      input.value = valor.slice(0, maxLength); // Truncar al máximo
    }
  }

mostrarInputOtro = false;
valorOtro: string = '';

onCondicionChange(valor: any): void {
   const ctrl = this.terrenoForm.get('condicionOtro');
  if (!ctrl) return;

  if (valor === 5) {
    this.mostrarInputOtro = true;
    this.terrenoForm.get('condicion')?.setValue(''); 
  } else {
    this.mostrarInputOtro = false;
    this.valorOtro = '';
    ctrl.reset('', { emitEvent: false });     // ← limpia valor
    ctrl.clearValidators();                   // ← quita required y demás
    ctrl.disable({ emitEvent: false });       // opcional pero recomendado
  }
    ctrl.updateValueAndValidity({ emitEvent: false });
}




opcionesCodigo: string[] = [];

ngOnInit(): void {
  this.opcionesCodigo = Array.from({ length: 50 }, (_, i) => `T${i + 1}`);

  this.setupSaneamientoLogic();

   // Suscribirse a cambios en tipoDocumento para validación automática
  this.terrenoForm.get('tipoDocumento')?.valueChanges.subscribe(value => {
    this.onTipoDocumentoChange(value);
  });
 
}

ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }


private setupSaneamientoLogic(): void {
  const saneamientoControl = this.terrenoForm.get('saneamientoLegal');
  const propietarioControl = this.terrenoForm.get('propietario');
  const tipoDocumentoControl = this.terrenoForm.get('tipoDocumento');

  if (!saneamientoControl || !propietarioControl || !tipoDocumentoControl) return;

  // Escucha los cambios en el radio button
  saneamientoControl.valueChanges.pipe(
    startWith(saneamientoControl.value), // Aplica la lógica al cargar el componente
    takeUntil(this.destroy$)          // Evita fugas de memoria
  ).subscribe(selectedValue => {
    
    if (selectedValue === 'S') {
      // --- Caso "Sí" está marcado ---
      // Limpia la sección "No" (3.3)
      tipoDocumentoControl.reset();
      tipoDocumentoControl.clearValidators();
      
      // Asegura que la sección "Sí" (3.2) sea requerida
      propietarioControl.setValidators([Validators.required]);
      
    } else if (selectedValue === 'N') {
      // --- Caso "No" está marcado ---
      // Limpia la sección "Sí" (3.2)
      propietarioControl.reset();
      propietarioControl.clearValidators();

      // Asegura que la sección "No" (3.3) sea requerida
      tipoDocumentoControl.setValidators([Validators.required]);
      
    } else {
        // Opcional: si no hay nada marcado, limpiar ambos
        propietarioControl.reset();
        propietarioControl.clearValidators();
        tipoDocumentoControl.reset();
        tipoDocumentoControl.clearValidators();
    }
    
    // Actualiza el estado de validación de ambos controles
    propietarioControl.updateValueAndValidity();
    tipoDocumentoControl.updateValueAndValidity();
  });
}
limitarDigitosGenerico(event: any, controlName: string, maxDigits: number = 7, maxDecimals: number = 2): void {
  const input = event.target as HTMLInputElement;
  const oldValue = input.value;
  let newValue = oldValue;

  // Guarda la posición original del cursor
  const oldSelectionStart = input.selectionStart ?? 0;

  // Permite solo números y un punto decimal
  // Rechaza caracteres extra pero mantiene el punto en su lugar
  let match = newValue.match(/^(\d{0,7})(\.{0,1})(\d{0,2})$/);

  if (!match) {
    // Proceso para limpiar lo que no sea número o el primer punto
    // 1. Quita todos los caracteres inválidos, deja solo el primer punto
    let clean = newValue
      .replace(/[^0-9.]/g, '')         // Solo números y punto
      .replace(/(\..*)\./g, '$1');     // Solo un punto decimal

    // 2. Limita enteros
    let parts = clean.split('.');
    parts[0] = parts[0].slice(0, maxDigits);

    // 3. Limita decimales
    if (parts.length > 1) {
      parts[1] = parts[1].slice(0, maxDecimals);
      newValue = parts[0] + '.' + parts[1];
    } else {
      newValue = parts[0];
    }
  }

  // Si hubo cambios, actualiza el valor del input y del form
  if (newValue !== oldValue) {
    input.value = newValue;
    this.terrenoForm.get(controlName)?.setValue(newValue);

    // Ajusta posición del cursor solo si lo cambiamos
    // Calcula el corrimiento causado por quitar caracteres inválidos antes del cursor
    let diff = 0;
    for (let i = 0, j = 0; i < oldSelectionStart; i++, j++) {
      if (oldValue[i] !== newValue[j]) {
        // Ajusta posición cuando hay diferencia de longitud (caracter eliminado)
        while (oldValue[i] !== newValue[j] && j < newValue.length) {
          j++;
          diff++;
        }
      }
    }
    let newPos = oldSelectionStart - diff;
    setTimeout(() => input.setSelectionRange(newPos, newPos), 0);
  } else {
    this.terrenoForm.get(controlName)?.setValue(newValue);
  }
}


}

//////////////////

