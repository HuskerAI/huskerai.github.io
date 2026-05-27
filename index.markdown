---
layout: default
title: Home
show_title: false
body_class: page-home
---

<section class="hero hero--compact">
  <div class="hero__canvas" aria-hidden="true">
    <canvas id="node-canvas"></canvas>
  </div>
  <div class="hero__content fade-in-up">
    <div class="hero__logo" aria-hidden="true">
      {% include logo-h.html %}
    </div>
    <h1 class="hero__title">Husker<span class="accent">AI</span></h1>
    <p class="hero__subtitle">University of Nebraska&ndash;Lincoln</p>
    <p class="hero__tagline">A student group for sharing and learning about AI</p>
  </div>
</section>

<section class="home-actions">
  <div class="container">
    <h2 class="home-actions__heading"><span class="arrow arrow--left">&darr;</span> Get Involved <span class="arrow arrow--right">&darr;</span></h2>
    <div class="action-cards">
      <a href="{{ '/events/' | relative_url }}" class="action-card">
        <div class="action-card__icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        </div>
        <h2>View Upcoming Events</h2>
        <p>See what's next &mdash; workshops, talks, and more.</p>
        <span class="action-card__arrow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </span>
      </a>
      <a href="https://go.unl.edu/huskerai-discord" target="_blank" rel="noopener noreferrer" class="action-card action-card--discord">
        <div class="action-card__icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </div>
        <h2>Join Our Discord</h2>
        <p>Connect with the community, get announcements, and ask questions.</p>
        <span class="action-card__arrow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </span>
      </a>
    </div>
  </div>
</section>
