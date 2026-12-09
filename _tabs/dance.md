---
title: Dance
icon: fas fa-music
order: 3
---

<style>
  .dance-video-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin-top: 0;
    align-items: start;
  }

  #main-wrapper .dance-video-card {
    min-width: 0;
    overflow: hidden;
    border: 1px solid #555;
    border-radius: .75rem;
    background: rgba(24, 24, 27, .85);
    color: white;
  }

  #main-wrapper .dance-video-card:hover { border-color: white; }

  #main-wrapper .dance-video-card .shimmer,
  #main-wrapper .dance-video-card .popup {
    display: block;
    margin: 0 !important;
    padding: 0 !important;
    width: 100%;
  }

  .dance-video-trigger {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
  }

  #main-wrapper .dance-video-card img {
    width: 100%;
    height: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    margin: 0;
    display: block;
    border-radius: 0;
  }

  .dance-video-trigger::after {
    content: "\f04b";
    font: var(--fa-font-solid);
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 3.75rem;
    height: 3.75rem;
    display: grid;
    place-items: center;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.65);
    color: #fff;
    font-size: 1.2rem;
  }

  #main-wrapper .dance-video-card p {
    margin: 0;
    padding: 1rem 1.25rem;
    font-weight: 600;
    line-height: 1.5;
  }

  @media (max-width: 768px) {
    .dance-video-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

<div class="dance-video-grid">
  <div class="dance-video-card">
    <button class="dance-video-trigger" type="button" data-video-url="https://www.youtube.com/watch?v=2uGS1ruqipc">
      <img src="https://img.youtube.com/vi/2uGS1ruqipc/hqdefault.jpg" alt="Satanella Pas de Deux at UBC">
    </button>
    <p>Satanella Pas de Deux at UBC</p>
  </div>

  <div class="dance-video-card">
    <button class="dance-video-trigger" type="button" data-video-url="https://www.youtube.com/watch?v=Yv0ex0SMTR0">
      <img src="https://img.youtube.com/vi/Yv0ex0SMTR0/hqdefault.jpg" alt="Practicing some variations">
    </button>
    <p>Practicing some variations</p>
  </div>

  <div class="dance-video-card">
    <button class="dance-video-trigger" type="button" data-video-url="https://www.youtube.com/watch?v=pdTQLushxLI">
      <img src="https://img.youtube.com/vi/pdTQLushxLI/hqdefault.jpg" alt="Contemporary solo for YAGP">
    </button>
    <p>Contemporary solo for YAGP</p>
  </div>

  <div class="dance-video-card">
    <button class="dance-video-trigger" type="button" data-video-url="https://www.youtube.com/watch?v=H8MFB2deUvo">
      <img src="https://img.youtube.com/vi/H8MFB2deUvo/hqdefault.jpg" alt="Variations performed at Helsinki IBC">
    </button>
    <p>Variations performed at Helsinki IBC</p>
  </div>
</div>

<script>
  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.dance-video-trigger').forEach(function(button) {
      button.addEventListener('click', function() {
        const url = button.getAttribute('data-video-url');
        if (url) {
          window.open(url, '_blank', 'noopener,noreferrer');
        }
      });
    });
  });
</script>
