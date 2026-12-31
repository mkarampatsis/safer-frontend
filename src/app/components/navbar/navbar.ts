import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { setThrowInvalidWriteToSignalError } from '@angular/core/primitives/signals';
import { RouterLink } from '@angular/router';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/shared/services/auth.service';
import { UserService } from 'src/app/shared/services/user.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, NgbTooltip],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.css',
})
export class Navbar {
  authService = inject(AuthService);
  userService = inject(UserService);

  user = this.authService.user;

  isUserLoggedIn = this.userService.isUserLoggedIn();
  hasUserRole = this.userService.hasUserRole();

  logout() {
    this.authService.logout();
  }
}
