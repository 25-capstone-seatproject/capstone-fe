// src/lib/validators.ts
import { z } from "zod";

// Seat Position Schema
export const seatPositionSchema = z.object({
  seatId: z.string(),
  x: z.number(),
  y: z.number(),
  row: z.number().optional(),
  col: z.number().optional(),
  r: z.number().optional(),
  rx: z.number().optional(),
  ry: z.number().optional(),
  w: z.number().optional(),
  h: z.number().optional(),
});

// Seat Layout Schema
export const seatLayoutSchema = z.object({
  name: z.string(),
  seat: z.array(seatPositionSchema),
});

// Seat Metadata Schema
export const seatMetadataSchema = z.object({
  id: z.string(),
  name: z.string(),
  layouts: z.record(seatLayoutSchema),
  currentLayout: z.string(),
});

// Seat Status Schema
export const seatStatusSchema = z.object({
  seatId: z.string(),
  occupied: z.boolean(),
  lastUpdated: z.date().or(z.string().transform((str) => new Date(str))),
});

// Create Seat Schema
export const createSeatSchema = z.object({
  roomId: z.string(),
  seatId: z.string(),
  x: z.number(),
  y: z.number(),
  layoutId: z.string(),
});

// Update Seat Status Schema
export const updateSeatStatusSchema = z.object({
  seatId: z.string(),
  occupied: z.boolean(),
});

// Type inference helpers
export type SeatPosition = z.infer<typeof seatPositionSchema>;
export type SeatLayout = z.infer<typeof seatLayoutSchema>;
export type SeatMetadata = z.infer<typeof seatMetadataSchema>;
export type SeatStatus = z.infer<typeof seatStatusSchema>;
export type CreateSeat = z.infer<typeof createSeatSchema>;
export type UpdateSeatStatus = z.infer<typeof updateSeatStatusSchema>;
