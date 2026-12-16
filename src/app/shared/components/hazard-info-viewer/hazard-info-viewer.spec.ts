import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HazardInfoViewer } from './hazard-info-viewer';

describe('HazardInfoViewer', () => {
  let component: HazardInfoViewer;
  let fixture: ComponentFixture<HazardInfoViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HazardInfoViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(HazardInfoViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
