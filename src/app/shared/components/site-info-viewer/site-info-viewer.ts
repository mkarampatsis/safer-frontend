import { Component, computed, inject } from '@angular/core';
import { MapViewer } from '../map-viewer/map-viewer';
import { SidebarService } from '../../services/sidebar.service';
import { ISelectedSite } from '../../interfaces/site.interface';
import type { MapLocation } from 'src/app/shared/components/map-viewer/map-viewer'

type SiteRecord = {
  level_1_country: string;
  level_2_island: string;
  level_3_site: string;
  image_url?: string;
  latitude?: number;
  longitude?: number;
  site_description?: string;
  natural_environment?: string;
  historical_periods?: string;
  type_of_monument?: string;
};

@Component({
  imports: [MapViewer],
  selector: 'app-site-info-viewer',
  styleUrl: './site-info-viewer.css',
  templateUrl: './site-info-viewer.html',
})
export class SiteInfoViewer {
  sideBarService = inject(SidebarService);

  siteSelection = this.sideBarService.savedSiteSelection;
  siteInformation = this.sideBarService.siteInformatiom; 
  
  placesForTrip = computed<MapLocation[]>(() => {
    const map = this.siteInformation()?.map;

    if (!map?.name || !map.coordinates) {
      return [];
    }

    return [{
      name: map.name,
      coordinates: map.coordinates,
    }];
  });
  // placesForTrip: MapLocation[] = [
  //   { name: 'Vathy, Ithaca', coordinates: [38.3667, 20.7167] },
  //   { name: 'Frikes, Ithaca', coordinates: [38.4542, 20.6833] },
  // ];
}
