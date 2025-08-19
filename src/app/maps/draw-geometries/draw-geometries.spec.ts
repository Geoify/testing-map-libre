import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrawGeometriesComponent } from './draw-geometries';

describe('Map', () => {
  let component: DrawGeometriesComponent;
  let fixture: ComponentFixture<DrawGeometriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrawGeometriesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DrawGeometriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
