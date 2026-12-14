import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { NgbActiveOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { Site, Location, SelectedSite, ICountry, IArea, ISite } from 'src/app/shared/interfaces/sites.interface';
import { ModalService } from 'src/app/shared/services/modal.service';
import { Hazard, Scenarios, SelectedHazard } from 'src/app/shared/interfaces/hazard.interface';
import { SidebarService } from 'src/app/shared/services/sidebar.service';
import { ISaferDropDownMenu } from 'src/app/shared/interfaces/safer.interface';
import { SaferService } from 'src/app/shared/services/safer.service';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-select-location-hazard',
  styleUrl: './select-location-hazard.css',
  templateUrl: './select-location-hazard.html',
})

export class SelectLocationHazard {
  activeOffcanvas = inject(NgbActiveOffcanvas);
  modalService = inject(ModalService);
  sidebarService = inject(SidebarService);
  saferService= inject(SaferService);

  private cdr = inject(ChangeDetectorRef)

  menu: ISaferDropDownMenu[] = []

  loading: boolean = false;

  // locations: Site[] = [
  //   {
  //     site: 'Greece',
  //     locations: [
  //       {
  //         location: 'Ithaki',
  //         areas: ['Frikes', 'Vathy', 'Kioni'],
  //       },
  //     ],
  //   },
  //   {
  //     site: 'Italy',
  //     locations: [
  //       {
  //         location: 'Poligano a Mare',
  //         areas: [],
  //       },
  //     ],
  //   },
  // // ];

  // hazards: Hazard[] = [
  //   {
  //     type: 'Coastal Water Level',
  //     scenario: {
  //       name: 'Definition of scenario',
  //       scenarions: [
  //         {
  //           name: 'Scenario 1',
  //           animation: 'Critical points in the port',
  //         },
  //       ],
  //     },
  //   },
  //   {
  //     type: 'Land Rainfall',
  //     scenario: {
  //       name: 'Definition of scenario',
  //       scenarions: [
  //         {
  //           name: 'Scenario 1',
  //           animation: 'Critical points in the port',
  //         },
  //       ],
  //     },
  //   },
  // ];

  countries: string[] = []
  areas: string[] = []
  sites: string[] = [];
  hazards: string[] = [];
  scenarios: string[] = [];
  
  selectedCountry: string = '';
  selectedArea: string = '';
  selectedSite: string = '';
  selectedHazard: string = '';
  selectedScenario: string = '';

  // selectedSite?: Site;
  // selectedLocation?: Location;
  // selectedArea = '';
  // readonly savedSiteSelection = signal<SelectedSite | null>(null);

  // selectedHazard?: Hazard;
  // selectedScenario?: Scenarios;
  // readonly savedHazardSelection = signal<SelectedHazard | null>(null);

  ngOnInit(){
    this.loading = true;
    this.saferService.getDropDownMenuUser()
      .subscribe({
        next: result => {
          this.menu = result;
          this.countries = [...new Set(
            result.map(doc => doc.level_1_country).filter(Boolean)
          )];
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: err => {
          console.log(err)
          this.loading = false;
          this.cdr.markForCheck();
        },
      })
  }
  
  onCountryChange(country: string): void {
    this.selectedCountry = country;
    this.selectedArea = '';
    this.selectedSite = '';
    this.selectedHazard = '';
    this.selectedScenario = ''
    this.sites = [];
    this.hazards = [];
    this.scenarios = [];

    this.areas = [...new Set(
      this.menu
        .filter(doc => doc.level_1_country === country)
        .map(doc => doc.level_2_island)
        .filter(Boolean)
    )];
  }

  onAreaChange(area: string): void {
    this.selectedArea = area;
    this.selectedSite = '';
    this.selectedHazard = '';
    this.selectedScenario = ''
    this.hazards = [];
    this.scenarios = [];

    this.sites = [...new Set(
      this.menu
        .filter(doc =>
          doc.level_1_country === this.selectedCountry &&
          doc.level_2_island === area
        )
        .map(doc => doc.level_3_site)
        .filter(Boolean)
    )];
  }  

  onSiteChange(site: string): void {
    this.selectedSite = site;
    this.selectedHazard = '';
    this.selectedScenario = '';
    this.scenarios = [];

    this.hazards = [...new Set(
      this.menu
        .filter(doc =>
          doc.level_1_country === this.selectedCountry &&
          doc.level_2_island === this.selectedArea &&
          doc.level_3_site === site
        )
        .map(doc => doc.level_4_hazard)
        .filter(Boolean)
    )];
  }

  onHazardChange(hazard: string): void {
    this.selectedHazard = hazard;
    this.selectedScenario = '';

    this.scenarios = [...new Set(
      this.menu
        .filter(doc =>
          doc.level_1_country === this.selectedCountry &&
          doc.level_2_island === this.selectedArea &&
          doc.level_3_site === this.selectedSite &&
          doc.level_4_hazard === hazard
        )
        .map(doc => doc.level_5_scenario)
        .filter(Boolean)
    )];
  }

  
  // saveSiteSelection(): void {
  //   if (!this.selectedSite || !this.selectedLocation) {
  //     return;
  //   }

  //   this.sidebarService.savedSiteSelection.set({
  //     site: this.selectedSite.site,
  //     location: this.selectedLocation.location,
  //     area: this.selectedArea,
  //   });
  //   console.log('Saved Site Selection:', this.sidebarService.savedSiteSelection());
  //   this.activeOffcanvas.close();
  // }

  // onHazardChange(type: string): void {
  //   this.selectedHazard = this.hazards.find((hazard) => hazard.type === type);
  //   this.selectedScenario = undefined;
  // }

  // onScenarioChange(name: string): void {
  //   this.selectedScenario = this.selectedHazard?.scenario.scenarions.find(
  //     (scenario) => scenario.name === name,
  //   );
  // }

  // saveHazardSelection(): void {
  //   if (!this.selectedHazard || !this.selectedScenario) return;

  //   this.sidebarService.savedHazardSelection.set({
  //     hazard: this.selectedHazard.type,
  //     scenario: this.selectedScenario,
  // //   });
  // }
}
