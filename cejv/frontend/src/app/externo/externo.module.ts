import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  standalone: true,
  selector: 'app-externo',
  imports: [CommonModule, MatCardModule],
  template: `
    <mat-card>
      <h1>Bienvenido Usuario Externo</h1>
      <p>Aquí puedes consultar información pública y realizar tus solicitudes.</p>
    </mat-card>
  `
})
export class ExternoComponent {}
