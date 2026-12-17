import { Component, input, output } from '@angular/core';
import * as L from 'leaflet';
import { LeafletModule } from '@bluehalo/ngx-leaflet';

export interface DemoSite {
  id: string;
  name: string;
}

export interface MonitoringPoint {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}

@Component({
  imports: [LeafletModule],
  selector: 'app-spatial-viewer',
  styleUrl: './spatial-viewer.css',
  templateUrl: './spatial-viewer.html',
})
export class SpatialViewer {
  site = input<DemoSite | null>(null);
  time = input(48);

  pointSelected = output<MonitoringPoint>();

  readonly mapOptions: L.MapOptions = {
    center: [38.36, 20.72],
    zoom: 12,
    layers: [
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      })
    ]
  };

  readonly points: MonitoringPoint[] = [
    { id: 'P1', name: 'Monitoring point P1', latitude: 38.37, longitude: 20.71 },
    { id: 'P2', name: 'Monitoring point P2', latitude: 38.35, longitude: 20.73 },
    { id: 'P3', name: 'Monitoring point P3', latitude: 38.36, longitude: 20.75 },
    { id: 'P4', name: 'Monitoring point P4', latitude: 38.34, longitude: 20.70 }
  ];

  readonly mapLayers: L.Layer[] = this.points.map(point =>
    L.circleMarker([point.latitude, point.longitude], {
      radius: 8,
      color: '#ffffff',
      weight: 2,
      fillColor: '#16b9e8',
      fillOpacity: 1
    })
      .bindTooltip(point.id, { permanent: true, direction: 'top' })
      .on('click', () => this.pointSelected.emit(point))
  );
}
