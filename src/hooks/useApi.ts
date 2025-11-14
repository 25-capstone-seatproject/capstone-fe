import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSetAtom } from "jotai";
import { seatApi } from "../api/seatApi";
import { seatMetadataAtom, seatStatusesAtom } from "../store/atoms";

export function useSeatMetadata() {
  const setSeatMetadata = useSetAtom(seatMetadataAtom);

  const query = useQuery({
    queryKey: ["seatMetadata"],
    queryFn: seatApi.getSeatMetadata,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  if (query.status == "success") {
    setSeatMetadata(query.data);
  }
  return query;
}

export function useSeatStatus() {
  const setSeatStatuses = useSetAtom(seatStatusesAtom);

  const query = useQuery({
    queryKey: ["seatStatus"],
    queryFn: seatApi.getAllSeatStatuses,
    staleTime: 30 * 1000, // 30 seconds
  });
  if (query.status == "success") {
    setSeatStatuses(query.data);
  }
  return query;
}

export function useUpdateSeatStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ seatId, occupied }: { seatId: string; occupied: boolean }) =>
      seatApi.updateSeatStatus(seatId, occupied),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seatStatus"] });
    },
  });
}
