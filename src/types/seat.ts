export interface SeatPosition {
    seatId: string;
    x: number;
    y: number;
    row?: number;
    col?: number;
    r?: number;
    rx?: number;
    ry?: number;
    w?: number;
    h?: number;
  }
  
  export interface SeatLayout {
    name: string;
    layout: SeatPosition[];
  }
  
  export interface SeatMetadata {
    id: string;
    name: string;
    layouts: {
      [layoutName: string]: SeatLayout;
    };
    currentLayout: string;
  }
  
  export interface SeatStatus {
    seatId: string;
    occupied: boolean;
    lastUpdated: Date;
  }
  
  export interface SeatWithStatus extends SeatPosition {
    occupied: boolean;
    lastUpdated?: Date;
  }
  
  export interface CreateSeatDto {
    roomId: string;
    seatId: string;
    x: number;
    y: number;
    layoutId: string;
  }
  
  export interface UpdateSeatStatusDto {
    seatId: string;
    occupied: boolean;
  }