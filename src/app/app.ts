import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { DrawGeometriesComponent } from './maps/draw-geometries/draw-geometries';
import { TimeSliderComponent } from './maps/time-slider/time-slider';
import { AddGeoJSONLineComponent } from './maps/add-geojson-line/add-geojson-line';
import { AddGeoJSONPolygonComponent } from './maps/add-geojson-polygon/add-geojson-polygon';
import { FollowMouse } from "./maps/follow-mouse/follow-mouse";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    DrawGeometriesComponent,
    TimeSliderComponent,
    AddGeoJSONLineComponent,
    AddGeoJSONPolygonComponent,
    FollowMouse
],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('maplibre-gl');
}
