import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGeoJSONLineComponent } from './add-geojson-line';

describe('Map', () => {
  let component: AddGeoJSONLineComponent;
  let fixture: ComponentFixture<AddGeoJSONLineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddGeoJSONLineComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddGeoJSONLineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
