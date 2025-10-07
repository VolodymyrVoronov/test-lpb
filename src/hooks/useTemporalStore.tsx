import type { TemporalState } from "zundo";
import { useStoreWithEqualityFn } from "zustand/traditional";

import { useAppStore, type AppStoreState } from "@/store/app";

function useTemporalStore(): TemporalState<AppStoreState>;
function useTemporalStore<T>(
  selector: (state: TemporalState<AppStoreState>) => T,
): T;
function useTemporalStore<T>(
  selector: (state: TemporalState<AppStoreState>) => T,
  equality: (a: T, b: T) => boolean,
): T;
function useTemporalStore<T>(
  selector?: (state: TemporalState<AppStoreState>) => T,
  equality?: (a: T, b: T) => boolean,
) {
  return useStoreWithEqualityFn(useAppStore.temporal, selector!, equality);
}

export default useTemporalStore;
