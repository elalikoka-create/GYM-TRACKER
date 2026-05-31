<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Exercise;
use Illuminate\Http\Request;

class ExerciseController extends Controller {
    public function index(Request $request) {
        $query = Exercise::query();

        if ($request->muscle)     $query->where('muscle_group', $request->muscle);
        if ($request->difficulty) $query->where('difficulty', $request->difficulty);

        return response()->json($query->get());
    }

    public function store(Request $request) {
        $request->validate([
            'name'         => 'required|string',
            'muscle_group' => 'required|string',
            'difficulty'   => 'required|in:beginner,intermediate,advanced',
        ]);
        return response()->json(Exercise::create($request->all()), 201);
    }

    public function show(Exercise $exercise) {
        return response()->json($exercise);
    }

    public function update(Request $request, Exercise $exercise) {
        $exercise->update($request->all());
        return response()->json($exercise);
    }

    public function destroy(Exercise $exercise) {
        $exercise->delete();
        return response()->json(['message' => 'Supprimé']);
    }
}