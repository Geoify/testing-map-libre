# MaplibreGl

Refs:

1. https://github.com/maplibre/ngx-maplibre-gl
2. https://docs.maptiler.com/angular/maplibre-gl-js/how-to-use-maplibre-gl-js/
3. Install Dependencies

`npm i -D @maplibre/ngx-maplibre-gl maplibre-gl @types/maplibre-gl @types/geojson`

2. Open the tsconfig.json file and add the following options to the compilerOptions list:

```
"compilerOptions": {
    ...
    "forceConsistentCasingInFileNames": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "strictNullChecks": false,
    "skipLibCheck": true,
    ...
}
```

3. Load the CSS of maplibre-gl. Add this in angular.json:

```
"styles": [
  ...,
  "./node_modules/maplibre-gl/dist/maplibre-gl.css"
],
```

4. (Optional) Add the following code to your styles.css file:

```
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}
```
