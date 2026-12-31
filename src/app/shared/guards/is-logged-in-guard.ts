import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

import { AuthService } from 'src/app/shared/services/auth.service';

export const isLoggedInGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.user() && !authService.isTokenExpired()) {
    return true;
  }

  return router.navigate(['/login']);
};
