import React, { useMemo } from "react";
import { useAtomValue } from "jotai";
import { SeatItem } from "./SeatItem";
import { currentLayoutAtom } from "@/store/atoms";
import { getSeatBoundingBox } from "./utils";

export const SeatLayoutGrid: React.FC = () => {
  const currentLayout = useAtomValue(currentLayoutAtom);

  const boundingBox = useMemo(() => {
    if (!currentLayout) return { x: 800, y: 600 };

    const seats = currentLayout.seat;

    return seats
      .map((seat) =>
        getSeatBoundingBox(
          { x: seat.x, y: seat.y },
          { w: seat.w || 1, h: seat.h || 1 },
          { x: seat.rx, y: seat.ry, a: seat.r }
        )
      )
      .reduce(
        ({ x, y }, { max }) => ({
          x: Math.max(x, max.x),
          y: Math.max(y, max.y),
        }),
        { x: 0, y: 0 }
      );
  }, [currentLayout]);

  if (!currentLayout) {
    return (
      <div className='flex items-center justify-center h-96'>
        Loading layout...
      </div>
    );
  }

  return (
    <div
      className='relative border border-gray-200 rounded-lg bg-gray-50'
      style={{
        width: boundingBox.x,
        height: boundingBox.y,
        margin: "0 auto",
        padding: "40px",
      }}
    >
      {currentLayout.seat.map((seat) => (
        <SeatItem
          key={seat.seatId}
          seatId={seat.seatId}
          row={parseInt(seat.seatId.charAt(0))}
          col={parseInt(seat.seatId.slice(1))}
          position={{ x: seat.x, y: seat.y }}
          size={{ w: seat.w, h: seat.h }}
          rotation={{ x: seat.rx, y: seat.ry, a: seat.r }}
        />
      ))}
    </div>
  );
};
