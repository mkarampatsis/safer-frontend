import { afterNextRender, Component, inject, signal  } from '@angular/core';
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
import {SidebarService} from 'src/app/shared/services/sidebar.service';
import { ReefViewer } from 'src/app/shared/components/reef-viewer/reef-viewer';
import { GeotiffViewer } from 'src/app/shared/components/geotiff-viewer/geotiff-viewer';
import { MapViewer } from 'src/app/shared/components/map-viewer/map-viewer';
import { ISaferDropDownMenu } from 'src/app/shared/interfaces/safer.interface';
import TileSource from 'ol/source/Tile';
import { SaferService } from 'src/app/shared/services/safer.service';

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
    GeotiffViewer,
    MapViewer
],
  selector: 'app-risk-prediction-tool',
  styleUrl: './risk-prediction-tool.css',
  templateUrl: './risk-prediction-tool.html',
})

export class RiskPredictionTool {
  sidebarService = inject(SidebarService);
  saferService= inject(SaferService);

  readonly active = signal(1);

  menu: ISaferDropDownMenu[] = []
  ngOnInit(){
    this.saferService.getDropDownMenuUser()
      .subscribe({
        next: result => {
          console.log(result);
          this.menu = result;
        },
        error(err) {
          console.log(err)
        },
      })
  }

  siteSelection = this.sidebarService.savedSiteSelection;
  hazardSelection = this.sidebarService.savedHazardSelection;
}
