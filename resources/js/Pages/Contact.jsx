import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Contact({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200">Contact</h2>}
        >
            <Head title="Contact" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-lg sm:rounded-2xl p-8 border border-gray-100 dark:border-gray-700 transition-colors duration-300">
                        
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                            Hubungi Kami
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Kolom Kiri: Informasi Kontak */}
                            <div className="space-y-4 text-gray-600 dark:text-gray-300">
                                <p>
                                    Jika Anda memiliki pertanyaan seputar data mahasiswa atau teknis aplikasi, 
                                    silakan hubungi kami melalui\:
                                </p>
                                
                                <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                                    <div className="flex items-center mb-3">
                                        <span className="text-2xl mr-3">📧</span>
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase">Email</p>
                                            <p className="font-medium text-gray-800 dark:text-gray-200">aryapanji@test.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center mb-3">
                                        <span className="text-2xl mr-3">📱</span>
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase">WhatsApp</p>
                                            <p className="font-medium text-gray-800 dark:text-gray-200">0812-5757-5757</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-2xl mr-3">🏢</span>
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase">Kampus</p>
                                            <p className="font-medium text-gray-800 dark:text-gray-200">Fakultas Teknologi Informasi dan Komunikasi </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Kolom Kanan: Peta atau Gambar (Opsional) */}
                            <div className="bg-indigo-50 dark:bg-gray-900 rounded-xl p-6 flex items-center justify-center text-center">
                                <div>
                                    <span className="text-6xl mb-4 block">📍</span>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                                        Jl. Soekarno Hatta, RT.7/RW.7, Tlogosari Kulon, <br/>
                                        Kec. Pedurungan, Kota Semarang, Jawa Tengah 50196
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}