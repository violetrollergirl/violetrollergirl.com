---
layout: panel-page
title: Rates
#description:
featured_image:
  alt:
  url: images/gallery-originals/red-lingerie-on-white-background.jpg
---

<header>
    <h2 id="rates-and-policies">Rates and <a href="#policies">Policies</a></h2>
    <h3>Customize your order</h3>
</header>
<p>I offer <a href="#rates-add-ons-and-online">social-only or virtual (online)</a>, <a href="#rates-gfe-fs">traditional <abbr title="Girlfriend Experience">GFE</abbr></a>, and <a href="#rates-pro-sub-kinky">pro-submissive/kinky GFE</a> companionship. Rates shown here are for my <a href="{% link about/tech-spec/home-cities/index.md %}">home city</a>. I may offer Cost-of-Living (COL) rate adjustments while <a href="{% link tours/index.html %}">touring</a>; please ask about this when inquiring, and be ready to show me proof of residency during <a href="{% link _faq/screening/screening-process.md %}" title="Learn about {{ site.title }}'s safety screening process.">safety screening</a>.</p>
<p class="button-container">
    <a href="#rates-add-ons-and-online" class="button"><span class="icon fa-solid fa-coffee"></span> Social &amp; Virtual rates</a>
    <a href="#rates-gfe-fs" class="button"><span class="icon fa-solid fa-heart"></span> GFE FS rates</a>
    <a href="#rates-pro-sub-kinky" class="button"><span class="icon fa-solid fa-hands-bound"></span> Pro-sub/kinky GFE rates</a>
</p>
<div class="inner split">
    {% for menu in site.data.fee_schedule %}
    <div>
        <table id="{{ menu.id | slugify | prepend: "rates-" }}">
            <caption>{{ menu.name }}</caption>
            <tbody>
                {% for item in menu.items %}
                <tr id="rate-{{ menu.id | slugify }}-{{ item.name | slugify }}">
                    <th>
                        <a style="color: inherit; border-bottom: none;"
                            href="#rate-{{ menu.id | slugify }}-{{ item.name | slugify }}">{{ item.name }}</a>
                        {% if item.url %}<a href="{{ item.url }}">{{ item.anchor_text | default: "Inquire now" }}</a>
                        {% elsif item.duration_in_hours %}<a href="{% link resources/for-clients/booking-guide/index.md %}#booking-inquiry-prospect-name" class="booking-link"
                            data-booking-inquiry-prospect-preferred-screening-method="{{ item.screening_method }}"
                            data-booking-inquiry-prospect-booking-type="{{ item.booking_type }}"
                            data-booking-inquiry-prospect-service-type="{% if item.service_type %}{{ item.service_type }}{% else %}{% case menu.id %}{% when "pro-sub-kinky" %}pro-sub/kinky GFE services{% else %}GFE services{% endcase %}{% endif %}"
                            data-booking-inquiry-prospect-duration="{{ item.duration_in_hours }}"
                            data-booking-inquiry-prospect-location="{{ item.location }}">Reserve now</a>
                        {% else %}
                        <a href="{% link resources/for-clients/booking-guide/index.md %}#meet-me">Inquire now</a>
                        {% endif %}
                    </th>
                    <td>
                        {{ item.currency_symbol | default: site.booking.rates.currency_symbol }}{{ item.rate }}{{ item.currency | default: site.booking.rates.currency | prepend: " " }}
                        <details name="rate-details">
                            <summary>Details</summary>
                            {{ item.details | markdownify }}
                        </details>
                    </td>
                </tr>
                {% endfor %}
            </tbody>
        </table>
        {% if menu.image %}
        <p><img loading="lazy" src="{{ menu.image.src | relative_url }}" alt="{{ menu.image.alt | xmlescape }}" /></p>
        {% endif %}
    </div>
    {% endfor %}
</div>
<p>My rates for <a href="#incall-availability">incalls</a> and <a href="#outcall-availability">outcalls</a> are the same. An additional incall fee <em>may</em> apply at some of my incall locations or to cover <a href="#hotel-arrangements">hotel arrangements</a>. As transportation costs for outcalls vary greatly, they are also not included in the fee schedule.</p>
<p>Each in-date extension equals my base hourly rate for the booked service (e.g., <a href="#rate-gfe-fs-1-hour">1 hour</a>). Please <a href="{% link contact/index.html %}">inquire</a> about rates for <a href="#links-group-socials-amp-content">content shoots or collaborations</a>, longer multi-day dates, travel to/with you (&ldquo;<acronym title="Train-Me-To-You">TMTY</acronym>/<acronym title="Fly-Me-To-You">FMTY</acronym>&rdquo;) bookings, or ongoing arrangements. I accept numerous <a href="{% link _faq/booking/payment-methods.md %}">payment methods</a>.</p>
<p class="button-container">
    <a href="{% link tours/index.html %}" class="button"><span class="icon fa-solid fa-calendar-check"></span> Check Availability</a>
    <a href="{% link contact/index.html %}" class="button"><span class="icon fa-solid fa-pen-nib"></span> Ready to book?</a>
    <a href="{% link gallery/index.md %}" class="button"><span class="icon fa-solid fa-images"></span> View Gallery</a>
</p>
<div class="inner split">
    <div>
        <h2 id="policies">Policies</h2>
        <img src="{% link images/gallery-originals/at-window-sill-in-panties-looking-at-chicago-skyline.webp %}" alt="" />
    </div>
    <div>
        <h3 id="deposit-policy">Deposit Policy (<a href="{% link _faq/booking/what-is-a-deposit.md %}"><span class="icon fa-solid fa-circle-question"></span> What's a deposit?</a>)</h3>
        {% include policy-deposit.html %}
        <p class="button-container">
            <a href="{% link faq/index.md %}" class="button"><span class="icon fa-solid fa-circle-info"></span> <acronym title="Frequently Asked Questions">FAQ</acronym></a>
            <a href="{% link links/index.md %}" class="button"><span class="icon fa-solid fa-chain"></span> Links</a>
        </p>
    </div>
    <div>
        <h3 id="cancellation-policy">Cancellation Policy</h3>
        {% include policy-cancellation.html %}
    </div>
</div>
<p class="align-center">
    <small>(Please note that I accept patronage for my time and companionship only.)</small>
</p>
{% comment %}
<p class="align-center" style="font-size: xx-small;">
    Respecting my policies shows me that you respect my time, safety, and professionalism, too. There is also one more well-known policy, but I leave it as <a href="{% link colophon/index.md %}" title="If you find and read this semi-secret policy, you can earn a discount off a booking.">a whimsical exercise for the intrepid reader to discover</a>.
</p>
{% endcomment %}
