import { 
  AfterViewInit, 
  Component, 
  ElementRef, 
  OnDestroy, 
  ViewChild, 
  OnChanges, 
  input 
} from '@angular/core';
import { Chart, ChartData, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  imports: [],
  selector: 'app-chart-viewer',
  styleUrl: './chart-viewer.css',
  templateUrl: './chart-viewer.html',
})
export class ChartViewer implements AfterViewInit,OnChanges,OnDestroy {
  data = input<ChartData<'line', number[], string>>({
    labels: [],
    datasets: []
  });

  // @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('chartCanvas') private canvas!: ElementRef<HTMLCanvasElement>;

  // private chart?: Chart<'line', number[], string>;
  private chart?: Chart<'line', number[], string>;

  ngAfterViewInit(): void {
  this.chart = new Chart<'line', number[], string>(
    this.canvas.nativeElement,
    {
      type: 'line',
      data: this.data(),
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    }
  );
}
  
  ngOnChanges(): void {
    if (!this.chart) return;

    this.chart.data = this.data();
    this.chart.update();
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  // private createChart(): void {
  //   this.chart = new Chart(this.chartCanvas.nativeElement, {
  //     type: 'line',
  //     data: {
  //       labels: [
  //         '2022-05-10',
  //         '2022-05-11',
  //         '2022-05-12',
  //         '2022-05-13',
  //         '2022-05-14',
  //         '2022-05-15',
  //         '2022-05-16',
  //         '2022-05-17',
  //       ],
  //       datasets: [
  //         {
  //           label: 'Sales',
  //           data: [467, 576, 572, 79, 92, 574, 573, 576],
  //           borderColor: 'blue',
  //           backgroundColor: 'blue',
  //         },
  //         {
  //           label: 'Profit',
  //           data: [542, 542, 536, 327, 17, 0, 538, 541],
  //           borderColor: 'limegreen',
  //           backgroundColor: 'limegreen',
  //         },
  //       ],
  //     },
  //     options: {
  //       responsive: true,
  //       aspectRatio: 2.5,
  //     },
  //   });
  // }
}
