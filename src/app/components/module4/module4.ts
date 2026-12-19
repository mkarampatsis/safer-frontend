import { Component, ChangeDetectionStrategy } from '@angular/core';
import { GeotiffViewer } from 'src/app/shared/components/geotiff-viewer/geotiff-viewer';

@Component({
  selector: 'app-module4',
  imports: [GeotiffViewer],
  templateUrl: './module4.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './module4.css',
})
export class Module4 {}
