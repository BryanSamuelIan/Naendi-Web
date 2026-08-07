@extends('layouts.app')

@if(app()->getLocale() === 'id')
    @section('title', 'Kebijakan Privasi — Naendi')
    @section('description', 'Baca kebijakan privasi Naendi untuk memahami cara kami mengumpulkan dan melindungi informasi Anda.')
@else
    @section('title', 'Privacy Policy — Naendi')
    @section('description', 'Read Naendi\'s privacy policy to understand how we collect, use, and protect your information.')
@endif

@section('content')

{{-- ============================================================
     PAGE HEADER
============================================================ --}}
<header class="page-header" aria-labelledby="privacy-page-title">

    <img src="{{ asset('images/curvedline/deco1.png') }}"
         alt="" class="page-header-deco page-header-deco-1" aria-hidden="true">
    <img src="{{ asset('images/curvedline/deco10.png') }}"
         alt="" class="page-header-deco page-header-deco-2" aria-hidden="true">

    <div class="page-header-inner">
        <div class="page-header-label">
            @if(app()->getLocale() === 'id') Kebijakan Privasi @else Privacy Policy @endif
        </div>
        @if(app()->getLocale() === 'id')
            <h1 id="privacy-page-title">
                Kebijakan Privasi<br>
                <span class="accent">Naendi</span>
            </h1>
            <p>Cara kami mengumpulkan, menggunakan, dan melindungi informasi Anda.</p>
        @else
            <h1 id="privacy-page-title">
                Naendi<br>
                <span class="accent">Privacy Policy</span>
            </h1>
            <p>How we collect, use, and protect your information.</p>
        @endif
    </div>
</header>

{{-- ============================================================
     PRIVACY CONTENT
============================================================ --}}
<section class="privacy-section-wrap" aria-label="Privacy Policy Content">
    <div class="container">
        <div class="privacy-layout">

            {{-- Table of Contents (sticky sidebar) --}}
            <aside class="privacy-toc" aria-label="Table of contents">
                @if(app()->getLocale() === 'id')
                    <h4>Daftar Isi</h4>
                    <ul>
                        <li><a href="#section-1">1. Informasi yang Kami Kumpulkan</a></li>
                        <li><a href="#section-2">2. Penggunaan Informasi</a></li>
                        <li><a href="#section-3">3. Pelaporan Tempat</a></li>
                        <li><a href="#section-4">4. iCloud &amp; Penyimpanan Lokal</a></li>
                        <li><a href="#section-5">5. Apple Maps</a></li>
                        <li><a href="#section-6">6. Informasi yang Tidak Kami Kumpulkan</a></li>
                        <li><a href="#section-7">7. Pembagian Data</a></li>
                        <li><a href="#section-8">8. Keamanan Data</a></li>
                        <li><a href="#section-9">9. Penyimpanan Data</a></li>
                        <li><a href="#section-10">10. Privasi Anak</a></li>
                        <li><a href="#section-11">11. Pilihan Privasi</a></li>
                        <li><a href="#section-12">12. Perubahan Kebijakan</a></li>
                        <li><a href="#section-13">13. Hubungi Kami</a></li>
                    </ul>
                @else
                    <h4>Contents</h4>
                    <ul>
                        <li><a href="#section-1">1. Information We Collect</a></li>
                        <li><a href="#section-2">2. How We Use Information</a></li>
                        <li><a href="#section-3">3. Location Reporting</a></li>
                        <li><a href="#section-4">4. iCloud &amp; Local Storage</a></li>
                        <li><a href="#section-5">5. Apple Maps</a></li>
                        <li><a href="#section-6">6. Info We Don't Collect</a></li>
                        <li><a href="#section-7">7. Data Sharing</a></li>
                        <li><a href="#section-8">8. Data Security</a></li>
                        <li><a href="#section-9">9. Data Retention</a></li>
                        <li><a href="#section-10">10. Children's Privacy</a></li>
                        <li><a href="#section-11">11. Your Privacy Choices</a></li>
                        <li><a href="#section-12">12. Policy Changes</a></li>
                        <li><a href="#section-13">13. Contact Us</a></li>
                    </ul>
                @endif
            </aside>

            {{-- Policy Content --}}
            <div class="privacy-content">
                @if(app()->getLocale() === 'id')
                    @include('partials.privacy-id')
                @else
                    @include('partials.privacy-en')
                @endif
            </div>

        </div>
    </div>
</section>

@endsection
