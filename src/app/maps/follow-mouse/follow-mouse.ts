import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { GeoJSONSource, GlobeControl, Map, StyleSpecification } from 'maplibre-gl';
import AlidadeSmoothDark from '../../tiles/alidade_smooth_dark.json';

@Component({
  selector: 'app-follow-mouse',
  imports: [],
  templateUrl: './follow-mouse.html',
  styleUrl: './follow-mouse.scss',
})
export class FollowMouse implements AfterViewInit, OnDestroy {
  @ViewChild('map') private mapContainer!: ElementRef<HTMLElement>;

  map: Map | undefined;

  ngAfterViewInit() {
    const map = new Map({
      container: this.mapContainer.nativeElement,
      style: 'https://api.maptiler.com/maps/streets/style.json?key=Ck1x0iIRe6DdLSJhNIwT',
      center: [0, 0],
      zoom: 2,
    });

    map.on('mousemove', (e) => {
      const lngLat = e.lngLat.wrap();
      const pointSource = map.getSource('point') as GeoJSONSource;

      if (pointSource && lngLat.lng && lngLat.lat) {
          pointSource.setData({
              'type': 'Point',
              'coordinates': [lngLat.lng, lngLat.lat]
          });
      }
    });

    map.addControl(new GlobeControl());

    map.on('load', () => {
      map.addSource('point', {
          'type': 'geojson',
          'data': {
              'type': 'Point',
              'coordinates': [0, 0]
          }
      });

      map.addLayer({
          'id': 'point',
          'source': 'point',
          'type': 'symbol',
          'layout': {
              'icon-image': 'airport_15',
              'icon-allow-overlap': true,
              'icon-ignore-placement': true
          },
      });
    });

    this.map = map;
  }

  ngOnDestroy() {
    this.map?.remove();
  }
}
