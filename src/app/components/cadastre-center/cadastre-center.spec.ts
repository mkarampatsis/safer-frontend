import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastreCenter } from './cadastre-center';

describe('CadastreCenter', () => {
  let component: CadastreCenter;
  let fixture: ComponentFixture<CadastreCenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastreCenter],
    }).compileComponents();

    fixture = TestBed.createComponent(CadastreCenter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
