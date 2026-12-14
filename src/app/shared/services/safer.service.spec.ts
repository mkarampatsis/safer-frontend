import { TestBed } from '@angular/core/testing';
import { SaferService } from './safer.service';

describe('SaferService', () => {
  let service: SaferService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SaferService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
