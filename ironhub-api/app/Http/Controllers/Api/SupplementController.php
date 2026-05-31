<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Supplement;
use Illuminate\Http\Request;

class SupplementController extends Controller {
    public function index(Request $request) {
        $query = Supplement::query();
        if ($request->goal && $request->goal !== 'all') {
            $query->where(fn($q) =>
                $q->where('recommended_for', $request->goal)
                  ->orWhere('recommended_for', 'both')
            );
        }
        return response()->json($query->get());
    }

    public function store(Request $request) {
        return response()->json(Supplement::create($request->all()), 201);
    }

    public function show(Supplement $supplement) {
        return response()->json($supplement);
    }

    public function update(Request $request, Supplement $supplement) {
        $supplement->update($request->all());
        return response()->json($supplement);
    }

    public function destroy(Supplement $supplement) {
        $supplement->delete();
        return response()->json(['message' => 'Supprimé']);
    }
}