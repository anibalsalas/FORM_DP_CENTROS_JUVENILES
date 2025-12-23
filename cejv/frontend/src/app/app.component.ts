import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'], 
   host: { class: 'app-zoom-90' },
  standalone: true,
  imports: [RouterModule] // Importa RouterModule aquí
})
export class AppComponent {
  title = 'frontend';
}