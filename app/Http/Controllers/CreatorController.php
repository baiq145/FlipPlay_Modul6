<?php

namespace App\Http\Controllers;

use App\Http\Resources\MediaResource;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CreatorController extends Controller
{
    public function dashboard()
    {
        return response()->json([
            'success' => true,
            'message' => 'Selamat datang di Creator Studio',
            'features' => [
                'Kelola konten',
                'Upload media',
                'Lihat koleksi',
            ],
        ]);
    }

    public function upload(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:150|unique:media,title',
            'type' => 'required|string|max:50',
            'genre' => 'required|string|max:100',
            'description' => 'nullable|string',
            'release_year' => 'required|integer|min:1900|max:2100',
            'file' => 'required|file|max:20480',
        ], [
            'title.required' => 'Judul media wajib diisi.',
            'title.unique' => 'Judul media sudah terdaftar.',
            'type.required' => 'Jenis media wajib diisi.',
            'genre.required' => 'Genre wajib diisi.',
            'release_year.required' => 'Tahun rilis wajib diisi.',
            'file.required' => 'File media wajib diunggah.',
            'file.max' => 'Ukuran file maksimal 20 MB.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $validator->errors(),
            ], 422);
        }

        $filePath = $request->file('file')->store('media', 'public');

        $media = Media::create([
            'title' => $request->title,
            'type' => $request->type,
            'genre' => $request->genre,
            'description' => $request->description,
            'release_year' => $request->release_year,
            'file_path' => $filePath,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Media berhasil diupload',
            'data' => new MediaResource($media),
        ], 201);
    }
}
