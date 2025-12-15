import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({ auth, student }) {
    const { data, setData, put, processing, errors } = useForm({
        nim: student.nim,
        name: student.name,
        major: student.major,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('students.update', student.id));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800">Edit Data Mahasiswa</h2>}>
            <Head title="Edit Mahasiswa" />

            <div className="py-12">
                <div className="max-w-xl mx-auto sm:px-6 lg:px-8 bg-white p-6 shadow-sm rounded-lg">
                    <form onSubmit={submit}>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2">NIM</label>
                            <input type="text" className="w-full border-gray-300 rounded focus:border-indigo-500 focus:ring-indigo-500" 
                                value={data.nim} onChange={(e) => setData('nim', e.target.value)} />
                            {errors.nim && <div className="text-red-500 text-sm mt-1">{errors.nim}</div>}
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Nama Lengkap</label>
                            <input type="text" className="w-full border-gray-300 rounded focus:border-indigo-500 focus:ring-indigo-500" 
                                value={data.name} onChange={(e) => setData('name', e.target.value)} />
                            {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                        </div>

                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Jurusan</label>
                            <select className="w-full border-gray-300 rounded focus:border-indigo-500 focus:ring-indigo-500" 
                                value={data.major} onChange={(e) => setData('major', e.target.value)}>
                                <option value="">-- Pilih Jurusan --</option>
                                <option value="Teknik Informatika">Teknik Informatika</option>
                                <option value="Sistem Informasi">Sistem Informasi</option>
                                <option value="Teknik Komputer">Teknik Komputer</option>
                            </select>
                            {errors.major && <div className="text-red-500 text-sm mt-1">{errors.major}</div>}
                        </div>

                        <div className="flex justify-end gap-2">
                            <Link href={route('students.index')} className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">Batal</Link>
                            <button type="submit" disabled={processing} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Update</button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}