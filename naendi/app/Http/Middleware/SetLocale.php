<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    /**
     * Handle an incoming request.
     * Reads the 'locale' session value and sets the app locale accordingly.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $allowed = ['en', 'id'];
        $locale  = session('locale', config('app.locale', 'en'));

        if (!in_array($locale, $allowed)) {
            $locale = 'en';
        }

        app()->setLocale($locale);

        return $next($request);
    }
}
