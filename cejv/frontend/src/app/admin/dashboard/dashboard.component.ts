import { Component, HostListener, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterModule, Router } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../services/auth.service'; // Asegúrate de que la ruta sea correcta

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: true,

  imports: [MatSidenavModule, MatToolbarModule, MatListModule, RouterModule, CommonModule, MatIconModule, MatMenuModule]
})
export class DashboardComponent implements OnInit {
  userName: string | null = null;
  roles: string[] = [];
  //userName = 'Admin'; // Nombre del usuario para mostrar en la barra de herramientas
  isSidebarOpened = true;


  // Inyecta correctamente el AuthService
  constructor(private router: Router, private authService: AuthService) {}

  // 👉 Detectar el tamaño de la pantalla
  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isSidebarOpened = event.target.innerWidth > 600;
  }





  ngOnInit() {
    
    const storedState = localStorage.getItem('sidebarState');
    this.isSidebarOpened = storedState !== null ? JSON.parse(storedState) : true;

    this.roles = this.authService.getRoles(); 

    this.userName = this.authService.getUsuarioLogueado();

  }

  toggleSidebar() {
    this.isSidebarOpened = !this.isSidebarOpened;
    localStorage.setItem('sidebarState', JSON.stringify(this.isSidebarOpened));
  }

//  toggleSidebar() {
//     this.isSidebarOpened = !this.isSidebarOpened;
//   }


  // hasRole(role: string): boolean {
  //   return this.roles.some(r => r.includes(role));
  // }

  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }


  logout() {
    console.log('Cerrando sesión...');
    // Utiliza el método logout del AuthService en lugar de hacerlo manualmente
    this.authService.logout();
  }





}