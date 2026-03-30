<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\View\View;

class RegisteredUserController extends Controller
{
    public function create(): View
    {
        return view('auth.register');
    }

    public function store(Request $request): RedirectResponse
    {
        $rules = [
            'name'     => 'required|string|max:255',
            'email'    => 'required|string|lowercase|email|max:255|unique:users',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'role'     => 'required|in:seeker,employer',
            'terms'    => 'accepted',
        ];

        if ($request->input('role') === 'employer') {
            $rules['company_name'] = 'required|string|max:255';
            $rules['inn']          = 'nullable|string|max:20';
        }

        if ($request->input('role') === 'seeker') {
            $rules['university'] = 'nullable|string|max:200';
        }

        $validated = $request->validate($rules);

        $companyId = null;
        if ($validated['role'] === 'employer') {
            $company = Company::create([
                'name'        => $validated['company_name'],
                'inn'         => $validated['inn'] ?? null,
                'logo_letter' => mb_substr($validated['company_name'], 0, 1),
                'status'      => 'pending',
            ]);
            $companyId = $company->id;
        }

        $user = User::create([
            'name'       => $validated['name'],
            'email'      => $validated['email'],
            'password'   => Hash::make($validated['password']),
            'role'       => $validated['role'],
            'university' => $validated['university'] ?? null,
            'company_id' => $companyId,
        ]);

        event(new Registered($user));
        Auth::login($user);

        return redirect(route('dashboard', absolute: false));
    }
}
