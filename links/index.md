---
layout: panel-page
title: Links
---

<div class="inner split">
    {% for group in site.data.social_urls %}
    <div class="align-center" id="links-group-{{ group.group_name | slugify }}">
        <h2 id="links-{{ group.group_name | slugify }}">{{ group.group_name }}</h2>
        {% if group.description %}<p>{{ group.description | markdownify }}</p>{% endif %}
        <ul class="icons">
            {% for item in group.items %}{% assign item_url_first_char = item.url | slice: 0, 1 %}
            <li id="links-{{ item.title | slugify }}" class="{{ item.class | join: " " }}">
                {% if item.icon %}
                <a href="{{ item.url }}" title="{{ item.title }}"
                    class="icon fa-2x fa-solid fa-{{ item.icon | downcase }}"
                    {% for attr in item.anchor_attributes %}{{ attr[0] }}="{{ attr[1] }}"{% endfor %}
                    {% unless "/" == item_url_first_char %}target="_blank"{% endunless %}>
                </a>
                {% if item.label %}<div><a class="label icon fa-2x" href="{{ item.url }}">{{ item.label }}</a></div>{% endif %}
                {% elsif item.svg %}
                <a href="{{ item.url }}" title="{{ item.title }}"
                    class="icon fa-2x"
                    {% for attr in item.anchor_attributes %}{{ attr[0] }}="{{ attr[1] }}"{% endfor %}
                    {% unless "/" == item_url_first_char %}target="_blank"{% endunless %}>
                    <img src="{{ site.url }}{{ item.svg | relative_url }}" alt="{{ item.title }}" loading="lazy"{% if item.style %} style="{{ item.style }}"{% endif%} />
                    {% if item.label %}<span class="label">{{ item.label }}</span>{% endif %}
                </a>
                {% endif %}
                {% if item.description %}{{ item.description | markdownify }}{% endif %}
                {% if item.html %}{{ item.html }}{% endif %}
            </li>
            {% endfor %}
        </ul>
    </div>
    {% endfor %}
</div>
