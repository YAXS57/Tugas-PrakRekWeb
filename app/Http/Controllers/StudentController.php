<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentController extends Controller
{
    // TAMPIL DATA
    public function index()
    {
        return Inertia::render('Students/Index', [
            'students' => Student::latest()->get()
        ]);
    }

    // HALAMAN TAMBAH
    public function create()
    {
        return Inertia::render('Students/Create');
    }

// SIMPAN DATA
    public function store(Request $request)
    {
        $request->validate([
            // Ubah 'numeric' menjadi 'string'
            'nim' => 'required|string|max:20|unique:students,nim', 
            'name' => 'required|string|max:255',
            'major' => 'required|string',
        ]);

        Student::create($request->all());

        return redirect()->route('students.index')->with('message', 'Data Mahasiswa Berhasil Disimpan!');
    }

    // HALAMAN EDIT
    public function edit(Student $student)
    {
        return Inertia::render('Students/Edit', [
            'student' => $student
        ]);
    }

// UPDATE DATA
    public function update(Request $request, Student $student)
    {
        $request->validate([
            // Ubah 'numeric' menjadi 'string'
            'nim' => 'required|string|max:20|unique:students,nim,'.$student->id,
            'name' => 'required|string|max:255',
            'major' => 'required|string',
        ]);

        $student->update($request->all());

        return redirect()->route('students.index')->with('message', 'Data Mahasiswa Berhasil Diupdate!');
    }

    // HAPUS DATA
    public function destroy(Student $student)
    {
        $student->delete();
        return redirect()->route('students.index')->with('message', 'Data Mahasiswa Dihapus.');
    }
}