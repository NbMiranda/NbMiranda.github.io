<?php

declare(strict_types=1);

use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\ProjectsController;
use App\Http\Controllers\Api\QTableController;
use App\Http\Controllers\Api\StatsController;
use Illuminate\Support\Facades\Route;

Route::get('profile', ProfileController::class);
Route::get('projects', ProjectsController::class);
Route::get('stats', [StatsController::class, 'show']);
Route::get('qtable', [QTableController::class, 'show']);

Route::middleware('throttle:5,1')->post('contact', ContactController::class);
Route::middleware('throttle:30,1')->post('stats/visit', [StatsController::class, 'visit']);
Route::middleware('throttle:20,1')->post('qtable/merge', [QTableController::class, 'merge']);
