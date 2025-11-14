import React from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { cn } from "@/lib/utils";
import {
  selectedSeatIdAtom,
  isSeatOccupiedAtom,
  editModeAtom,
} from "@/store/atoms";
import { useUpdateSeatStatus } from "@/hooks/useApi";
import { getSeatStyles } from "./utils";

interface SeatItemProps {
  seatId: string;
  row: number;
  col: number;
  position: { x: number; y: number };
  size?: { w?: number; h?: number };
  rotation?: { x?: number; y?: number; a?: number };
}

export const SeatItem: React.FC<SeatItemProps> = ({
  seatId,
  row,
  col,
  position,
  size,
  rotation,
}) => {
  const isOccupied = useAtomValue(isSeatOccupiedAtom)(seatId);
  const setSelectedSeatId = useSetAtom(selectedSeatIdAtom);
  const editMode = useAtomValue(editModeAtom);
  const { mutate: updateStatus } = useUpdateSeatStatus();

  const handleClick = () => {
    setSelectedSeatId(seatId);

    if (!editMode) {
      // In normal mode, toggle seat status when clicked
      updateStatus({ seatId, occupied: !isOccupied });
    }
  };

  const seatClasses = cn(
    "absolute border flex items-center justify-center cursor-pointer transition-all duration-200",
    isOccupied
      ? "bg-red-500 border-red-600 text-white"
      : "bg-green-500 border-green-600 text-white",
    editMode && "ring-2 ring-blue-400 ring-offset-2"
  );

  const style = getSeatStyles(position, size, rotation);

  return (
    <div className={seatClasses} onClick={handleClick} style={style}>
      <div className='text-xs font-semibold'>
        {row}-{col}
      </div>
    </div>
  );
};
