---
layout: page
title: Stanford Wildlife Map
permalink: /projects/stanford-wildlife/
description: "A planned interactive map of Stanford wildlife and iNaturalist observations."
toc: false
---

<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<link rel="stylesheet" href="{{ '/assets/css/wildlife-map.css' | relative_url }}?v=map-controls-2">

<div id="wildlife-app" data-observations-url="{{ '/assets/data/stanford-observations.json' | relative_url }}" data-areas-url="{{ '/assets/data/stanford-areas.geojson' | relative_url }}">
  <form id="wildlife-filters" class="wildlife-filters">
    <label>Clade<select name="clade"><option value="">All groups</option><option>Mammalia</option><option>Aves</option><option>Actinopterygii</option><option>Reptilia</option><option>Amphibia</option><option>Insecta</option><option>Arachnida</option><option>Mollusca</option><option>Plantae</option><option>Fungi</option></select></label>
    <label>Native status<select name="status"><option value="">All statuses</option><option value="endemic">Endemic</option><option value="native">Native</option><option value="introduced">Introduced</option></select></label>
    <label>From<input type="date" name="from"></label>
    <label>Through<input type="date" name="to"></label>
    <button type="reset">Reset filters</button>
  </form>
  <p id="wildlife-status" role="status" aria-live="polite">Preparing map…</p>
  <div class="wildlife-workspace">
  <div class="wildlife-map-column">
    <div id="wildlife-map" aria-label="Interactive Stanford wildlife map"></div>
  </div>
    <aside class="wildlife-details">
      <h2 id="wildlife-area-title">Main campus</h2>
      <p id="wildlife-area-notes">Select a campus area for its observations. Natural-history notes will be added here.</p>
      <div id="wildlife-stats" class="wildlife-stats" aria-live="polite"></div>
      <h3>Selected observation</h3>
      <div id="wildlife-selected" aria-live="polite">Click an observation marker to see its details.</div>
    </aside>
  </div>
</div>

<script defer src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script defer src="{{ '/assets/js/wildlife-map.js' | relative_url }}?v=map-controls-2"></script>

<!--

An interactive map for exploring Stanford's biodiversity through my iNaturalist observations. The goal is to connect sightings with the places and habitats where they occur.

## Planned features

- An observation layer linked to my iNaturalist account.
- Filters by taxonomic group or clade and observation date.
- Clickable campus areas that show observations within their boundaries.
- Observation details including photographs, common and scientific names, dates, and links to the original records.
- Area summaries with observation counts, species counts, and habitat notes.

## Proposed approach

Use Leaflet for the map, GeoJSON polygons for campus areas, and public iNaturalist observation data. Selecting an area would highlight its boundary and update an adjacent results panel. Selecting an observation would open its details and highlight its location.

Start with a cached observation dataset so the page loads reliably on GitHub Pages. Refresh that dataset through a GitHub Actions workflow, preserving photo attribution, licensing, and any obscured coordinates supplied by iNaturalist.

The map is not yet implemented. The current project-card image is a temporary nature photograph, not a Stanford observation layer.

[My iNaturalist observations](https://www.inaturalist.org/people/9685036)

[Back to Projects]({{ '/projects/' | relative_url }})
-->
