@extends('layouts.app')

@if(app()->getLocale() === 'id')
    @section('title', 'Tentang Kami — Naendi')
    @section('description', 'Pelajari tentang Naendi, aplikasi all-in-one untuk menemukan tempat di Surabaya.')
@else
    @section('title', 'About Us — Naendi')
    @section('description', 'Learn about Naendi, the all-in-one place discovery app for Surabaya.')
@endif

@section('content')

{{-- ============================================================
     PAGE HEADER
============================================================ --}}
<header class="page-header" aria-labelledby="about-page-title">

    <img src="{{ asset('images/curvedline/deco1.png') }}"
         alt="" class="page-header-deco page-header-deco-1" aria-hidden="true">
    <img src="{{ asset('images/curvedline/deco2.png') }}"
         alt="" class="page-header-deco page-header-deco-2" aria-hidden="true">

    <div class="page-header-inner">
        <div class="page-header-label">
            @if(app()->getLocale() === 'id') Tentang Kami @else About Us @endif
        </div>
        @if(app()->getLocale() === 'id')
            <h1 id="about-page-title">
                Temukan Tempat yang Tepat,<br>
                <span class="accent">Buat Keputusan yang Lebih Baik</span>
            </h1>
            <p>Aplikasi all-in-one untuk menemukan dan memilih tempat terbaik di Surabaya.</p>
        @else
            <h1 id="about-page-title">
                Discover Better Places,<br>
                <span class="accent">Make Better Decisions</span>
            </h1>
            <p>The all-in-one app to discover and choose the right places in Surabaya.</p>
        @endif
    </div>
</header>

{{-- ============================================================
     ABOUT CONTENT
============================================================ --}}
<section class="about-section" aria-label="About Naendi">
    <div class="container">
        <div class="about-grid">

            {{-- Sticky mascot sidebar --}}
            <aside class="about-sticky" aria-hidden="true">
                <img src="{{ asset('images/mascot/mascot-b.png') }}"
                     alt="Naendi mascot"
                     class="about-mascot">

                <div class="about-app-badge">
                    <img src="{{ asset('images/logo/logo-square-light.png') }}"
                         alt="Naendi"
                         style="height:40px; margin: 0 auto 10px; display:block;"
                         class="logo-light">
                    <img src="{{ asset('images/logo/logo-square-dark.png') }}"
                         alt="Naendi"
                         style="height:40px; margin: 0 auto 10px; display:none;"
                         class="logo-dark">
                    <div class="app-name">Naendi</div>
                    <div class="app-sub">
                        @if(app()->getLocale() === 'id')
                            Aplikasi Penemuan Tempat
                        @else
                            Place Discovery App
                        @endif
                    </div>
                </div>
            </aside>

            {{-- Main content --}}
            <div class="about-content">
                @if(app()->getLocale() === 'id')
                    @include('partials.about-id')
                @else
                    @include('partials.about-en')
                @endif
            </div>

        </div>
    </div>
</section>

@endsection
