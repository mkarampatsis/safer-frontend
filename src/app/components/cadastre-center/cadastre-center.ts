import { Component, inject, signal } from '@angular/core';
import { MapViewer } from 'src/app/shared/components/map-viewer/map-viewer';
import { IMap } from 'src/app/shared/interfaces/site.interface';
import { SaferService } from 'src/app/shared/services/safer.service';

@Component({
  imports: [MapViewer],
  selector: 'app-cadastre-center',
  styleUrl: './cadastre-center.css',
  templateUrl: './cadastre-center.html',
})
export class CadastreCenter {
  saferService = inject(SaferService);
  
  readonly map = signal<IMap[]>([]);
  
   ngOnInit() {
    this.saferService.getAllCriticalPoints()
    .subscribe({
      next: (result) => {
        this.map.set(
           result.map(item => ({
              name: item.site + ' ' + item.point,
              coordinates: [item.latitude_WGS84, item.longitude_WGS84]
            }))
        );
      },
      error: (err) => {
        console.log(err);
      },
    });
  }  
}