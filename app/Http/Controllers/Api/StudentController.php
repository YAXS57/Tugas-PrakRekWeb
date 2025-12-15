<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    public function index()
    {
        // Mengembalikan JSON (bukan tampilan React)
        return response()->json([
            'status' => true,
            'data' => Student::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $validator = \Illuminate\Support\Facades\Validator::make($request->all(), [
            'nim' => 'required|string|unique:students,nim',
            'name' => 'required|string',
            'major' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['status' => false, 'errors' => $validator->errors()], 422);
        }

        $student = Student::create($request->all());
        return response()->json(['status' => true, 'data' => $student], 201);
    }

    public function show($id)
    {
        $student = Student::find($id);
        if (!$student) return response()->json(['status' => false, 'message' => 'Not Found'], 404);
        return response()->json(['status' => true, 'data' => $student]);
    }

    public function update(Request $request, $id)
    {
        $student = Student::find($id);
        if (!$student) return response()->json(['status' => false, 'message' => 'Not Found'], 404);

        $student->update($request->all());
        return response()->json(['status' => true, 'data' => $student]);
    }

    public function destroy($id)
    {
        $student = Student::find($id);
        if (!$student) return response()->json(['status' => false, 'message' => 'Not Found'], 404);
        
        $student->delete();
        return response()->json(['status' => true, 'message' => 'Deleted']);
    }
}