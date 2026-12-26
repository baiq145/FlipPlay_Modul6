<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});

Route::get('/login', function () {
    return view('login');
});

Route::get('/register', function () {
    return view('register');
});

Route::get('/creator', function () {
    return view('creator');
});

Route::get('/upload', function () {
    return view('upload');
});