<?php
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class IoTKeyMiddleware {
    public function handle(Request $request, Closure $next) {
        if ($request->header('X-IoT-Key') !== config('app.iot_key')) {
            return response()->json(['error' => 'Clé IoT invalide'], 401);
        }
        return $next($request);
    }
}