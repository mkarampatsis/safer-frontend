import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

import { AuthService } from 'src/app/shared/services/auth.service';

import { IRoles } from 'src/app/shared/interfaces/user.interface';

export const hasUserRoleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const userRoles: IRoles[] | undefined = authService.user()?.roles;
  const hasPermission = userRoles?.some((r: IRoles) => r.role==="user" && r.active )
  console.log('adminRoleGuard: userRoles', userRoles);
  console.log('adminRoleGuard: hasPermission', hasPermission);
  if (authService.user() && hasPermission) {
    return true;
  }
  return router.navigate(['/login']);
};


