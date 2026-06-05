import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';

import { TokenStorageService } from '../services/token-storage.service';
import { environment } from '../../../environments/environment';

const addToken = (req: HttpRequest<unknown>, token: string) =>
  req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const tokenStorage = inject(TokenStorageService);
  const http         = inject(HttpClient);
  const router       = inject(Router);

  const token = tokenStorage.getAccessToken();
  const authReq = token ? addToken(req, token) : req;

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      const esRutaPublica = req.url.includes('/login') || req.url.includes('/registro') || req.url.includes('/refresh');

      if (err.status === 401 && !esRutaPublica) {
        const refreshToken = tokenStorage.getRefreshToken();
        if (!refreshToken) {
          tokenStorage.clearTokens();
          void router.navigate(['/login']);
          return throwError(() => err);
        }

        return http.post<{ access_token: string }>(`${environment.apiUrl}/usuarios/refresh`, { refresh_token: refreshToken }).pipe(
          switchMap(({ access_token }) => {
            tokenStorage.saveTokens(access_token, refreshToken);
            return next(addToken(req, access_token));
          }),
          catchError(() => {
            tokenStorage.clearTokens();
            void router.navigate(['/login']);
            return throwError(() => err);
          })
        );
      }

      return throwError(() => err);
    })
  );
};
