---
title: Resources for Providers
description: >
  Whether you're a novice sex worker or a veteran, Violet Rollergirl's
  resources for providers are free informational guides for leveling up
  your safety, security, and prosperity during your sex work career. 
featured_image:
  alt:
  url: images/gallery-originals/easy-breezy-beautiful-country-girl.jpg
prev: resources/
last_modified: Tue Dec 30 20:23:18 EST 2025
redirect_from:
  - resources/providers
  - resources/providers/
---

# {{ site.title}}'s Resources for Providers

Thorough, stand-alone articles on money, messaging, and staying private online written for sex workers, by a sex worker.

{% assign pages = "" | split: "," %}
{% assign current_parts = page.url | split: "/" %}
{% assign child_depth = current_parts.size | plus: 1 %}
{% for p in site.pages %}
{% assign p_parts = p.url | split: "/" %}
{% if p.url contains page.url and p.url != page.url and p_parts.size == child_depth %}
{% assign pages = pages | push: p %}
{% endif %}
{% endfor %}

{% include component-card-group.html cards=pages %}

I also offer individualized attention in 1-on-1 [consulting]({% link consulting/index.html %}) sessions at sliding scale rates.

{:.button-container}
{% include link-as-button.md anchor_text="<span class='fa-icon fa-solid fa-scroll'></span> All Resources" url="/resources/" %}
[<span class="fa-icon fa-solid fa-magnifying-glass"></span> Search]({% link search/index.md %}){:.button}
