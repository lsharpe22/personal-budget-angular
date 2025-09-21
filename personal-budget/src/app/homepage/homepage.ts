import {
  Component,
  OnInit,
  AfterViewInit,
  inject,
  PLATFORM_ID
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import {
  Chart,
  ArcElement,
  Tooltip,
  Legend,
  Title,
  PieController
} from 'chart.js';
import { Article } from '../article/article';
import { Breadcrumbs } from '../breadcrumbs/breadcrumbs';

Chart.register(PieController, ArcElement, Tooltip, Legend, Title);

@Component({
  selector: 'pb-homepage',
  standalone: true,
  templateUrl: './homepage.html',
  styleUrls: ['./homepage.scss'],
  imports: [Article, Breadcrumbs]
})
export class Homepage implements OnInit, AfterViewInit {
  private platformId = inject(PLATFORM_ID);
  private chart?: Chart;
  private dataLoaded = false;
  private viewReady = false;

  public dataSource = {
    datasets: [
      {
        data: [] as number[],
        backgroundColor: [
          '#ffcd56',
          '#ff6384',
          '#36a2eb',
          '#fd6b19',
          '#4bc0c0',
          '#9966ff',
          '#ff9f40'
        ]
      }
    ],
    labels: [] as string[]
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {
    this.http.get('http://localhost:3000/budget').subscribe((res: any) => {
      if (!res?.myBudget) return;

      for (let item of res.myBudget) {
        this.dataSource.datasets[0].data.push(item.budget);
        this.dataSource.labels.push(item.title);
      }

      this.dataLoaded = true;
      this.tryCreateChart();
    });
    this.viewReady = true;
    this.tryCreateChart();
  }

  private tryCreateChart() {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.dataLoaded || !this.viewReady) return;

    const canvas = document.getElementById('myChart') as HTMLCanvasElement | null;
    if (!canvas) {
      console.warn('Canvas not found yet—retrying...');
      setTimeout(() => this.tryCreateChart(), 100); // Retry after delay
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('Unable to get 2D context');
      return;
    }

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart(ctx, {
      type: 'pie',
      data: this.dataSource,
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Budget Breakdown'
          }
        }
      }
    });
  }
}
