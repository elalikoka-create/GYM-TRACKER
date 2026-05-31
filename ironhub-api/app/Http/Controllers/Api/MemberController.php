<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class MemberController extends Controller {
    public function index(Request $request) {
        $query = User::where('role', 'member')
            ->with(['memberships' => fn($q) => $q->latest()->limit(1)])
            ->withCount('attendanceLogs');

        if ($request->search) {
            $query->where(fn($q) =>
                $q->where('name','like',"%{$request->search}%")
                  ->orWhere('email','like',"%{$request->search}%")
            );
        }
        return response()->json($query->paginate(20));
    }

    public function store(Request $request) {
        $request->validate([
            'name'     => 'required|string',
            'email'    => 'required|email|unique:users',
            'password' => 'required|min:6',
            'phone'    => 'nullable|string',
        ]);
        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'phone'    => $request->phone,
            'role'     => 'member',
        ]);
        return response()->json($user, 201);
    }

    public function show(User $user) {
        return response()->json($user->load([
            'memberships','rfidCards','attendanceLogs','payments'
        ]));
    }

    public function update(Request $request, User $user) {
        $user->update($request->only(['name','email','phone']));
        return response()->json($user);
    }

    public function destroy(User $user) {
        $user->delete();
        return response()->json(['message' => 'Membre supprimé']);
    }
}