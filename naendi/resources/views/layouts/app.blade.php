<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="@yield('description', 'Naendi — Your all-in-one place discovery and decision-making app for Surabaya.')">
    <meta name="theme-color" content="#032C1C">
    <title>@yield('title', 'Naendi — Your All-in-One Place Discovery App')</title>

    {{-- Fonts --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

    {{-- Favicon --}}
    <link rel="icon" type="image/png" href="{{ asset('images/logo/logo-square-dark.png') }}">

    {{-- Main CSS --}}
    <link rel="stylesheet" href="{{ asset('css/app.css') }}">

    {{-- Dark mode init — MUST be inline before body renders to prevent flash --}}
    <script>
        (function () {
            var s = localStorage.getItem('naendi-theme');
            var p = window.matchMedia('(prefers-color-scheme: dark)').matches;
            if (s === 'dark' || (!s && p)) {
                document.documentElement.classList.add('dark');
            }
        }());
    </script>

    @stack('head')
</head>
<body>

{{-- ======================================================
     NAVBAR
====================================================== --}}
<nav class="navbar" id="navbar" role="navigation" aria-label="Main navigation">
    <div class="container">
        <div class="navbar-inner">

            {{-- Logo --}}
            <a href="{{ route('home') }}" class="navbar-logo" aria-label="Naendi Home">
                <img src="{{ asset('images/logo/logo-text-light.png') }}"
                     alt="Naendi"
                     class="logo-light"
                     id="logo-light">
                <img src="{{ asset('images/logo/logo-text-dark.png') }}"
                     alt="Naendi"
                     class="logo-dark"
                     id="logo-dark"
                     style="display:none;">
            </a>

            {{-- Desktop nav links --}}
            <ul class="navbar-nav" role="list">
                <li><a href="{{ route('home') }}"
                       class="{{ request()->routeIs('home') ? 'active' : '' }}"
                       aria-current="{{ request()->routeIs('home') ? 'page' : 'false' }}">
                    {{ __('messages.nav.home') }}
                </a></li>
                <li><a href="{{ route('about') }}"
                       class="{{ request()->routeIs('about') ? 'active' : '' }}"
                       aria-current="{{ request()->routeIs('about') ? 'page' : 'false' }}">
                    {{ __('messages.nav.about') }}
                </a></li>
                <li><a href="{{ route('privacy') }}"
                       class="{{ request()->routeIs('privacy') ? 'active' : '' }}"
                       aria-current="{{ request()->routeIs('privacy') ? 'page' : 'false' }}">
                    {{ __('messages.nav.privacy') }}
                </a></li>
            </ul>

            {{-- Controls --}}
            <div class="navbar-controls">
                {{-- Language toggle --}}
                <div class="lang-toggle" role="group" aria-label="Language selector">
                    <a href="{{ route('locale.switch', 'en') }}"
                       class="{{ app()->getLocale() === 'en' ? 'active' : '' }}"
                       aria-label="Switch to English"
                       id="lang-en">EN</a>
                    <a href="{{ route('locale.switch', 'id') }}"
                       class="{{ app()->getLocale() === 'id' ? 'active' : '' }}"
                       aria-label="Ganti ke Bahasa Indonesia"
                       id="lang-id">ID</a>
                </div>

                {{-- Dark mode toggle --}}
                <button class="theme-toggle" id="theme-toggle" aria-label="Toggle dark mode">
                    <span id="theme-icon">🌙</span>
                </button>

                {{-- Hamburger (mobile) --}}
                <button class="hamburger" id="hamburger" aria-label="Open mobile menu" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>
    </div>
</nav>

{{-- ======================================================
     MOBILE NAV OVERLAY
====================================================== --}}
<div class="mobile-nav" id="mobile-nav" role="dialog" aria-modal="true" aria-label="Mobile navigation">
    <button class="mobile-nav-close" id="mobile-nav-close" aria-label="Close menu">✕</button>

    <img src="{{ asset('images/logo/logo-square-light.png') }}"
         alt="Naendi"
         style="height:48px; margin-bottom:16px; opacity:0.85;">

    <a href="{{ route('home') }}">{{ __('messages.nav.home') }}</a>
    <a href="{{ route('about') }}">{{ __('messages.nav.about') }}</a>
    <a href="{{ route('privacy') }}">{{ __('messages.nav.privacy') }}</a>

    <div class="lang-toggle" style="margin-top:16px;">
        <a href="{{ route('locale.switch', 'en') }}"
           class="{{ app()->getLocale() === 'en' ? 'active' : '' }}">EN</a>
        <a href="{{ route('locale.switch', 'id') }}"
           class="{{ app()->getLocale() === 'id' ? 'active' : '' }}">ID</a>
    </div>

    <button class="theme-toggle" onclick="document.getElementById('theme-toggle').click()"
            style="margin-top:12px;" aria-label="Toggle dark mode">
        <span id="theme-icon-mobile">🌙</span>
    </button>
</div>

{{-- ======================================================
     MAIN CONTENT
====================================================== --}}
<main id="main-content">
    @yield('content')
</main>

{{-- ======================================================
     FOOTER
====================================================== --}}
<footer class="footer" role="contentinfo">
    {{-- Curved line decoration --}}
    <img src="{{ asset('images/curvedline/deco9.png') }}"
         alt="" class="footer-deco" aria-hidden="true">

    <div class="container">
        <div class="footer-inner">

            {{-- Brand --}}
            <div class="footer-brand">
                <img src="{{ asset('images/logo/logo-text-dark.png') }}"
                     alt="Naendi" class="footer-logo">
                <p>{{ __('messages.footer.tagline') }}</p>
            </div>

            {{-- Pages --}}
            <div class="footer-col">
                <h4>{{ __('messages.footer.pages_title') }}</h4>
                <ul>
                    <li><a href="{{ route('home') }}">{{ __('messages.nav.home') }}</a></li>
                    <li><a href="{{ route('about') }}">{{ __('messages.nav.about') }}</a></li>
                    <li><a href="{{ route('privacy') }}">{{ __('messages.nav.privacy') }}</a></li>
                </ul>
            </div>

            {{-- Contact --}}
            <div class="footer-col">
                <h4>{{ __('messages.footer.contact_title') }}</h4>
                <ul>
                    <li>
                        <a href="mailto:{{ __('messages.footer.contact_email') }}">
                            {{ __('messages.footer.contact_email') }}
                        </a>
                    </li>
                </ul>
            </div>

        </div>

        {{-- Bottom bar --}}
        <div class="footer-bottom">
            <p class="footer-copy">{{ __('messages.footer.copyright') }}</p>
            <img src="{{ asset('images/logo/logo-square-dark.png') }}"
                 alt="Naendi" class="footer-sq-logo">
        </div>
    </div>
</footer>

{{-- Main JS --}}
<script src="{{ asset('js/app.js') }}"></script>
@stack('scripts')

</body>
</html>
