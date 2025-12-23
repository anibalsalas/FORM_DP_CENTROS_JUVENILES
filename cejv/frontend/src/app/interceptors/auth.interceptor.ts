
// import { HttpInterceptorFn } from '@angular/common/http';
// import { HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
// import { Observable, catchError, throwError } from 'rxjs';
// import { inject } from '@angular/core';
// import { Router } from '@angular/router';

// export const AuthInterceptor: HttpInterceptorFn = (
//   req: HttpRequest<any>,
//   next: HttpHandlerFn
// ): Observable<HttpEvent<any>> => {
//   const router = inject(Router);

//   if (req.url.includes('/api/auth/login')) {
//     return next(req);
//   }

//   const token = localStorage.getItem('token');
//   const cloned = token
//     ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
//     : req;

//   return next(cloned).pipe(
//     catchError((error: HttpErrorResponse) => {
//       if (error.status === 401) {
//         console.error('⚠️ Acceso no autorizado. Detalle:', error);

//         // Verifica si el backend indica específicamente "Token expirado"
//         const errorMessage = error.error?.message || '';
//         if (errorMessage.toLowerCase().includes('expirado')) {
//           console.error('🔒 Token expirado. Cerrando sesión...');
//           localStorage.removeItem('token');
//           router.navigate(['/']);
//         } else {
//           // Solo error de permisos (sin cerrar sesión)
//           console.warn('⚠️ No tienes permisos para esta acción, pero el token sigue válido.');
//         }
//       }
//       return throwError(() => error);
//     })
//   );
// };


import { HttpInterceptorFn } from '@angular/common/http';
import { HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

export const AuthInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn
): Observable<HttpEvent<any>> => {
  const router = inject(Router);

  if (req.url.includes('/api/auth/login')) {
    return next(req);
  }

  const token = localStorage.getItem('token');

  // 🔐 Validamos localmente si el token está expirado
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const isExpired = payload.exp * 1000 < Date.now();
      if (isExpired) {
        Swal.fire({
          icon: 'warning',
          title: 'Sesión expirada',
          text: 'Por favor inicia sesión nuevamente.',
        });
        localStorage.removeItem('token');
        router.navigate(['/']); // Opcional: redirigir al login
        return throwError(() => new Error('Token expirado'));
      }
    } catch (e) {
      console.error('Error al decodificar el token:', e);
      localStorage.removeItem('token');
      router.navigate(['/']);
      return throwError(() => new Error('Token inválido'));
    }
  }

  const cloned = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(cloned).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 || error.status === 403) {
        console.error('⚠️ Acceso no autorizado o token expirado desde backend:', error);

        Swal.fire({
          icon: 'error',
          title: 'Acceso denegado',
          text: 'Su sesión ha expirado o no tiene permisos suficientes.',
        });

        localStorage.removeItem('token');
        router.navigate(['/']);
      }
      return throwError(() => error);
    })
  );
};
