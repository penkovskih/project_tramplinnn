<?php

namespace App\Http\Controllers;

use App\Models\Connection;
use App\Models\Notification;
use App\Models\Recommendation;
use App\Models\SystemLog;
use App\Models\User;
use Illuminate\Http\Request;

class NetworkController extends Controller
{
    public function contacts()
    {
        $user = auth()->user();
        $acceptedIds = Connection::where('status', 'accepted')
            ->where(fn ($q) => $q->where('sender_id', $user->id)->orWhere('receiver_id', $user->id))
            ->get()
            ->map(fn ($c) => $c->sender_id === $user->id ? $c->receiver_id : $c->sender_id);

        $contacts = User::whereIn('id', $acceptedIds)->get();

        $incoming = Connection::with('sender')
            ->where('receiver_id', $user->id)
            ->where('status', 'pending')
            ->get();

        $outgoing = Connection::with('receiver')
            ->where('sender_id', $user->id)
            ->where('status', 'pending')
            ->get();

        $recommendations = Recommendation::with(['recommender', 'opportunity.company'])
            ->where('recommended_user_id', $user->id)
            ->orderByDesc('created_at')
            ->get();

        return view('network.contacts', compact('user', 'contacts', 'incoming', 'outgoing', 'recommendations'));
    }

    public function sendRequest(Request $request)
    {
        $validated = $request->validate([
            'receiver_id' => 'required|exists:users,id',
        ]);

        $user = auth()->user();
        $receiverId = $validated['receiver_id'];

        if ($user->id === (int) $receiverId) {
            return back()->with('error', 'Нельзя отправить запрос самому себе');
        }

        $exists = Connection::where(function ($q) use ($user, $receiverId) {
            $q->where('sender_id', $user->id)->where('receiver_id', $receiverId);
        })->orWhere(function ($q) use ($user, $receiverId) {
            $q->where('sender_id', $receiverId)->where('receiver_id', $user->id);
        })->exists();

        if ($exists) {
            return back()->with('error', 'Запрос уже существует');
        }

        Connection::create([
            'sender_id' => $user->id,
            'receiver_id' => $receiverId,
            'status' => 'pending',
        ]);

        Notification::notify($receiverId, 'new_connection',
            'Новый запрос на контакт',
            "{$user->name} {$user->surname} хочет добавить вас в контакты"
        );

        SystemLog::log('NET', "Запрос на контакт: {$user->name} → User#{$receiverId}", $user->id);

        return back()->with('success', 'Запрос отправлен');
    }

    public function respondRequest(int $id, Request $request)
    {
        $validated = $request->validate([
            'status' => 'required|in:accepted,declined',
        ]);

        $connection = Connection::where('receiver_id', auth()->id())->findOrFail($id);
        $connection->update(['status' => $validated['status']]);

        $action = $validated['status'] === 'accepted' ? 'принял' : 'отклонил';
        SystemLog::log('NET', auth()->user()->name . " {$action} запрос от User#{$connection->sender_id}", auth()->id());

        if ($validated['status'] === 'accepted') {
            Notification::notify($connection->sender_id, 'new_connection',
                'Запрос принят',
                auth()->user()->name . ' ' . (auth()->user()->surname ?? '') . ' принял(а) ваш запрос на контакт'
            );
        }

        return back()->with('success', $validated['status'] === 'accepted' ? 'Контакт добавлен' : 'Запрос отклонён');
    }

    public function removeConnection(int $id)
    {
        $userId = auth()->id();
        $connection = Connection::where('status', 'accepted')
            ->where(fn ($q) => $q->where('sender_id', $userId)->orWhere('receiver_id', $userId))
            ->findOrFail($id);

        $connection->delete();

        return back()->with('success', 'Контакт удалён');
    }

    public function recommend(Request $request)
    {
        $validated = $request->validate([
            'recommended_user_id' => 'required|exists:users,id',
            'opportunity_id' => 'required|exists:opportunities,id',
            'message' => 'nullable|string|max:1000',
        ]);

        $user = auth()->user();

        Recommendation::create([
            'recommender_id' => $user->id,
            'recommended_user_id' => $validated['recommended_user_id'],
            'opportunity_id' => $validated['opportunity_id'],
            'message' => $validated['message'] ?? null,
        ]);

        $opp = \App\Models\Opportunity::find($validated['opportunity_id']);
        Notification::notify($validated['recommended_user_id'], 'recommendation',
            'Вам рекомендовали вакансию',
            "{$user->name} советует: " . ($opp->title ?? "вакансия #{$validated['opportunity_id']}"),
            ['opportunity_id' => $validated['opportunity_id']]
        );

        SystemLog::log('NET', "{$user->name} рекомендовал User#{$validated['recommended_user_id']} на вакансию #{$validated['opportunity_id']}", $user->id);

        if (request()->expectsJson()) {
            return response()->json(['status' => 'ok']);
        }

        return back()->with('success', 'Рекомендация отправлена');
    }

    public function seekerDirectory(Request $request)
    {
        $query = User::where('role', 'seeker')
            ->where('privacy_mode', false)
            ->where('id', '!=', auth()->id());

        if ($search = $request->input('q')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('surname', 'like', "%{$search}%")
                  ->orWhere('university', 'like', "%{$search}%")
                  ->orWhereRaw("EXISTS (SELECT 1 FROM json_each(skills) WHERE json_each.value LIKE ?)", ["%{$search}%"]);
            });
        }

        $users = $query->orderByDesc('created_at')->get();
        $searchQuery = $search;

        return view('network.directory', compact('users', 'searchQuery'));
    }
}
