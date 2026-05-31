<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller {
    public function index() {
        return response()->json(
            Payment::with('user:id,name,email')
                   ->orderByDesc('payment_date')
                   ->paginate(20)
        );
    }

    public function store(Request $request) {
        $request->validate([
            'user_id'        => 'required|exists:users,id',
            'amount'         => 'required|numeric',
            'payment_date'   => 'required|date',
            'payment_method' => 'required|in:cash,card,virement',
        ]);
        return response()->json(Payment::create($request->all()), 201);
    }

    public function show(Payment $payment) {
        return response()->json($payment->load('user'));
    }

    public function update(Request $request, Payment $payment) {
        $payment->update($request->all());
        return response()->json($payment);
    }

    public function destroy(Payment $payment) {
        $payment->delete();
        return response()->json(['message' => 'Supprimé']);
    }
}