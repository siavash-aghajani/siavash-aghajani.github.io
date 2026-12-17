---
layout: post
title: "plot a sin function in labview"
description: "plotting a sin function with high resolution"
categories: [labview]
tags: [labview]
redirect_from:
  - /2023/07/24/
---


# final project

This is [a link](https://github.com/siavash-aghajani/sin_labview) exe and project file.
<a class="post-image" href="/assets/images/posts/sin_front.png">
<img loading="lazy" decoding="async" width="803" height="388" itemprop="image" src="/assets/images/posts/sin_front.png" alt="Kramdown Overview" />
</a>
<a class="post-image" href="/assets/images/posts/sin_back.png">
<img loading="lazy" decoding="async" width="798" height="479" itemprop="image" src="/assets/images/posts/sin_back.png" alt="Kramdown Overview" />
</a>
# details
* 'I' in for loop produces x for sin(x).
  * multiplying 'I' in a low double number gives us a high-resolution plot.(think why?[^1]) 
* sin in labview uses radian, so I changed it to degree.
* delay in for loop would help us to see the plot.

  [^1]: because the step for x would be smaller, so we have more x (and y) in a specific area.


