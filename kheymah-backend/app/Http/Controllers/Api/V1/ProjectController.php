<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\Project\ProjectCollection;
use App\Http\Resources\Api\V1\Project\ProjectResource;
use App\Http\Resources\Api\V1\ProjectCategory\ProjectCategoryCollection;
use App\Http\Resources\Api\V1\ProjectCategory\ProjectCategoryResource;
use App\Models\Project;
use App\Models\ProjectCategory;

class ProjectController extends Controller
{
    /**
     * @OA\Get(
     *     path="/v1/projects",
     *     summary="Get All Projects",
     *     description="Retrieve a list of all projects with their details.",
     *     tags={"Projects"},
     *     @OA\Response(
     *         response=200,
     *         description="Successful retrieval of projects",
     *         @OA\JsonContent(
     *             @OA\Property(property="result", type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="پروژه طراحی داخلی"),
     *                     @OA\Property(property="category", type="object",
     *                         @OA\Property(property="id", type="integer", example=1),
     *                         @OA\Property(property="name", type="string", example="طراحی داخلی")
     *                     ),
     *                     @OA\Property(property="start_date", type="string", format="date", nullable=true, example="2023-01-01"),
     *                     @OA\Property(property="end_date", type="string", format="date", nullable=true, example="2023-12-31"),
     *                     @OA\Property(property="description", type="string", nullable=true, example="توضیحات پروژه طراحی داخلی"),
     *                     @OA\Property(property="image", type="string", nullable=true, example="http://example.com/storage/projects/image1.jpg")
     *                 )
     *             ),
     *             @OA\Property(property="status", type="string", example="success")
     *         )
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Server error",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="string", example="error"),
     *             @OA\Property(property="message", type="string", example="خطایی در سرور رخ داده است")
     *         )
     *     )
     * )
     */
    public function index()
    {
        try {
            $projects = Project::with('category')->get();
            return $this->respondWithResource(new ProjectCollection($projects));
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'خطایی در سرور رخ داده است',
            ], 500);
        }
    }

    /**
     * @OA\Get(
     *     path="/v1/projects/{id}",
     *     summary="Get a Specific Project",
     *     description="Retrieve details of a specific project by its ID.",
     *     tags={"Projects"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID of the project",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful retrieval of project data",
     *         @OA\JsonContent(
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="name", type="string", example="پروژه طراحی داخلی"),
     *                 @OA\Property(property="category", type="object",
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="طراحی داخلی")
     *                 ),
     *                 @OA\Property(property="start_date", type="string", format="date", nullable=true, example="2023-01-01"),
     *                 @OA\Property(property="end_date", type="string", format="date", nullable=true, example="2023-12-31"),
     *                 @OA\Property(property="description", type="string", nullable=true, example="توضیحات پروژه طراحی داخلی"),
     *                 @OA\Property(property="image", type="string", nullable=true, example="http://example.com/storage/projects/image1.jpg")
     *             ),
     *             @OA\Property(property="status", type="string", example="success")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Project not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="string", example="error"),
     *             @OA\Property(property="message", type="string", example="پروژه یافت نشد")
     *         )
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Server error",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="string", example="error"),
     *             @OA\Property(property="message", type="string", example="خطایی در سرور رخ داده است")
     *         )
     *     )
     * )
     */
    public function show($id)
    {
        try {
            $project = Project::with('category')->findOrFail($id);
            return $this->respondWithResource(new ProjectResource($project));
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'پروژه یافت نشد',
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'خطایی در سرور رخ داده است',
            ], 500);
        }
    }

    /**
     * @OA\Get(
     *     path="/v1/project-categories",
     *     summary="Get All Project Categories",
     *     description="Retrieve a list of all project categories with their details.",
     *     tags={"Project Categories"},
     *     @OA\Response(
     *         response=200,
     *         description="Successful retrieval of project categories",
     *         @OA\JsonContent(
     *             @OA\Property(property="result", type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="طراحی داخلی"),
     *                     @OA\Property(property="description", type="string", nullable=true, example="توضیحات دسته‌بندی طراحی داخلی")
     *                 )
     *             ),
     *             @OA\Property(property="status", type="string", example="success")
     *         )
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Server error",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="string", example="error"),
     *             @OA\Property(property="message", type="string", example="خطایی در سرور رخ داده است")
     *         )
     *     )
     * )
     */
    public function projectCategories()
    {
        try {
            $categories = ProjectCategory::all();
            return $this->respondWithResource(new ProjectCategoryCollection($categories));
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'خطایی در سرور رخ داده است',
            ], 500);
        }
    }

    /**
     * @OA\Get(
     *     path="/v1/project-categories/{project_category}",
     *     summary="Get All Project Categories",
     *     description="Retrieve a list of all project categories with their details.",
     *     tags={"Project Categories"},
     *     @OA\Parameter(
     *          name="project_category",
     *          in="path",
     *          required=true,
     *          description="ID of the project",
     *          @OA\Schema(type="integer")
     *      ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful retrieval of project categories",
     *         @OA\JsonContent(
     *             @OA\Property(property="result", type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="طراحی داخلی"),
     *                     @OA\Property(property="description", type="string", nullable=true, example="توضیحات دسته‌بندی طراحی داخلی")
     *                 )
     *             ),
     *             @OA\Property(property="status", type="string", example="success")
     *         )
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Server error",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="string", example="error"),
     *             @OA\Property(property="message", type="string", example="خطایی در سرور رخ داده است")
     *         )
     *     )
     * )
     */
    public function projectCategoriesShow(ProjectCategory $projectCategory)
    {
        try {
            return $this->respondWithResource(new ProjectCategoryResource($projectCategory));
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'خطایی در سرور رخ داده است',
            ], 500);
        }
    }
}
