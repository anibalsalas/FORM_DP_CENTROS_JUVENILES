import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Inject, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA, MatDialogConfig } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { FichaService } from '../../../services/ficha.service';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import Swal from 'sweetalert2';
import { startWith, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-terreno-edifica1',
   standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    MatButtonModule,
    MatRadioModule,
    MatSelectModule 
  ],
  templateUrl: './terreno-edifica1.component.html',
  styleUrls: ['./terreno-edifica1.component.scss'] // <- corregido
})
export class TerrenoEdifica1Component implements OnInit, OnDestroy {
  edifica1Form: FormGroup;
  terrenos: any[] = [];  
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder, private fichaService: FichaService,
    public dialogRef: MatDialogRef<TerrenoEdifica1Component>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.edifica1Form = this.fb.group({
       idTerreno: [null, Validators.required], 
      terrenoCodigo: [''],
      edifica: ['', [Validators.required, Validators.maxLength(100)]],
      estado: ['', [Validators.required, Validators.maxLength(100)]],
     anio: [null, [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear()), Validators.pattern(/^\d+$/)]],
      areaTechada: [null, [Validators.required, Validators.min(0)]],
      npisos: [null, [Validators.required, Validators.min(1)]],
      p7: ['', Validators.required],
      p8: ['', Validators.required],
      p9: [{ value: '', disabled: true }, Validators.required] // se habilita dinámicamente si p8 === 'S'
    });

    if (data) {
      this.edifica1Form.patchValue(data);
      if (data.p8 === 'S') {
        this.edifica1Form.get('p9')?.enable();
      }
    }

    this.edifica1Form.get('p8')?.valueChanges.subscribe(value => {
      const p9 = this.edifica1Form.get('p9');
      if (value === 'S') {
        p9?.enable();
        p9?.setValidators(Validators.required);
      } else {
        p9?.reset();
        p9?.clearValidators();
        p9?.disable();
      }
      p9?.updateValueAndValidity();
    });
  }


cargarTerrenosEcod(): void {
const idFicha = this.data?.idFicha; 
  if (idFicha) {
    this.fichaService.cargarTerrenosECod(idFicha).subscribe({
      next: (data) => {
        this.terrenos = data;
        console.log('📦 Terrenos cargados:', data);
      },
      error: (err) => console.error(' Error al cargar terrenos', err)
    });
  }
}

  campoInvalido(campo: string): boolean {
    const control = this.edifica1Form.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }


actualizarTerrenoCodigo(event: MatSelectChange): void {
  const id = event.value;
  const terreno = this.terrenos.find(t => t.idTerreno === id);
  this.edifica1Form.get('terrenoCodigo')?.setValue(terreno?.codigo ?? '');
}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }


 @Output() edificacionGuardada = new EventEmitter<void>();


guardar(): void {
  const terreno = this.edifica1Form.value.idTerreno;
  const terrenoCodigo = this.edifica1Form.value.terrenoCodigo;
  const edificaValor = this.edifica1Form.value.edifica;
  const idFicha = this.data?.idFicha;

  if (!idFicha || !terreno || !terrenoCodigo || !edificaValor) {
    console.error('❌ Datos faltantes para guardar: idFicha, terreno, terrenoCodigo o edificaValor no definidos.');
    return;
  }

  if (this.edifica1Form.invalid) {
    this.edifica1Form.markAllAsTouched();
    console.warn('⚠️ Formulario inválido. Detalles:');
    Object.keys(this.edifica1Form.controls).forEach(key => {
      const control = this.edifica1Form.get(key);
      if (control?.invalid) {
        console.warn(`- Campo '${key}' inválido:`, control.errors);
      }
    });
    return;
  }

      // ✅ Si no existe, construir y guardar
      const edifica = {
        idFicha: idFicha,
        terrenoCodigo: terrenoCodigo,
        edifica: edificaValor,
        anio: this.edifica1Form.value.anio,
        areaTechada: this.edifica1Form.value.areaTechada,
        npisos: this.edifica1Form.value.npisos,
        estado: this.edifica1Form.value.estado,
        p7: this.edifica1Form.value.p7,
        p8: this.edifica1Form.value.p8,
        p9: this.edifica1Form.value.p9,
        p10: this.edifica1Form.value.p10,
        p10_otros: this.edifica1Form.value.p10_otros,
        p11: this.edifica1Form.value.p11,
        p12: this.edifica1Form.value.p12,
        p13: this.edifica1Form.value.p13,
        p14: this.edifica1Form.value.p14,
        p15: this.edifica1Form.value.p15,
        p16: this.edifica1Form.value.p16,
        p17: this.edifica1Form.value.p17,
        idTerreno: terreno
      };

      this.fichaService.guardarTerrenoE(edifica).subscribe({
        next: () => {
          console.log('✅ Edificación guardada con éxito');
          this.edificacionGuardada.emit();
          this.dialogRef.close(edifica);
        },
        error: (err) => {
          console.error('❌ Error al guardar edificación:', err);
          Swal.fire({
            icon: 'error',
            title: 'Error al guardar',
            text: 'Ocurrió un error inesperado al intentar guardar la edificación.',
          });
        }
      });
    }




  cerrar(): void {
    this.dialogRef.close();
  }

  limitarDigitos(event: Event, maxDigits: number): void {
    const input = event.target as HTMLInputElement;
    const valor = input.value.replace(/\D/g, '');
    if (valor.length > maxDigits) {
      input.value = valor.slice(0, maxDigits);
    }
  }

  private vincularIdTerrenoConCodigo(): void {
    const idTerrenoControl = this.edifica1Form.get('idTerreno');
    if (!idTerrenoControl) return;

    idTerrenoControl.valueChanges.pipe(
      startWith(idTerrenoControl.value),
      takeUntil(this.destroy$)
    ).subscribe(selectedId => {
      if (selectedId) {
        const terrenoSeleccionado = this.terrenos.find(t => t.idTerreno === selectedId);
        if (terrenoSeleccionado) {
          this.edifica1Form.get('terrenoCodigo')?.setValue(terrenoSeleccionado.codigo, { emitEvent: false });
        }
      }
    });
  }



   controlarPreguntasEscalerasYRampas(npisos: number) {
    if (!this.edifica1Form) return;
    if (Number(npisos) === 1) {
      this.edifica1Form.get('p7')?.disable({ emitEvent: false });
      this.edifica1Form.get('p7')?.reset('', { emitEvent: false });
      //this.edifica1Form.get('p8')?.enable({ emitEvent: false });
    }
    else if (Number(npisos) > 1) {
      this.edifica1Form.get('p7')?.enable({ emitEvent: false });
    //  this.edifica1Form.get('p8')?.disable({ emitEvent: false });
    // this.edifica1Form.get('p8')?.reset('', { emitEvent: false });
    } else {
      this.edifica1Form.get('p7')?.enable({ emitEvent: false });
    // this.edifica1Form.get('p8')?.enable({ emitEvent: false });
    }
  }


codigosEdificacion: string[] = [];

ngOnInit(): void {

this.vincularIdTerrenoConCodigo();
this.cargarTerrenosEcod();
this.codigosEdificacion = Array.from({ length: 50 }, (_, i) => `E${i + 1}`);

////controlarPreguntasEscalerasYRampas /////////////
// lógica de inicialización...
  this.edifica1Form.get('npisos')?.valueChanges.subscribe((valor) => {
    this.controlarPreguntasEscalerasYRampas(valor);
  });
  // lógica al cargar el formulario:
  this.controlarPreguntasEscalerasYRampas(this.edifica1Form.get('npisos')?.value);

  /////////////////////////////////////////////////////////////////////////////////////
}



}
