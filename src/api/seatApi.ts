// src/api/seatApi.ts
import { SeatMetadata, SeatStatus, CreateSeatDto } from "../types/seat";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Helper function for API requests
async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API Error: ${response.status}`);
  }

  return response.json();
}

// Seat API endpoints
export const seatApi = {
  // Get seat metadata (layouts, positions)
  getSeatMetadata: async (): Promise<SeatMetadata> => {
    return apiRequest<SeatMetadata>("/seat/metadata");
  },

  // Get all seat statuses
  getAllSeatStatuses: async (): Promise<SeatStatus[]> => {
    return apiRequest<SeatStatus[]>("/seat/status");
  },

  // Update seat status
  updateSeatStatus: async (
    seatId: string,
    occupied: boolean
  ): Promise<SeatStatus> => {
    return apiRequest<SeatStatus>(`/seat/status/${seatId}`, {
      method: "POST",
      body: JSON.stringify({ seatId, occupied }),
    });
  },

  // Create a new seat
  createSeat: async (data: CreateSeatDto): Promise<any> => {
    return apiRequest<any>("/seat", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Delete a seat
  deleteSeat: async (seatId: string): Promise<any> => {
    return apiRequest<any>(`/seat/${seatId}`, {
      method: "DELETE",
    });
  },
};
