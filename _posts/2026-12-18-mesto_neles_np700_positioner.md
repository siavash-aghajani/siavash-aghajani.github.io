---
layout: post
title: "mesto neles np700 positioner"
description: "mesto neles np700 positioner"
categories: [simulation]
tags: [simulation, instrumentation]
redirect_from:
  - /2026/12/18/
---
* Kramdown table of contents
{:toc .toc}

# mesto neles np700  positioner
<div dir="rtl"> 
 شبیه‌ساز تعاملی پوزیشنر پنوماتیکی Metso Neles NP700، فشار ورودی را از ۳ تا ۱۵ psi تغییر دهید و عملکرد ولو گلاب را در حالت‌های Direct و Reverse ببینید.
</div>

<iframe
  src="/assets/simulations/metso-neles-np700-globe-valve.html"
  title="Metso Neles NP700 Globe Valve Simulator"
  width="100%"
  height="900"
  loading="lazy"
  style="display: block; border: 0;">

</iframe>

<script>
(() => {
  const frame = document.getElementById('neles-simulator');

  frame.addEventListener('load', () => {
    const doc = frame.contentDocument;
    const simulator = doc?.getElementById('codex-visualization');
    if (!simulator) return;

    const fit = () => {
      const contentHeight = parseFloat(simulator.style.height);
      if (!Number.isFinite(contentHeight) || contentHeight <= 0) return;

      const body = frame.contentWindow.getComputedStyle(doc.body);
      const padding = parseFloat(body.paddingTop) + parseFloat(body.paddingBottom);
      frame.height = String(Math.ceil(contentHeight + padding));
    };

    new ResizeObserver(fit).observe(simulator);
    fit();
  });
})();
</script>

کلمات کلیدی فارسی

- پوزیشنر پنوماتیکی مستو نلس NP700
- آموزش عملکرد پوزیشنر ولو گلاب
- شبیه‌ساز ولو گلاب با سیگنال ۳ تا ۱۵ psi
- عملکرد دایرکت و ریورس پوزیشنر
- نحوه کار اسپول پوزیشنر پنوماتیکی
- مسیر ساپلای و اگزاست پوزیشنر
- رابطه فشار ورودی و درصد بازشدگی ولو

کلمات کلیدی انگلیسی

- Metso Neles NP700 positioner simulator
- Pneumatic valve positioner working principle
- Globe valve actuator simulation
- Direct and reverse acting valve positioner
- Neles NP700 changeover piece
- 3–15 psi pneumatic control signal
