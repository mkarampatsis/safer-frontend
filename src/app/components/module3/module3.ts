import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SpatialViewer } from './spatial-viewer/spatial-viewer';
import { TimeHistoryPanel } from './time-history-panel/time-history-panel';
import { MonitoringPoint, Site } from 'src/app/shared/interfaces/module2.interface';

@Component({
  selector: 'app-module3',
  imports: [FormsModule, SpatialViewer, TimeHistoryPanel],
  templateUrl: './module3.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './module3.css',
})
export class Module3 {
  sites: Site[] = [];
  selectedSiteId = '';
  selectedSite: Site | null = null;
  selectedPoint: MonitoringPoint | null = null;
  selectedTime = 48;
  showGuide = true;

  onSiteSelected(siteId: string): void {
    this.selectedSiteId = siteId;
    this.selectedSite = this.sites.find((site) => site.id === siteId) ?? null;
    this.selectedPoint = null;
  }

  onPointSelected(point: MonitoringPoint): void {
    this.selectedPoint = point;
  }
}
