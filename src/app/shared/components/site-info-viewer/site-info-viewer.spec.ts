import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SiteInfoViewer } from './site-info-viewer';

describe('SiteInfoViewer', () => {
  let component: SiteInfoViewer;
  let fixture: ComponentFixture<SiteInfoViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteInfoViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteInfoViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
