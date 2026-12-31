import { Routes } from '@angular/router';
import { hasUserRoleGuard } from './shared/guards/has-user-role-guard';
import { isLoggedInGuard } from './shared/guards/is-logged-in-guard';

export const routes: Routes = [
  { 
    path: 'module1',
    loadComponent: () => import('src/app/components/module1/module1').then(m=>m.Module1)
  },
  { path: 'module2',
    loadComponent: () => import('src/app/components/module2/module2').then(m=>m.Module2)
  },
  { path: 'module3',
    loadComponent: () => import('src/app/components/module3/module3').then(m=>m.Module3),
    canActivate: [isLoggedInGuard, hasUserRoleGuard] },
  { 
    path: 'module4',
    loadComponent: () => import('src/app/components/module4/module4').then(m=>m.Module4)
  },
  { 
    path: 'landing', 
    loadComponent: () => import('src/app/components/landing/landing').then(m=>m.Landing)
  },
  { 
    path: 'login',
    loadComponent: () => import('src/app/components/login/login').then(m=>m.Login)
  },
  { path: 'risk-prediction-tool',
    loadComponent: () => import('src/app/components/risk-prediction-tool/risk-prediction-tool').then(m=>m.RiskPredictionTool)
  },
  { path:'cadastre-center',
    loadComponent: () => import('src/app/components/cadastre-center/cadastre-center').then(m=>m.CadastreCenter)
  },
  { path: '', redirectTo: '/landing', pathMatch: 'full' },
]


