import { Component, inject, signal } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLinkButton,
  NgbNavLinkBase,
  NgbNavOutlet,
} from '@ng-bootstrap/ng-bootstrap/nav';
import { Sidebar } from 'src/app/shared/components/sidebar/sidebar';
import { SidebarService } from 'src/app/shared/services/sidebar.service';
import { ReefViewer } from 'src/app/shared/components/reef-viewer/reef-viewer';
// import { GeotiffViewer } from 'src/app/shared/components/geotiff-viewer/geotiff-viewer';
import { MapViewer } from 'src/app/shared/components/map-viewer/map-viewer';
import { SiteInfoViewer } from 'src/app/shared/components/site-info-viewer/site-info-viewer';
import { HazardInfoViewer } from 'src/app/shared/components/hazard-info-viewer/hazard-info-viewer';
import { SaferService } from 'src/app/shared/services/safer.service';
import { IMap, ISiteInformation } from 'src/app/shared/interfaces/site.interface';

@Component({
  imports: [
    NgbNavContent,
    NgbNav,
    NgbNavItem,
    NgbNavItemRole,
    NgbNavLinkButton,
    NgbNavLinkBase,
    NgbNavOutlet,
    Sidebar,
    ReefViewer,
    // GeotiffViewer,
    MapViewer,
    SiteInfoViewer,
    HazardInfoViewer
  ],
  selector: 'app-risk-prediction-tool',
  styleUrl: './risk-prediction-tool.css',
  templateUrl: './risk-prediction-tool.html',
})
export class RiskPredictionTool {
  saferService = inject(SaferService);
  sidebarService = inject(SidebarService);
  siteSelection = this.sidebarService.savedSiteSelection;
  allSiteInformation: ISiteInformation[] = [];

  readonly map = signal<IMap[]>([]);
  readonly active = signal(1);

  ngOnInit() {
    this.saferService.getAllSiteInformatiom().subscribe({
      next: (result) => {
        this.allSiteInformation = result ?? [];
        this.map.set(
        this.allSiteInformation
          .map(item => item.map)
          .filter((value): value is IMap => value != null)
        );
      },
      error: (err) => {
        console.log(err);
      },
    });
  }  
}