import { Component, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import * as d3 from 'd3';
import { Subscription } from 'rxjs';
import { DataService } from '../services/data';

@Component({
  selector: 'pb-d3-chart',
  template: `<div #d3Container></div>`,
  styles: [':host { display:block; }']
})
export class D3ChartComponent implements AfterViewInit, OnDestroy {
  @ViewChild('d3Container', { static: true }) container!: ElementRef;
  private sub?: Subscription;
  private svg?: d3.Selection<SVGSVGElement, unknown, null, undefined>;

  constructor(private dataService: DataService) {}

  ngAfterViewInit() {
    this.svg = d3.select(this.container.nativeElement)
      .append('svg')
      .attr('width', 400)
      .attr('height', 300);

    this.sub = this.dataService.getBudget().subscribe((res: any) => {
      const dataset = (res?.myBudget ?? []).map((x: any) => x.budget);
      this.drawBars(dataset);
    });
  }

  private drawBars(data: number[]) {
    if (!this.svg) return;
    this.svg.selectAll('*').remove(); // clear

    const w = 400, h = 300;
    const x = d3.scaleBand().domain(data.map((d,i)=>i.toString())).range([0,w]).padding(0.1);
    const y = d3.scaleLinear().domain([0, d3.max(data) ?? 0]).range([h, 0]);

    this.svg.append('g')
      .selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('x', (_, i) => x(i.toString())!)
      .attr('y', d => y(d))
      .attr('width', d => x.bandwidth())
      .attr('height', d => h - y(d));
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }
}
