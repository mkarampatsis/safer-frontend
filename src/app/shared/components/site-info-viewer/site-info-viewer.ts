import { Component } from '@angular/core';
import { MapViewer } from '../map-viewer/map-viewer';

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
  selectedSiteRecord: SiteRecord | null = null;

 
}
