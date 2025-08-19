import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  LegacyFilterSpecification,
  Map,
  StyleSpecification,
} from 'maplibre-gl';
import AlidadeSmoothDark from '../../tiles/alidade_smooth_dark.json';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-time-slider',
  imports: [],
  templateUrl: './time-slider.html',
  styleUrl: './time-slider.scss',
})
export class TimeSliderComponent implements AfterViewInit, OnDestroy {
  @ViewChild('map') private mapContainer!: ElementRef<HTMLElement>;
  @ViewChild('slider') private sliderElem!: ElementRef<HTMLElement>;
  @ViewChild('month') private monthElem!: ElementRef<HTMLElement>;

  map: Map | undefined;

  months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  constructor(private http: HttpClient) {}

  moveFeature() {}

  filterBy(month: number): void {
    const filters = ['==', 'month', month] as LegacyFilterSpecification;
    this.map.setFilter('earthquake-circles', filters);
    this.map.setFilter('earthquake-labels', filters);

    // Set the label to the month
    this.monthElem.nativeElement.textContent = this.months[month];
  }

  ngAfterViewInit() {
    this.map = new Map({
      container: this.mapContainer.nativeElement,
      style: AlidadeSmoothDark as StyleSpecification,
      center: [31.4606, 20.7927],
      zoom: 0.5,
    });

    this.map.on('load', () => {
      this.http
        .get(
          'https://maplibre.org/maplibre-gl-js/docs/assets/significant-earthquakes-2015.geojson'
        )
        .subscribe((data: any) => {
          // Create a month property value based on time
          // used to filter against.
          data.features = data.features.map((d: any) => {
            d.properties.month = new Date(d.properties.time).getMonth();
            return d;
          });

          this.map.addSource('earthquakes', {
            type: 'geojson',
            data,
          });

          this.map.addLayer({
            id: 'earthquake-circles',
            type: 'circle',
            source: 'earthquakes',
            paint: {
              'circle-color': [
                'interpolate',
                ['linear'],
                ['get', 'mag'],
                6,
                '#FCA107',
                8,
                '#7F3121',
              ],
              'circle-opacity': 0.75,
              'circle-radius': [
                'interpolate',
                ['linear'],
                ['get', 'mag'],
                6,
                20,
                8,
                40,
              ],
            },
          });

          this.map.addLayer({
            id: 'earthquake-labels',
            type: 'symbol',
            source: 'earthquakes',
            layout: {
              'text-field': ['concat', ['to-string', ['get', 'mag']], 'm'],
              'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
              'text-size': 12,
            },
            paint: {
              'text-color': 'rgba(0,0,0,0.5)',
            },
          });

          // Set filter to first month of the year
          // 0 = January
          this.filterBy(0);

          this.sliderElem.nativeElement.addEventListener('input', (e) => {
            const month = parseInt((e.target as HTMLInputElement).value, 10);
            this.filterBy(month);
          });
        });
    });
  }

  ngOnDestroy() {
    this.map?.remove();
  }
}
