import { Component } from '@angular/core';
import { MapViewer } from 'src/app/shared/components/map-viewer/map-viewer';
import { IMap } from 'src/app/shared/interfaces/site.interface';

@Component({
  imports: [MapViewer],
  selector: 'app-cadastre-center',
  styleUrl: './cadastre-center.css',
  templateUrl: './cadastre-center.html',
})
export class CadastreCenter {
  
  locations:IMap[] = [
    { name: 'Frikes, Ithaca Point 1', coordinates: [38.45931, 20.664652] },
    { name: 'Frikes, Ithaca', coordinates: [38.4542, 20.6833] },
    { name: 'Kioni, Ithaca', coordinates: [38.4569, 20.6667] },
    { name: 'Polignano a Mare, Italy', coordinates: [40.9949, 17.2226] },
  ];
}

// Frikes,P1,208812.5,4261762.5,38.45931,20.664652,0.83,15,
// Frikes,P2,208767.5,4261727.5,38.458981,20.664151,0.59,26,
// Frikes,P3,208737.5,4261797.5,38.459601,20.663779,0.61,28,
// Frikes,P4,208912.5,4261927.5,38.460827,20.665728,1.65,85,
// Frikes,P5,208912.5,4261807.5,38.459748,20.665777,1.38,76,
// Frikes,P6,208812.5,4261887.5,38.460435,20.6646,1.03,18,
// Kioni,P1,211098,4260461,38.448343,20.691339,0.25,65,
// Kioni,P2,211082,4260477,38.448482,20.691149,0.23,64,
// Kioni,P3,211050,4260541,38.449047,20.690757,0.11,49,
// Kioni,P4,211018,4260573,38.449325,20.690377,0.08,34,
// Kioni,P5,211002,4260605,38.449607,20.690181,0.01,2,