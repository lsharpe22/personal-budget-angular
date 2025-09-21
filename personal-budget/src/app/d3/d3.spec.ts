import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D3 } from './d3';

describe('D3', () => {
  let component: D3;
  let fixture: ComponentFixture<D3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [D3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(D3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
