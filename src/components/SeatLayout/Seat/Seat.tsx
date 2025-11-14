import React from 'react';
import { getSeatStyles } from '../utils';

interface SeatProps {
  position: { x: number; y: number };
  size?: { w?: number; h?: number };
  rotation?: { x?: number; y?: number; a?: number };
  children?: React.ReactNode;
}

const Seat: React.FC<SeatProps> = ({ position, size = {}, rotation = {}, children }) => {
  const styles = getSeatStyles(position, size, rotation);

  return (
    <div 
      className="absolute bg-gray-200 border border-gray-400 flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors"
      style={styles}
    >
      {children}
    </div>
  );
};

export default Seat;