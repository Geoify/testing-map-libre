import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { Map, StyleSpecification } from 'maplibre-gl';
import AlidadeSmoothDark from '../../tiles/alidade_smooth_dark.json';
import { MaplibreTerradrawControl } from '@watergis/maplibre-gl-terradraw';

@Component({
  selector: 'app-draw-geometries',
  imports: [],
  templateUrl: './draw-geometries.html',
  styleUrl: './draw-geometries.scss',
})
export class DrawGeometriesComponent implements AfterViewInit, OnDestroy {
  @ViewChild('map') private mapContainer!: ElementRef<HTMLElement>;

  map: Map | undefined;

  ngAfterViewInit() {
    // const initialStat2e = { lng: 139.753, lat: 35.6844, zoom: 14 };
    const initialState = { lng: -122.486052, lat: 37.830348, zoom: 14 };

    this.map = new Map({
      container: this.mapContainer.nativeElement,
      style: AlidadeSmoothDark as StyleSpecification,
      center: [initialState.lng, initialState.lat],
      zoom: initialState.zoom,
    });

    this.map.on('load', () => {
      const draw = new MaplibreTerradrawControl({
        modes: [
          'render', //  comment this to always show drawing tool
          'point',
          'linestring',
          'polygon',
          'rectangle',
          'circle',
          'freehand',
          'angled-rectangle',
          'sensor',
          'sector',
          'select',
          'delete-selection',
          'delete',
          'download',
        ],
        open: true, // Optionally open the control panel by default
      });

      this.map.addControl(draw, 'bottom-left');
    });
  }

  ngOnDestroy() {
    this.map?.remove();
  }
}
