import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeotiffViewer } from './geotiff-viewer';

describe('GeotiffViewer', () => {
  let component: GeotiffViewer;
  let fixture: ComponentFixture<GeotiffViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeotiffViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(GeotiffViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
