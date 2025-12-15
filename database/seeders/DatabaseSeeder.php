<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Buat User Khusus
        $user = User::create([
            'name' => 'Arya Panji',
            'email' => 'aryapanji@test.com',
            'password' => bcrypt('1234'),
        ]);

        // 2. Buat Token untuk User tersebut
        $token = $user->createToken('TokenOtomatis')->plainTextToken;

        // 3. Tampilkan Token di Terminal (Agar bisa dicopy)
        $this->command->info("--------------------------------------------------");
        $this->command->info("USER BERHASIL DIBUAT!");
        $this->command->info("Email: aryapanji@test.com");
        $this->command->info("Pass : 1234");
        $this->command->info("--------------------------------------------------");
        $this->command->info("TOKEN API ANDA (Copy ke Postman):");
        $this->command->info($token);
        $this->command->info("--------------------------------------------------");
    }
}