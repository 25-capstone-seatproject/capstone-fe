import { useEffect } from "react";
import { useSetAtom, useAtomValue } from "jotai";
import { io, Socket } from "socket.io-client";
import { seatStatusesAtom } from "../store/atoms";
import { seatStatusSchema } from "../lib/schemas";
import { z } from "zod";

let socket: Socket | null = null;

export function useWebSocket() {
  const setSeatStatuses = useSetAtom(seatStatusesAtom);
  const currentStatuses = useAtomValue(seatStatusesAtom);

  useEffect(() => {
    // Initialize socket connection if not already established
    if (!socket) {
      socket = io("http://localhost:3000", {
        reconnectionDelayMax: 10000,
      });

      socket.on("connect", () => {
        console.log("WebSocket connected");
        socket?.emit("request-updates");
      });

      socket.on("disconnect", () => {
        console.log("WebSocket disconnected");
      });

      socket.on("error", (error) => {
        console.error("WebSocket error:", error);
      });
    }

    // Handle initial status
    socket.on("initial-status", (statuses: unknown) => {
      try {
        const parsedStatuses = z.array(seatStatusSchema).parse(statuses);
        setSeatStatuses(parsedStatuses);
      } catch (error) {
        console.error("Failed to parse initial status", error);
      }
    });

    // Handle seat update events
    socket.on("seat-update", (status: unknown) => {
      try {
        const parsedStatus = seatStatusSchema.parse(status);
        setSeatStatuses((prev) => {
          const index = prev.findIndex((s) => s.seatId === parsedStatus.seatId);
          if (index >= 0) {
            const newStatuses = [...prev];
            newStatuses[index] = parsedStatus;
            return newStatuses;
          }
          return [...prev, parsedStatus];
        });
      } catch (error) {
        console.error("Failed to parse seat update", error);
      }
    });

    // Clean up on unmount
    return () => {
      socket?.off("initial-status");
      socket?.off("seat-update");
    };
  }, [setSeatStatuses]);

  // Allow updating seat status via WebSocket
  const updateSeatStatus = (seatId: string, occupied: boolean) => {
    socket?.emit("update-seat", { seatId, occupied });
  };

  return {
    updateSeatStatus,
    isConnected: socket?.connected || false,
    currentStatuses,
  };
}
