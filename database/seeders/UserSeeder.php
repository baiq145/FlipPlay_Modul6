<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'user@flipplay.test'],
            [
                'name' => 'Demo User',
                'password' => 'UserDemo123!',
                'role' => 'user',
            ]
        );

        User::updateOrCreate(
            ['email' => 'creator@flipplay.test'],
            [
                'name' => 'Demo Creator',
                'password' => 'CreatorDemo123!',
                'role' => 'creator',
            ]
        );
    }
}
