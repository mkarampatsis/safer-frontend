import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { ISaferDropDownMenu } from '../interfaces/safer.interface';
import { ICriticalPoints, IHazardInformation, ISiteInformation } from '../interfaces/site.interface';

const SAFER_URL = `${environment.apiURL}/api/safer`

@Service()
export class SaferService {
  http: HttpClient = inject(HttpClient);

  getDropDownMenuUser() {
    return this.http.get<ISaferDropDownMenu[]>(`${SAFER_URL}/menu`);
  }

  getAllSiteInformatiom(){
    return this.http.get<ISiteInformation[]>(`${SAFER_URL}/site`)
  }

  getSiteInformatiom(country:string, site:string){
    return this.http.get<ISiteInformation>(`${SAFER_URL}/country/${country}/site/${site}`)
  }

  getHazardInformatiom(site:string, hazard:string){
    return this.http.get<IHazardInformation>(`${SAFER_URL}/site/${site}/hazard/${hazard}`)
  }

  getAllCriticalPoints(){
    return this.http.get<ICriticalPoints[]>(`${SAFER_URL}/critical-points`)
  }
  
}
