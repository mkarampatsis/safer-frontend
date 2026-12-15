import { 
  AfterViewInit, 
  Component, 
  ElementRef, 
  Input,
  OnChanges,
  OnDestroy, 
  SimpleChanges,
  ViewChild 
} from '@angular/core';
import * as L from 'leaflet';

export interface MapLocation {
  name: string;
  coordinates: L.LatLngExpression;
}

@Component({
  imports: [],
  selector: 'app-map-viewer',
  styleUrl: './map-viewer.css',
  templateUrl: './map-viewer.html',
})
export class MapViewer implements AfterViewInit, OnDestroy {
  @Input({ required: true }) locations: MapLocation[] = [];
  @ViewChild('map') private mapElement!: ElementRef<HTMLDivElement>;
  
  private map?: L.Map;
  private markers?: L.LayerGroup;
  private resizeObserver?: ResizeObserver;

  // private locations = [
  //   { name: 'Vathy, Ithaca', coordinates: [38.3667, 20.7167] },
  //   { name: 'Frikes, Ithaca', coordinates: [38.4542, 20.6833] },
  //   { name: 'Kioni, Ithaca', coordinates: [38.4569, 20.6667] },
  //   { name: 'Polignano a Mare, Italy', coordinates: [40.9949, 17.2226] },
  // ];

  // private places!: {
  //   name: string;
  //   coordinates: L.LatLngExpression;
  // }[];

  ngAfterViewInit(): void {
    const element = this.mapElement.nativeElement;
    // if (!element) {
    //   console.error('Map container not found! Make sure <div #map class="map"></div> exists in the DOM.');
    //   return;
    // }
    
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

    // this.places = [
    //   { name: 'Vathy, Ithaca', coordinates: [38.3667, 20.7167] },
    //   { name: 'Frikes, Ithaca', coordinates: [38.4542, 20.6833] },
    //   { name: 'Kioni, Ithaca', coordinates: [38.4569, 20.6667] },
    //   { name: 'Polignano a Mare, Italy', coordinates: [40.9949, 17.2226] },
    // ];

    // for (const place of this.places) {
    //   L.marker(place.coordinates)
    //     .addTo(this.map)
    //     .bindPopup(`<b>${place.name}</b>`);
    // }

    this.markers = L.layerGroup().addTo(this.map);
    this.updateMarkers();

    // this.resizeObserver = new ResizeObserver(() => {
    //   this.refreshMapView();
    // });
    // this.resizeObserver.observe(element);

    // // Recheck after the tab has had a chance to render.
    // setTimeout(() => this.refreshMapView());
    this.resizeObserver = new ResizeObserver(() => {
      this.map?.invalidateSize();
    });
    this.resizeObserver.observe(element);

    setTimeout(() => this.map?.invalidateSize());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['locations']) {
      this.updateMarkers();
    }
  }

  // private refreshMapView(): void {
  //   if (!this.map || !this.places) return;

  //   this.map.invalidateSize();

  //   const bounds = L.latLngBounds(this.places.map((place) => place.coordinates));
  //   this.map.fitBounds(bounds, { padding: [30, 30], maxZoom: 12 });
  // }

  private updateMarkers(): void {
    if (!this.map || !this.markers) return;

    this.markers.clearLayers();

    for (const location of this.locations) {
      L.marker(location.coordinates)
        .addTo(this.markers)
        .bindPopup(`<b>${location.name}</b>`);
    }

    if (this.locations.length > 0) {
      const bounds = L.latLngBounds(
        this.locations.map(location => location.coordinates),
      );
      this.map.fitBounds(bounds, { padding: [30, 30], maxZoom: 12 });
    }
  }
  
  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    this.map?.remove();
  }
}
