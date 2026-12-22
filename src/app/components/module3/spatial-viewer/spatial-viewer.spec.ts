import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpatialViewer } from './spatial-viewer';

describe('SpatialViewer', () => {
  let component: SpatialViewer;
  let fixture: ComponentFixture<SpatialViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpatialViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(SpatialViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
