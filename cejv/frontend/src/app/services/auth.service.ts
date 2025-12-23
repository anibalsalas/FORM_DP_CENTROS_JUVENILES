// src/app/services/auth.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.api_url +'/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  // ✅ Login con almacenamiento de token y redirección por rol
  login(credentials: { usuarioUsu: string; passwordUsu: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((res: any) => {
        if (res.token) {
          localStorage.setItem('token', res.token);

          // const roles = this.getRoles();
          this.router.navigate(['/dashboard/ficha']);

        }
      })
    );
  }

  // ✅ Obtiene el token almacenado
  getToken(): string | null {
    return localStorage.getItem('token');
  }


  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;
  
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const isTokenExpired = payload.exp * 1000 < Date.now(); // Verifica si el token ha expirado
      return !isTokenExpired; // Retorna true si el token no ha expirado
    } catch (e) {
      console.error('Error parsing token payload:', e);
      return false; // Si el token es inválido, retorna false
    }
  }
  
  // ✅ Extrae los roles desde el payload del JWT
  getRoles(): string[] {
    const token = this.getToken();
    if (!token) return [];
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const rawRoles = payload.roles || [];

      if (rawRoles.length === 0) {
        // 🚀 Si no tiene roles, lo tratamos como COMISIONADO por defecto
        return ['COMISIONADO'];
      }
 

      // Quita el prefijo "ROLE_" si lo tiene
      const cleanedRoles = rawRoles.map((role: string) =>
        role.startsWith('ROLE_') ? role.substring(5) : role
      );

    return cleanedRoles;
    
    } catch (e) {
      console.error('Error parsing token payload:', e);
      return [];
    }
  }
  
  

  // ✅ Función para redireccionar según los roles
  private redirectByRole(roles: string[]): void {
    if (roles.some(role => role.includes('COMISIONADO'))) {
      this.router.navigate(['/admin']);
    } else if (roles.some(role => role.includes('ESPECIALISTA'))) {
      this.router.navigate(['/especialista']);
    } else if (roles.some(role => role.includes('EXTERNO'))) {
      this.router.navigate(['/externo']);
    } else {
      this.logout();
    }
  }
  

  // ✅ Logout con limpieza del token y redirección al login
  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }



  getUsuarioLogueado(): string | null {
  const token = this.getToken();
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.sub?.trim() || null;
  } catch (e) {
    console.error('Error al obtener usuario del token:', e);
    return null;
  }
}


}
