// src/api/websocketClient.ts
import { io, Socket } from "socket.io-client";
import { SeatStatus } from "../types/seat";

const WS_BASE_URL = import.meta.env.VITE_WS_URL || "http://localhost:3000";

export class WebSocketClient {
  private socket: Socket | null = null;
  private statusUpdateListeners: ((status: SeatStatus) => void)[] = [];
  private initialStatusListeners: ((statuses: SeatStatus[]) => void)[] = [];
  private connectionStateListeners: ((connected: boolean) => void)[] = [];
  private errorListeners: ((error: any) => void)[] = [];

  constructor() {
    this.connect();
  }

  private connect() {
    try {
      this.socket = io(WS_BASE_URL, {
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        autoConnect: true,
      });

      this.registerEventListeners();
      this.notifyConnectionState(true);
    } catch (error) {
      console.error("WebSocket connection error:", error);
      this.notifyError(error);
      this.notifyConnectionState(false);
    }
  }

  private registerEventListeners() {
    if (!this.socket) return;

    // Socket connection events
    this.socket.on("connect", () => {
      console.log("WebSocket connected");
      this.notifyConnectionState(true);
      this.requestSeatUpdates();
    });

    this.socket.on("disconnect", () => {
      console.log("WebSocket disconnected");
      this.notifyConnectionState(false);
    });

    this.socket.on("connect_error", (error) => {
      console.error("WebSocket connection error:", error);
      this.notifyError(error);
      this.notifyConnectionState(false);
    });

    // Seat status events
    this.socket.on("initial-status", (statuses: SeatStatus[]) => {
      console.log("Received initial seat statuses:", statuses);
      this.notifyInitialStatus(statuses);
    });

    this.socket.on("seat-update", (status: SeatStatus) => {
      console.log("Received seat update:", status);
      this.notifyStatusUpdate(status);
    });

    this.socket.on("subscription-success", (message) => {
      console.log("Subscription success:", message);
    });

    this.socket.on("error", (error) => {
      console.error("WebSocket error:", error);
      this.notifyError(error);
    });
  }

  public disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  public requestSeatUpdates() {
    if (this.socket && this.socket.connected) {
      this.socket.emit("request-updates");
    }
  }

  public updateSeatStatus(seatId: string, occupied: boolean) {
    if (this.socket && this.socket.connected) {
      this.socket.emit("update-seat", { seatId, occupied });
    }
  }

  // Event listeners management
  public onStatusUpdate(listener: (status: SeatStatus) => void): () => void {
    this.statusUpdateListeners.push(listener);
    return () => {
      this.statusUpdateListeners = this.statusUpdateListeners.filter(
        (l) => l !== listener
      );
    };
  }

  public onInitialStatus(
    listener: (statuses: SeatStatus[]) => void
  ): () => void {
    this.initialStatusListeners.push(listener);
    return () => {
      this.initialStatusListeners = this.initialStatusListeners.filter(
        (l) => l !== listener
      );
    };
  }

  public onConnectionState(listener: (connected: boolean) => void): () => void {
    this.connectionStateListeners.push(listener);
    return () => {
      this.connectionStateListeners = this.connectionStateListeners.filter(
        (l) => l !== listener
      );
    };
  }

  public onError(listener: (error: any) => void): () => void {
    this.errorListeners.push(listener);
    return () => {
      this.errorListeners = this.errorListeners.filter((l) => l !== listener);
    };
  }

  // Notification methods
  private notifyStatusUpdate(status: SeatStatus) {
    this.statusUpdateListeners.forEach((listener) => listener(status));
  }

  private notifyInitialStatus(statuses: SeatStatus[]) {
    this.initialStatusListeners.forEach((listener) => listener(statuses));
  }

  private notifyConnectionState(connected: boolean) {
    this.connectionStateListeners.forEach((listener) => listener(connected));
  }

  private notifyError(error: any) {
    this.errorListeners.forEach((listener) => listener(error));
  }
}

// Singleton instance
export const websocketClient = new WebSocketClient();
