<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\DashboardResource;
use App\Services\DashboardService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    /**
     * Create a new controller instance.
     */
    public function __construct(
        private readonly DashboardService $dashboardService
    ) {
    }

    /**
     * Display the dashboard summary.
     */
    public function index(Request $request): JsonResponse
    {
        $dashboard = $this->dashboardService->index(
            $request->user()
        );

        return response()->json([
            'success' => true,
            'message' => 'Dashboard summary retrieved successfully.',
            'data' => new DashboardResource($dashboard),
        ]);
    }
}
