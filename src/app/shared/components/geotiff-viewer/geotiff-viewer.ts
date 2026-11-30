import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, signal } from '@angular/core';

import Map from 'ol/Map.js';
import View from 'ol/View.js';
import TileLayer from 'ol/layer/Tile.js';
import WebGLTileLayer from 'ol/layer/WebGLTile.js';
import GeoTIFFSource from 'ol/source/GeoTIFF.js';
import OSM from 'ol/source/OSM.js';
import { fromLonLat } from 'ol/proj.js';

@Component({
  imports: [],
  selector: 'app-geotiff-viewer',
  styleUrl: './geotiff-viewer.css',
  templateUrl: './geotiff-viewer.html',
})
export class GeotiffViewer implements AfterViewInit, OnDestroy {
  @ViewChild('mapHost', { static: true })
  private mapHost!: ElementRef<HTMLDivElement>;

  readonly loading = signal(true);
  readonly error = signal('');

  private map?: Map;

  async ngAfterViewInit() {
    try {
      const raster = new GeoTIFFSource({
        sources: [{ url: 'assets/getotiff/depth_max_29112026_03.Terrain.final_dem_01_copy.tif' }],
        normalize: false,
      });

      this.map = new Map({
        target: this.mapHost.nativeElement,
        layers: [
          new TileLayer({ source: new OSM() }), // OSM
          new WebGLTileLayer({ source: raster }), // GeoTIFF
        ],
        view: new View({
          center: fromLonLat([18.4, 40.0]),
          zoom: 12,
        }),
      });

      // Use the raster's own projection and extent to frame the data.
      const rasterView = await raster.getView();
      this.map.setView(new View(rasterView));
      this.map.getView().fit(rasterView.extent!, { padding: [30, 30, 30, 30] });
      this.loading.set(false);
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Could not load GeoTIFF');
      this.loading.set(false);
    }
  }

  ngOnDestroy() {
    this.map?.setTarget(undefined);
  }
}
