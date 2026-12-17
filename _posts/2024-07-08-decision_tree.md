---
layout: post
title: "Decision Tree"
description: "a simple description of decision tree"
categories: [AI]
tags: [AI, classification]
redirect_from:
  - /2024/07/08/
---


* Kramdown table of contents
{:toc .toc}

# what is it?
A decision tree is a simple way to make choices in machine learning.
It’s like a tree with branches. Each branch asks a question about your data, like "Is it a school day?" or "Is it cold?" The tree splits data into groups until it gives an answer, like "Wear a jacket" or "Wear a t-shirt."
Decision trees are easy to understand and can be shown as a picture. They work for sorting things (like true/false) or guessing numbers.

# classifier or regressor?
It is better to use it as a classifier. regressor usually is not enough powerfull as its counterpart.

# a usefull guide
if the tree gets too big, it might not work well with new data.
Keeping the tree small helps fix this. People like decision trees because they’re clear and work with all kinds of data.

# better algorythme?
XGBOOST is the updated decision tree. you can read it here [link](https://siavash-aghajani.github.io/blog/2025/03/20/XGBOOST) 

<a class="post-image" href="/assets/images/posts/dt.jpg">
<img loading="lazy" decoding="async" width="1600" height="891" itemprop="image" src="/assets/images/posts/dt.jpg" alt="Kramdown Overview" />
</a>
