---
title: Resources for Clients
description: >
    From booking to payment, Violet Rollergirl's resources for clients
    are a series of articles that help you stay safe and have fun with
    your favorite sex workers.
featured_image:
  alt:
  url: images/gallery-originals/hello-kitty-panties.jpg
prev: resources/
next: resources/for-clients/booking-guide
redirect_from:
  - /resources/clients
  - /resources/clients/
---

# {{ site.title}}'s Resources for Clients

This page lists resources I've created to help clients. I also highly recommend the [Good Client Guide](https://goodclientguide.com/){:target="_blank"} and the [Satisfaction Project](https://www.satisfactionproject.com/){:target="_blank"}, two excellent client education websites.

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

{:.button-container}
{% include link-as-button.md anchor_text="<span class='fa-icon fa-solid fa-scroll'></span> All Resources" url="/resources/" %}
[<span class="fa-icon fa-solid fa-magnifying-glass"></span> Search]({% link search/index.md %}){:.button}
