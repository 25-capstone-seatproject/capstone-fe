import React from "react";
import Seat from "./Seat/Seat";

interface SeatData {
  row: number;
  col: number;
  x: number;
  y: number;
  w?: number;
  h?: number;
  rx?: number;
  ry?: number;
  r?: number;
}

interface SeatMapProps {
  seats: SeatData[];
  children?: (seat: SeatData) => React.ReactNode;
}

const SeatMap: React.FC<SeatMapProps> = ({ seats, children }) => {
  return (
    <div className='relative'>
      {seats.map((seat) => (
        <Seat
          key={`${seat.row}-${seat.col}`}
          position={{ x: seat.x, y: seat.y }}
          size={{ w: seat.w, h: seat.h }}
          rotation={{ x: seat.rx, y: seat.ry, a: seat.r }}
        >
          {children ? children(seat) : `${seat.row}-${seat.col}`}
        </Seat>
      ))}
    </div>
  );
};

export default SeatMap;
