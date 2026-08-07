@extends('layouts.app')

@section('title', 'Naendi — Your All-in-One Place Discovery App')
@section('description', 'Discover and choose the right places in Surabaya with Naendi — the all-in-one place discovery app.')

@section('content')

{{-- ============================================================
     HERO SECTION
============================================================ --}}
<section class="hero" id="hero" aria-labelledby="hero-title">

    {{-- Decorative curved lines --}}
    <img src="{{ asset('images/curvedline/deco1.png') }}"
         alt="" class="hero-deco hero-deco-1" aria-hidden="true">
    <img src="{{ asset('images/curvedline/deco5.png') }}"
         alt="" class="hero-deco hero-deco-2" aria-hidden="true">

    <div class="hero-inner">

        {{-- Text content --}}
        <div class="hero-content">
            <div class="hero-badge">
                <span class="hero-badge-dot" aria-hidden="true"></span>
                {{ __('messages.hero.badge') }}
            </div>

            <h1 class="hero-title" id="hero-title">
                {{ __('messages.hero.title_1') }}
                <span class="accent">{{ __('messages.hero.title_accent') }}</span>
            </h1>

            <p class="hero-subtitle">{{ __('messages.hero.subtitle') }}</p>

            <div class="hero-actions">
                <a href="{{ route('about') }}" class="btn btn-primary" id="hero-cta-about">
                    {{ __('messages.hero.cta_primary') }}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                         stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </a>
                <a href="{{ route('privacy') }}" class="btn btn-secondary" id="hero-cta-privacy">
                    {{ __('messages.hero.cta_secondary') }}
                </a>
            </div>
        </div>

        {{-- Mascot illustration --}}
        <div class="hero-image">
            <img src="{{ asset('images/mascot/mascot-a.png') }}"
                 alt="Naendi mascot — a friendly character representing the app"
                 class="hero-mascot"
                 id="hero-mascot">
        </div>

    </div>
</section>

{{-- ============================================================
     FEATURES SECTION
============================================================ --}}
<section class="section features-section" id="features" aria-labelledby="features-title">

    {{-- Subtle curved line deco --}}
    <div class="section-deco" aria-hidden="true">
        <img src="{{ asset('images/curvedline/deco3.png') }}" alt="" class="section-deco-img">
    </div>

    <div class="container">

        <div class="animate-on-scroll">
            <span class="section-label">{{ __('messages.features.label') }}</span>
            <h2 class="section-title" id="features-title">
                {{ __('messages.features.title') }}<br>
                <span style="color: var(--lime);">{{ __('messages.features.title_accent') }}</span>
            </h2>
            <p class="section-desc">{{ __('messages.features.desc') }}</p>
        </div>

        <div class="features-grid stagger-children">
            @foreach(__('messages.features.cards') as $card)
            <article class="feature-card animate-on-scroll">
                <div class="feature-icon" aria-hidden="true">{{ $card['icon'] }}</div>
                <h3 class="feature-title">{{ $card['title'] }}</h3>
                <p class="feature-desc">{{ $card['desc'] }}</p>
            </article>
            @endforeach
        </div>

    </div>
</section>

{{-- ============================================================
     CTA / DOWNLOAD SECTION
============================================================ --}}
<section class="cta-section" id="download" aria-labelledby="cta-title">

    {{-- Decorative elements --}}
    <img src="{{ asset('images/curvedline/deco4.png') }}"
         alt="" class="cta-deco cta-deco-1" aria-hidden="true">
    <img src="{{ asset('images/curvedline/deco8.png') }}"
         alt="" class="cta-deco cta-deco-2" aria-hidden="true">

    <div class="cta-inner-wrap">

        <div class="animate-on-scroll">
            <span class="section-label" style="color:var(--lime);">
                {{ __('messages.cta.label') }}
            </span>
            <h2 class="cta-title" id="cta-title">
                {{ __('messages.cta.title') }}<br>
                <span class="cta-accent">{{ __('messages.cta.title_accent') }}</span>
            </h2>
            <p class="cta-desc">{{ __('messages.cta.desc') }}</p>

            <div>
                <a href="#" class="btn btn-primary btn-lg" id="app-store-btn"
                   aria-label="{{ __('messages.cta.btn') }}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"
                         aria-hidden="true">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53
                        0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52
                        2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26
                        3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44
                        -1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85
                        -1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    {{ __('messages.cta.btn') }}
                </a>
                <p class="cta-tagline">{{ __('messages.cta.tagline') }}</p>
            </div>
        </div>

        <div class="cta-mascot-wrap animate-on-scroll">
            <img src="{{ asset('images/mascot/mascot-b.png') }}"
                 alt="Naendi mascot"
                 class="cta-mascot"
                 aria-hidden="true">
        </div>

    </div>
</section>

@endsection
