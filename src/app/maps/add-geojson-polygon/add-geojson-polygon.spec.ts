import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGeoJSONPolygonComponent } from './add-geojson-polygon';

describe('Map', () => {
  let component: AddGeoJSONPolygonComponent;
  let fixture: ComponentFixture<AddGeoJSONPolygonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddGeoJSONPolygonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddGeoJSONPolygonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
