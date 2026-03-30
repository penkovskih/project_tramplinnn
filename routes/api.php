<?php

use App\Http\Controllers\Api\ApplicationController;
use App\Http\Controllers\Api\CuratorController;
use App\Http\Controllers\Api\FavouriteController;
use App\Http\Controllers\Api\OpportunityController;
use App\Http\Controllers\Api\TagController;
use Illuminate\Support\Facades\Route;

Route::get('/opportunities', [OpportunityController::class, 'index']);
Route::get('/opportunities/{id}', [OpportunityController::class, 'show']);
Route::get('/tags', [TagController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/favourites', [FavouriteController::class, 'index']);
    Route::post('/favourites/{opportunityId}', [FavouriteController::class, 'toggle']);

    Route::get('/applications', [ApplicationController::class, 'index']);
    Route::post('/applications', [ApplicationController::class, 'store']);
    Route::patch('/applications/{id}/status', [ApplicationController::class, 'updateStatus']);

    Route::middleware('can:curator')->prefix('curator')->group(function () {
        Route::get('/pending', [CuratorController::class, 'pendingOpportunities']);
        Route::patch('/opportunities/{id}', [CuratorController::class, 'moderateOpportunity']);
        Route::get('/companies', [CuratorController::class, 'companies']);
        Route::patch('/companies/{id}', [CuratorController::class, 'verifyCompany']);
        Route::get('/users', [CuratorController::class, 'users']);
    });
});
