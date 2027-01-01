import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthGuard } from './auth-guard';

const API = 'http://localhost:8080/api/';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authGuard: AuthGuard) {}

  // Passa por aqui todo pedido que as telas fazem: acrescenta o token e trata o login vencido.
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('token');
    if (token && request.url.startsWith(API)) {
      request = request.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        // No login, 401 quer dizer senha errada, e não login vencido.
        if (!request.url.endsWith('/auth/login')) {
          this.authGuard.handleAuthError(error);
        }
        return throwError(() => error);
      })
    );
  }
}
