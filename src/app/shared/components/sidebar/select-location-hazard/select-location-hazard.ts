import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { NgbActiveOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { ModalService } from 'src/app/shared/services/modal.service';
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

  ngOnInit(){
    this.loading = true;
    this.saferService.getDropDownMenuUser()
      .subscribe({
        next: result => {
          this.menu = result;
          this.countries = [...new Set(
            result.map(doc => doc.level_1_country).filter(Boolean)
          )];
          this.initFormValues();
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: err => {
          console.log(err)
          this.loading = false;
          this.cdr.markForCheck();
        },
      });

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

  onScenarioChange(scenario: string){
    this.selectedScenario = scenario
  }

  
  saveSiteSelection(): void {
    if (!this.selectedScenario) {
      return;
    }

    this.sidebarService.savedSiteSelection.set({
      country: this.selectedCountry,
      area: this.selectedArea,
      site: this.selectedSite,
      hazard: this.selectedHazard,
      scenario: this.selectedScenario
    });

    this.saferService.getSiteInformatiom(this.selectedCountry, this.selectedSite)
      .subscribe({
        next: result =>{
          const [latitude, longitude] = result.map.coordinates;
          this.sidebarService.siteInformatiom.set({
            country: result.country,
            site: result.site,
            natural_environment: result.natural_environment,
            historical_periods: result.historical_periods,
            type_of_monument: result.historical_periods,
            site_description: result.site_description,
            image: result.image,
            map: {
              name: result.map.name,
              coordinates: [latitude, longitude]
            }
          })
          console.log(this.sidebarService.siteInformatiom())
        },
        error: err => {
          console.log(err)
          this.loading = false;
        },
      })

    this.saferService.getHazardInformatiom(this.selectedSite, this.selectedHazard)
      .subscribe({
        next: result =>{
          this.sidebarService.hazardInformation.set({
            site: result.site,
            hazard: result.hazard,
            hazard_information: result.hazard_information
          })
        },
        error: err => {
          console.log(err)
          this.loading = false;
        },
      })

    this.activeOffcanvas.close();
  }

  initFormValues(){
    const saved = this.sidebarService.savedSiteSelection();
    if (!saved) return;

    this.onCountryChange(saved.country);
    this.selectedArea = saved.area;

    this.onAreaChange(saved.area);
    this.selectedSite = saved.site;

    this.onSiteChange(saved.site);
    this.selectedHazard = saved.hazard;

    this.onHazardChange(saved.hazard);
    this.selectedScenario = saved.scenario;
  }
}
