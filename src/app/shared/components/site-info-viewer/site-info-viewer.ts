import { Component, computed, inject } from '@angular/core';
import { MapViewer } from '../map-viewer/map-viewer';
import { SidebarService } from '../../services/sidebar.service';
import type { MapLocation } from 'src/app/shared/components/map-viewer/map-viewer'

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
}
