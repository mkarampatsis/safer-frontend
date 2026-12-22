import { Component, input, output, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as L from 'leaflet';
import { LeafletModule } from '@bluehalo/ngx-leaflet';

import parseGeoraster from 'georaster';
import GeoRasterLayer from 'georaster-layer-for-leaflet';
import type { GeoJsonObject } from 'geojson';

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

type LayerType = 'leaflet' | 'geojson' | 'geotiff';

@Component({
  imports: [LeafletModule, FormsModule],
  selector: 'app-spatial-viewer',
  styleUrl: './spatial-viewer.css',
  templateUrl: './spatial-viewer.html',
})
export class SpatialViewer implements OnDestroy {
  site = input<DemoSite | null>(null);
  time = input(48);

  pointSelected = output<MonitoringPoint>();

  selectedLayer: LayerType = 'leaflet';
  loading = false;
  layerError = '';

  private map?: L.Map;
  private activeOverlay?: L.Layer;
  private requestId = 0;

  readonly mapOptions: L.MapOptions = {
    center: [38.36, 20.72],
    zoom: 12,
    layers: [
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      }),
    ],
  };

  readonly points: MonitoringPoint[] = [
    { id: 'P1', name: 'Monitoring point P1', latitude: 38.37, longitude: 20.71 },
    { id: 'P2', name: 'Monitoring point P2', latitude: 38.35, longitude: 20.73 },
    { id: 'P3', name: 'Monitoring point P3', latitude: 38.36, longitude: 20.75 },
    { id: 'P4', name: 'Monitoring point P4', latitude: 38.34, longitude: 20.7 },
  ];

  onMapReady(map: L.Map): void {
    this.map = map;
  }

  readonly mapLayers: L.Layer[] = this.points.map((point) =>
    L.circleMarker([point.latitude, point.longitude], {
      radius: 8,
      color: '#ffffff',
      weight: 2,
      fillColor: '#16b9e8',
      fillOpacity: 1,
    })
      .bindTooltip(point.id, { permanent: true, direction: 'top' })
      .on('click', () => this.pointSelected.emit(point)),
  );

  async onLayerChange(type: LayerType): Promise<void> {
    this.selectedLayer = type;
    this.layerError = '';

    const requestId = ++this.requestId;

    if (!this.map) return;

    if (this.activeOverlay) {
      this.map.removeLayer(this.activeOverlay);
      this.activeOverlay = undefined;
    }

    this.loading = type !== 'leaflet';

    if (type === 'leaflet') return;

    try {
      let overlay: L.Layer;
      let bounds: L.LatLngBounds;

      if (type === 'geojson') {
        const response = await fetch('/assets/models/maps_1/surface.geojson');

        if (!response.ok) {
          throw new Error(`GeoJSON HTTP ${response.status}`);
        }

        const data: GeoJsonObject = await response.json();

        const geoJsonLayer = L.geoJSON(data, {
          style: {
            color: '#0066cc',
            weight: 2,
            fillColor: '#3399ff',
            fillOpacity: 0.4,
          },
        });

        overlay = geoJsonLayer;
        bounds = geoJsonLayer.getBounds();
      } else {
        const response = await fetch('/assets/models/maps_1/elevation.tif');

        if (!response.ok) {
          throw new Error(`GeoTIFF HTTP ${response.status}`);
        }

        const buffer = await response.arrayBuffer();
        const raster = await parseGeoraster(buffer);

        const rasterLayer = new GeoRasterLayer({
          georaster: raster,
          opacity: 0.7,
          resolution: 256,
        });

        overlay = rasterLayer;
        bounds = rasterLayer.getBounds();
      }

      if (requestId !== this.requestId || !this.map) return;

      this.activeOverlay = overlay;
      overlay.addTo(this.map);

      if (bounds.isValid()) {
        this.map.fitBounds(bounds, { padding: [20, 20] });
      }
    } catch (error) {
      if (requestId === this.requestId) {
        this.layerError = 'Could not load the selected layer.';
        console.error(error);
      }
    } finally {
      if (requestId === this.requestId) {
        this.loading = false;
      }
    }
  }

  ngOnDestroy(): void {
    ++this.requestId;

    if (this.map && this.activeOverlay) {
      this.map.removeLayer(this.activeOverlay);
    }

    this.map = undefined;
  }
}
