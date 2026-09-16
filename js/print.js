/* ===========================================================================
   Renders every slide onto its own fixed 1280x720 page for PDF export.

   Same slide data and same renderer as the live deck — so the PDF can't drift
   from what you present. Differences from the deck, all deliberate:
     - every beat is revealed (a PDF has no "next")
     - no entrance animations
     - no chrome, no skip button
   =========================================================================== */

(function () {
  'use strict';

  var slides = window.DECK.slides.filter(function (s) { return !s.inHomework; });
  var host = document.getElementById('pages');

  slides.forEach(function (s, i) {
    var page = document.createElement('div');
    page.className = 'print-page';

    var stage = document.createElement('div');
    stage.className = 'stage print-stage';

    var slide = document.createElement('div');
    slide.className = window.RENDER.classes(s) + ' is-active';
    slide.innerHTML = window.RENDER.html(s, { currentAct: s.act });

    // A PDF cannot reveal anything — show every beat.
    slide.querySelectorAll('.beat').forEach(function (b) { b.classList.add('is-shown'); });

    // Slide number, so you can find your place against the live deck.
    var num = document.createElement('span');
    num.className = 'print-num';
    num.textContent = (i + 1) + ' / ' + slides.length;
    slide.appendChild(num);

    stage.appendChild(slide);
    page.appendChild(stage);
    host.appendChild(page);
  });

  document.title = 'HackGrid26 — ' + slides.length + ' slides';
  window.__printReady = true;
})();
