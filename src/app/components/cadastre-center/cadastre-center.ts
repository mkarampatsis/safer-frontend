import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MapViewer } from 'src/app/shared/components/map-viewer/map-viewer';
import { ICriticalPoints, IMap } from 'src/app/shared/interfaces/site.interface';
import { SaferService } from 'src/app/shared/services/safer.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface IPoint {
  site: string;
  point: string;
}

@Component({
  imports: [MapViewer, ReactiveFormsModule],
  selector: 'app-cadastre-center',
  styleUrl: './cadastre-center.css',
  templateUrl: './cadastre-center.html',
})
export class CadastreCenter {
  saferService = inject(SaferService);
  private destroyRef = inject(DestroyRef);

  criticalPoints: ICriticalPoints[] = [];
  selectedCriticalPoints: ICriticalPoints[] = [];
  points: IPoint[] = [];
  readonly mapPoints = signal<IMap[]>([]);
  
  form = new FormGroup({
    points: new FormArray<FormControl<boolean>>([])
  })

  get pointsArray(): FormArray<FormControl<boolean>> {
    return this.form.controls.points;
  }

  ngOnInit() {
    this.saferService.getAllCriticalPoints()
    .subscribe({
      next: (result) => {
        this.criticalPoints = result;
        this.mapPoints.set(
           result.map(item => ({
              name: item.site + ' ' + item.point,
              coordinates: [item.latitude_WGS84, item.longitude_WGS84]
            }))
        );
        this.initializePoints(result);
      },
      error: (err) => {
        console.log(err);
      },
    });

    this.form.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.showCriticalPoint());

    // Load your critical points here.
  }  

  initializePoints(points: IPoint[]): void {
    this.points = points;

    this.form.setControl(
      'points',
      new FormArray(
        points.map(() => new FormControl(false, { nonNullable: true }))
      ),
      { emitEvent: false }
    );
  }

  get allSelected(): boolean {
    return this.pointsArray.length > 0 &&
      this.pointsArray.controls.every(control => control.value);
  }

  get partiallySelected(): boolean {
    return this.pointsArray.controls.some(control => control.value) &&
      !this.allSelected;
  }

  toggleAll(checked: boolean): void {
    this.pointsArray.controls.forEach(control => {
      control.setValue(checked, { emitEvent: false });
    });

    this.pointsArray.updateValueAndValidity();
  }

  showCriticalPoint(): void {
    this.selectedCriticalPoints = this.criticalPoints
      .filter((_, index) => this.pointsArray.at(index).value)
      
    this.mapPoints.set(
      this.criticalPoints
      .filter((_, index) => this.pointsArray.at(index).value)
      .map(item =>  ({
        name: item.site + ' ' + item.point,
        coordinates: [item.latitude_WGS84, item.longitude_WGS84]
      }))
    );
  }
}