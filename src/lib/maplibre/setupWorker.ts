import { setWorkerUrl } from "maplibre-gl";

// MapLibre GL JS 6 finds its worker next to its own module, which no longer
// holds once webpack has bundled it: the build passes, but the worker 404s and
// no tile is ever drawn. Import this from every component that renders a Map.
setWorkerUrl(
  new URL(
    "maplibre-gl/dist/maplibre-gl-worker.mjs",
    import.meta.url
  ).toString()
);
