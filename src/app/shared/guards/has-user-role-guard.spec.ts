import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { hasUserRoleGuard } from './has-user-role-guard';

describe('hasUserRoleGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => hasUserRoleGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
