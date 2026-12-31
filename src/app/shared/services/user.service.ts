import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { IRegisterUser, IUser, IRoles } from 'src/app/shared/interfaces/user.interface';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/shared/services/auth.service';

const USER_URL = `${environment.apiURL}/api/user`;
const AUTH_URL = `${environment.apiURL}/api/auth`;

@Injectable({
  providedIn: 'root',
})
export class UserService {
  http: HttpClient = inject(HttpClient);
  router = inject(Router);
  authService = inject(AuthService);

  getUser(userId: string) {
    return this.http.get<IUser>(`${environment.apiURL}/user/${userId}`);
  }

  updateUser(userId: string, userData: Partial<IUser>) {
    return this.http.put<IUser>(`${environment.apiURL}/user/${userId}`, userData);
  }

  deleteUser(userId: string) {
    return this.http.delete(`${environment.apiURL}/user/${userId}`);
  }

  registerUser(userData: Partial<IRegisterUser>) {
    return this.http.post<IUser>(`${AUTH_URL}/register`, userData);
  }

  // Check for permissions
  isUserLoggedIn() {
    return this.authService.user() && !this.authService.isTokenExpired()
  }

  hasUserRole() {
    const userRoles: IRoles[] | undefined = this.authService.user()?.roles;
    const hasPermission = userRoles?.some((r: IRoles) => r.role==="user" && r.active )
    
    return this.authService.user() && hasPermission
  }
}
