import { Service, signal } from '@angular/core';
import { IHazardInformation, ISelectedSite, ISiteInformation } from '../interfaces/site.interface';

@Service()
export class SidebarService {
  savedSiteSelection = signal<ISelectedSite | null>(null);
  siteInformatiom = signal<ISiteInformation | null>(null);
  hazardInformation = signal<IHazardInformation | null>(null);
}
