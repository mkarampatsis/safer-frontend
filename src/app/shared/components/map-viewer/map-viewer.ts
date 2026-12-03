import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import * as L from 'leaflet';

@Component({
  imports: [],
  selector: 'app-map-viewer',
  styleUrl: './map-viewer.css',
  templateUrl: './map-viewer.html',
})
export class MapViewer implements AfterViewInit, OnDestroy {
  @ViewChild('map') private mapElement!: ElementRef<HTMLDivElement>;
  private map?: L.Map;
  private resizeObserver?: ResizeObserver;

  private locations = [
    { name: 'Vathy, Ithaca', coordinates: [38.3667, 20.7167] },
    { name: 'Frikes, Ithaca', coordinates: [38.4542, 20.6833] },
    { name: 'Kioni, Ithaca', coordinates: [38.4569, 20.6667] },
    { name: 'Polignano a Mare, Italy', coordinates: [40.9949, 17.2226] },
  ];

  private places!: {
    name: string;
    coordinates: L.LatLngExpression;
  }[];

  ngAfterViewInit(): void {
    const element = this.mapElement.nativeElement;
    if (!element) {
      console.error('Map container not found! Make sure <div #map class="map"></div> exists in the DOM.');
      return;
    }
    
    this.map = L.map(element);

    const defaultIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    });

    // Set the default marker icon
    L.Marker.prototype.options.icon = defaultIcon;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(this.map);

    this.places = [
      { name: 'Vathy, Ithaca', coordinates: [38.3667, 20.7167] },
      { name: 'Frikes, Ithaca', coordinates: [38.4542, 20.6833] },
      { name: 'Kioni, Ithaca', coordinates: [38.4569, 20.6667] },
      { name: 'Polignano a Mare, Italy', coordinates: [40.9949, 17.2226] },
    ];

    for (const place of this.places) {
      L.marker(place.coordinates)
        .addTo(this.map)
        .bindPopup(`<b>${place.name}</b>`);
    }

    this.resizeObserver = new ResizeObserver(() => {
      this.refreshMapView();
    });
    this.resizeObserver.observe(element);

    // Recheck after the tab has had a chance to render.
    setTimeout(() => this.refreshMapView());
  }

  private refreshMapView(): void {
    if (!this.map || !this.places) return;

    this.map.invalidateSize();

    const bounds = L.latLngBounds(this.places.map((place) => place.coordinates));
    this.map.fitBounds(bounds, { padding: [30, 30], maxZoom: 12 });
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    this.map?.remove();
  }
}
