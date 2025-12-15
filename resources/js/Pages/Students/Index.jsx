import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage, router } from '@inertiajs/react';

// Tambahkan default value 'students = []' agar tidak error jika data kosong
export default function Index({ auth, students = [] }) {
    const { flash } = usePage().props;

    const handleDelete = (id) => {
        if (confirm('Yakin ingin menghapus data ini?')) {
            router.delete(route('students.destroy', id));
        }
    };

    // DEBUG: Cek di Console browser apakah data masuk
    console.log('Data Mahasiswa:', students);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200">Data Mahasiswa</h2>}
        >
            <Head title="Mahasiswa" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {flash.message && (
                        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded shadow-sm">
                            <p>{flash.message}</p>
                        </div>
                    )}

                    <div className="flex justify-end mb-6">
                        <Link href={route('students.create')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow">
                            + Tambah Mahasiswa
                        </Link>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
<thead className="bg-gray-50 dark:bg-gray-700">
    <tr>
        {/* Tambahkan dark:text-gray-300 pada semua <th> */}
        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">NIM</th>
        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Nama</th>
        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Jurusan</th>
        <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Aksi</th>
    </tr>
</thead>
<tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
    {Array.isArray(students) && students.length > 0 ? (
        students.map((mhs) => (
            <tr key={mhs.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                {/* NIM: text-gray-900 jadi dark:text-gray-100 */}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-gray-100">{mhs.nim}</td>
                
                {/* Nama: text-gray-700 jadi dark:text-gray-300 */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{mhs.name}</td>
                
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {/* Badge jurusan biasanya sudah aman karena pakai warna spesifik */}
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-bold">{mhs.major}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    {/* Link Aksi biasanya juga sudah aman (warna indigo/red) */}
                    <Link href={route('students.edit', mhs.id)} className="text-indigo-600 hover:text-indigo-900 dark:hover:text-indigo-400">Edit</Link>
                    <button onClick={() => handleDelete(mhs.id)} className="text-red-600 hover:text-red-900 dark:hover:text-red-400">Hapus</button>
                </td>
            </tr>
        ))
    ) : (
        <tr>
            {/* Pesan Kosong: text-gray-500 jadi dark:text-gray-400 */}
            <td colSpan="4" className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                Tidak ada data mahasiswa. Silakan tambah data baru.
            </td>
        </tr>
    )}
</tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}