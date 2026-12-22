import { Component, input } from '@angular/core';
// import { DemoSite } from '../spatial-viewer/spatial-viewer';
import { MonitoringPoint, Site } from 'src/app/shared/interfaces/module2.interface';
import { ChartViewer } from 'src/app/shared/components/chart-viewer/chart-viewer';
import { ChartData } from 'chart.js';

interface DemoChart {
  title: string;
  value: string;
  path: string;
  area: string;
}

@Component({
  imports: [ChartViewer],
  selector: 'app-time-history-panel',
  styleUrl: './time-history-panel.css',
  templateUrl: './time-history-panel.html',
})
export class TimeHistoryPanel {
  site = input<Site | null>(null);
  selectedPoint = input<MonitoringPoint | null>(null);
  selectedTime = input(48);
  
  salesChartData: ChartData<'line', number[], string> = {
    labels: ['May 10', 'May 11', 'May 12', 'May 13'],
    datasets: [
      {
        label: 'Sales',
        data: [467, 576, 572, 79],
        borderColor: 'blue',
        backgroundColor: 'blue',
      },
      {
        label: 'Profit',
        data: [542, 542, 536, 327],
        borderColor: 'limegreen',
        backgroundColor: 'limegreen',
      },
    ],
  };
  
  readonly charts: DemoChart[] = [
    {
      title: 'Flood inundation area',
      value: 'km²',
      path: 'M0,126 C70,124 95,120 140,115 S215,98 260,74 S330,41 385,44 S455,62 510,79 S610,105 700,111',
      area: 'M0,126 C70,124 95,120 140,115 S215,98 260,74 S330,41 385,44 S455,62 510,79 S610,105 700,111 L700,150 L0,150 Z'
    },
    {
      title: 'Maximum land intrusion distance',
      value: 'm',
      path: 'M0,130 C80,128 120,125 175,111 S250,88 300,68 S365,43 420,48 S490,70 540,88 S630,104 700,105',
      area: 'M0,130 C80,128 120,125 175,111 S250,88 300,68 S365,43 420,48 S490,70 540,88 S630,104 700,105 L700,150 L0,150 Z'
    },
    {
      title: 'Water surface elevation',
      value: 'm',
      path: 'M0,126 C75,123 115,120 165,110 S240,82 290,56 S350,31 395,42 S465,58 510,87 S610,117 700,122',
      area: 'M0,126 C75,123 115,120 165,110 S240,82 290,56 S350,31 395,42 S465,58 510,87 S610,117 700,122 L700,150 L0,150 Z'
    },
    {
      title: 'Flow velocity',
      value: 'm/s',
      path: 'M0,132 C70,130 120,126 170,118 S245,93 300,66 S360,38 405,47 S480,62 520,89 S620,116 700,119',
      area: 'M0,132 C70,130 120,126 170,118 S245,93 300,66 S360,38 405,47 S480,62 520,89 S620,116 700,119 L700,150 L0,150 Z'
    }
  ];

  get timePercent(): number {
    return Math.max(0, Math.min(100, (this.selectedTime() / 72) * 100));
  }
}
