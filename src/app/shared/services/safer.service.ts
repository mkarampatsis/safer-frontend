import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { ISaferDropDownMenu } from '../interfaces/safer.interface';

const SAFER_URL = `${environment.apiURL}/api/safer`

@Service()
export class SaferService {
  http: HttpClient = inject(HttpClient);

  getDropDownMenuUser() {
    return this.http.get<ISaferDropDownMenu[]>(SAFER_URL);
  }
  
}
