---
layout: post
title: "7400 masoneilan positioner"
description: "7400 masoneilan positioner"
categories: [simulation]
tags: [simulation, instrumentation]
redirect_from:
  - /2026/12/18/
---
* Kramdown table of contents
{:toc .toc}

# masoneilan 7400 positioner
<div dir="rtl"> 
شبیه ساز پوزیشنر پنوماتیکی ماسونلاین 7400، بررسی پایلوت دایرکت و ریورس و اسپول بای‌پس
</div>

<iframe
  src="/assets/simulations/masoneilan-7400-control-valve.html"
  style="width:100%; height:950px; border:0;"
  loading="lazy"
  title="Direct Pilot Simulator">
</iframe>

# zero span calibration

<iframe
  id="masoneilan-zero-span"
  src="/assets/simulations/masoneilan-7400-zero-span.html"
  title="Masoneilan 7400 Zero & Span Calibration"
  style="width:100%; height:1100px; border:0;"
  loading="lazy">
</iframe>

<script>
window.addEventListener("message", function(e) {
  const frame = document.getElementById("masoneilan-zero-span");

  if (e.source === frame.contentWindow &&
      e.origin === window.location.origin &&
      e.data?.type === "masoneilan-7400-height") {
    frame.style.height = e.data.height + "px";
  }
});
</script>


# pilot types

## direct

<iframe
  src="/assets/simulations/masoneilan-7400-direct-pilot.html"
  style="width:100%; height:750px; border:0; display:block;"
  scrolling="no"
  loading="lazy"
  onload="
    const frame = this;
    const content = frame.contentDocument.getElementById('mas-pilot-pair');
    const resize = () => {
      frame.style.height = (content.offsetHeight + 4) + 'px';
    };
    resize();
    new ResizeObserver(resize).observe(content);">
</iframe>


## reverse

<iframe
  src="/assets/simulations/masoneilan-7400-reverse-pilot.html"
  style="width:100%; height:750px; border:0; display:block;"
  scrolling="no"
  loading="lazy"
  onload="
    const frame = this;
    const content = frame.contentDocument.getElementById('mas-pilot-pair');
    const resize = () => {
      frame.style.height = (content.offsetHeight + 4) + 'px';
    };
    resize();
    new ResizeObserver(resize).observe(content);">
</iframe>

# bypass spool

<iframe
  src="/assets/simulations/masoneilan-7400-bypass-spool.html"
  style="width:100%; height:clamp(310px, calc(54vw + 135px), 560px); border:0;"
  loading="lazy"
  title="Bypass Spool Simulator">
</iframe>

### کلمات کلیدی مرتبط

- پوزیشنر ماسونلاین 7400
- آموزش ابزار دقیق
- تعمیرات پوزیشنر پنوماتیکی
- Masoneilan 7400 Positioner
- Direct and Reverse Action
- Pilot Valve
- Bypass Spool
- Pneumatic Valve Positioner
- Control Valve Simulator
