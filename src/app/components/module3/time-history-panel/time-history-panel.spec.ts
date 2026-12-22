import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TimeHistoryPanel } from './time-history-panel';

describe('TimeHistoryPanel', () => {
  let component: TimeHistoryPanel;
  let fixture: ComponentFixture<TimeHistoryPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeHistoryPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(TimeHistoryPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
