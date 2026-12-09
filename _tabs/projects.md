---
title: Projects
icon: fas fa-book-open
order: 2
permalink: /projects/
description: "Andrew's projects, research, and publications."
toc: true
---

<style>
  .project-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
  @media (max-width: 700px) { .project-grid { grid-template-columns: 1fr; } }
  .project-grid .project-link {
    display: flex; flex-direction: column; justify-content: flex-end;
    min-height: 340px; padding: 1.4rem;
    border: 1px solid var(--main-border-color); border-radius: 0.75rem;
    background-color: #000;
    background-image: linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.65) 45%, #000 95%), var(--project-image);
    background-position: center; background-size: cover;
    color: #fff !important; text-decoration: none; box-shadow: none !important;
    overflow: hidden;
  }
  #main-wrapper .content .project-grid a.project-link,
  #main-wrapper .content .project-grid a.project-link:visited {
    color: #fff !important;
    border-bottom-color: var(--main-border-color) !important;
  }
  #main-wrapper .content .project-grid a.project-link:hover,
  #main-wrapper .content .project-grid a.project-link:focus-visible {
    border-color: #fff !important;
    color: #fff !important;
  }
  #main-wrapper .content .project-grid a.project-link * { color: #fff !important; }
  .project-grid .project-link:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }
  .project-grid .project-link strong { display: block; margin-bottom: 0.75rem; color: #fff; font-size: 1.2rem; }
  .project-link.tree-project { --project-image: url("{{ '/assets/img/projects/belle-haven-cover.png' | relative_url }}"); }
  .project-link.wildlife-project { --project-image: url("{{ '/assets/img/gallery/coastal-flower.jpg' | relative_url }}"); }
  .project-link.hadly-project {
    --project-image: url("{{ '/assets/img/projects/hadly-cover.jpg' | relative_url }}");
    background-position: center, center bottom;
    background-size: cover, 100% auto;
    background-repeat: no-repeat;
  }
</style>

<div class="project-grid">
  <a class="project-link tree-project" href="{{ '/projects/belle-haven-tree-planting/' | relative_url }}">
    <strong>Belle Haven Tree Planting Prioritization</strong>
    A spatial tool developed with Sofia Martinez to identify planting opportunities near bus stops, crosswalks, and other community destinations.
  </a>
  <a class="project-link hadly-project" href="{{ '/projects/hadly-lab-research/' | relative_url }}">
    <strong>Hadly Lab Research Internship</strong>
    Field and laboratory research combining morphological analysis of Ephydra gracilis, statistical work in R, and genetic methods.
  </a>
  <a class="project-link wildlife-project" href="{{ '/projects/stanford-wildlife/' | relative_url }}">
    <strong>Stanford Wildlife Map</strong>
    Planned: an interactive guide to campus biodiversity, with iNaturalist observations, taxonomic and date filters, and clickable campus areas.
  </a>
</div>

<!-- Add a project using this structure:
### Project title
Organization or collaborators | Year

Describe the question, your contribution, and the outcome.

[View project](https://example.com)
-->


<!-- Add a publication using this structure:
### Publication title
Authors. Journal or publisher, year.

A short description of the work.

[Read publication](https://example.com)
-->
