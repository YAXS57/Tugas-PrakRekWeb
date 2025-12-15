import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function About({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200">About Us</h2>}
        >
            <Head title="About Us" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Tambahkan dark:bg-gray-800 agar kartu jadi gelap */}
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-lg sm:rounded-2xl p-8 border border-gray-100 dark:border-gray-700 transition-colors duration-300">
                        
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                            Tentang Aplikasi Ini
                        </h3>
                        
                        {/* Tambahkan dark:text-gray-300 agar teks terbaca */}
                        <div className="text-gray-600 dark:text-gray-300 space-y-4 leading-relaxed">
                            <p>
                                Aplikasi Sistem Informasi Data Mahasiswa ini dibuat sebagai bagian dari tugas akhir 
                                Praktikum Rekayasa Web. Dibangun menggunakan teknologi modern untuk memastikan 
                                performa yang cepat dan tampilan yang responsif.
                            </p>
                            <p>
                                <strong className="text-gray-800 dark:text-gray-200">Teknologi yang digunakan:</strong>
                            </p>
                            <ul className="list-disc list-inside ml-4 space-y-1">
                                <li>Laravel 12 (Framework PHP Modern)</li>
                                <li>React JS (Library Frontend Interaktif)</li>
                                <li>Inertia.js (Penghubung Monolith & SPA)</li>
                                <li>Tailwind CSS (Styling Modern & Dark Mode)</li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}