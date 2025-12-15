import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Home({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200">Dashboard</h2>}
        >
            <Head title="Home" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Welcome Banner */}
                    <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
                        <h3 className="text-3xl font-bold mb-2">Halo, {auth.user.name}! 👋</h3>
                        <p className="text-blue-100">Selamat datang.</p>
                        <div className="mt-6">
                            <Link href={route('students.index')} className="bg-white text-purple-700 font-bold py-2 px-6 rounded-full shadow hover:bg-gray-100 transition">
                                Kelola Data Sekarang
                            </Link>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-lg rounded-xl p-6 border-l-4 border-blue-500">
                            <div className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase">Status Server</div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white mt-1">Online 🟢</div>
                            <div className="text-xs text-gray-400 mt-2">Sistem berjalan normal</div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-lg rounded-xl p-6 border-l-4 border-green-500">
                            <div className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase">Fitur CRUD</div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white mt-1">Aktif ✅</div>
                            <div className="text-xs text-gray-400 mt-2">Create, Read, Update, Delete</div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-lg rounded-xl p-6 border-l-4 border-purple-500">
                            <div className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase">Teknologi</div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white mt-1">Laravel 12</div>
                            <div className="text-xs text-gray-400 mt-2">Powered by React</div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}