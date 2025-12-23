import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  standalone: true,
  selector: 'app-especialista',
  imports: [CommonModule, MatCardModule],
  template: `
    <mat-card>
      <h1>Bienvenido Especialista</h1>
      <p>En esta sección puedes realizar el seguimiento y evaluación asignados.</p>
    </mat-card>
  `
})
export class EspecialistaComponent {}
