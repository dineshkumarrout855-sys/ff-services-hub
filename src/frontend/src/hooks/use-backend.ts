import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMemo } from "react";
import { type ExternalBlob, createActor } from "../backend";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CANISTER_ID = (import.meta as any).env?.VITE_CANISTER_ID_BACKEND as
  | string
  | undefined;

const noopUpload = async (_file: ExternalBlob): Promise<Uint8Array> => {
  throw new Error("File upload not supported");
};
const noopDownload = async (_file: Uint8Array): Promise<ExternalBlob> => {
  throw new Error("File download not supported");
};

export function useActor() {
  const { identity, isAuthenticated } = useInternetIdentity();
  const isFetching = !isAuthenticated && !CANISTER_ID;

  const actor = useMemo(() => {
    if (!CANISTER_ID) return null;
    return createActor(CANISTER_ID, noopUpload, noopDownload, {
      agentOptions: identity ? { identity } : undefined,
    });
  }, [identity]);

  return { actor, isFetching };
}
