import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { SeatMetadata, SeatStatus } from "../lib/schemas";

// Atoms for global state management
export const seatMetadataAtom = atom<SeatMetadata | null>(null);
export const seatStatusesAtom = atom<SeatStatus[]>([]);
export const selectedSeatIdAtom = atom<string | null>(null);
export const editModeAtom = atomWithStorage<boolean>("seatEditMode", false);

// Derived atoms for computed values
export const currentLayoutAtom = atom((get) => {
  const metadata = get(seatMetadataAtom);
  if (!metadata) return null;

  const currentLayoutName = metadata.currentLayout;
  return metadata.layouts[currentLayoutName];
});

export const selectedSeatAtom = atom((get) => {
  const selectedId = get(selectedSeatIdAtom);
  const statuses = get(seatStatusesAtom);

  if (!selectedId) return null;

  return statuses.find((status) => status.seatId === selectedId) || null;
});

export const isSeatOccupiedAtom = atom((get) => (seatId: string) => {
  const statuses = get(seatStatusesAtom);
  const status = statuses.find((s) => s.seatId === seatId);
  return status ? status.occupied : false;
});
