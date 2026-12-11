---
layout: page
title: Events
permalink: /events/
show_title: false
---

{% assign today = 'now' | date: '%Y%m%d' %}
{% assign upcoming_events = "" | split: "" %}
{% assign past_events = "" | split: "" %}

{% for event in site.events %}
  {% assign event_date = event.date | date: '%Y%m%d' %}
  {% if event_date >= today %}
    {% assign upcoming_events = upcoming_events | push: event %}
  {% else %}
    {% assign past_events = past_events | push: event %}
  {% endif %}
{% endfor %}

{% assign upcoming_events = upcoming_events | sort: 'date' %}
{% assign past_events = past_events | sort: 'date' | reverse %}

<section class="events-section">
  <h2>Upcoming Events {% if upcoming_events.size > 0 %}<span class="count">({{ upcoming_events.size }})</span>{% endif %}</h2>

  {% if upcoming_events.size > 0 %}
  <div class="event-list event-list--upcoming">
    {% for event in upcoming_events %}
    <a href="{{ event.url | relative_url }}" class="event-item" style="text-decoration:none; color:inherit;">
      <div class="event-date">
        <span class="event-date__month">{{ event.date | date: "%b" }}</span>
        <span class="event-date__day">{{ event.date | date: "%-d" }}</span>
        <span class="event-date__year">{{ event.date | date: "%Y" }}</span>
      </div>
      <div class="event-info">
        <h3>{{ event.title }}</h3>
        <p>{{ event.description | default: event.excerpt | strip_html | truncate: 120 }}</p>
        <p class="event-meta-line">{% if event.time %}<span class="event-time">&#128336; {{ event.time }}</span>{% endif %}{% if event.location %}<span class="event-location">&#128205; {{ event.location }}</span>{% endif %}{% if event.flyer %}<span class="event-flyer-tag">Flyer</span>{% endif %}</p>
      </div>
    </a>
    {% endfor %}
  </div>
  {% else %}
  <p class="events-empty">No upcoming events scheduled. Check back soon or join our Discord for announcements!</p>
  {% endif %}
</section>

<section class="events-section" style="margin-top: 3rem;">
  <h2>Past Events {% if past_events.size > 0 %}<span class="count">({{ past_events.size }})</span>{% endif %}</h2>

  {% if past_events.size > 0 %}
  <div class="event-list event-list--past">
    {% for event in past_events %}
    <a href="{{ event.url | relative_url }}" class="event-item" style="text-decoration:none; color:inherit;">
      <div class="event-date">
        {{ event.date | date: "%b %-d, %Y" }}
      </div>
      <div class="event-info">
        <h3>{{ event.title }}{% if event.flyer %} <span class="event-flyer-tag">Flyer</span>{% endif %}</h3>
        <p>{{ event.description | default: event.excerpt | strip_html | truncate: 80 }}</p>
      </div>
    </a>
    {% endfor %}
  </div>
  {% else %}
  <p class="events-empty">No past events yet.</p>
  {% endif %}
</section>
