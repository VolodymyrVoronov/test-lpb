import * as esbuild from "esbuild-wasm";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    __esbuildInitialized?: boolean;
    __esbuildInitializePromise?: Promise<void>;
  }
}

export function useEsbuild() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      // If already initialized, we're done
      if (window.__esbuildInitialized) {
        if (!cancelled) setReady(true);
        return;
      }

      // If an initialize is already in progress, wait on it
      if (window.__esbuildInitializePromise) {
        try {
          await window.__esbuildInitializePromise;
          if (!cancelled) setReady(true);
        } catch (err) {
          if (!cancelled) setError(err as Error);
        }
        return;
      }

      // Configure the wasm URL:
      // Recommended: put esbuild.wasm in your `public/` folder so it's served at `/esbuild.wasm`.
      // Alternative: use new URL('./esbuild.wasm', import.meta.url).href if you copy the file into your build assets.
      const wasmURL = "/esbuild.wasm";

      // create and store the global init promise so multiple callers share it
      window.__esbuildInitializePromise = (async () => {
        try {
          // try worker first (better perf/nicer isolation)
          await esbuild.initialize({ wasmURL, worker: true });
          window.__esbuildInitialized = true;
        } catch (firstErr) {
          console.warn(
            "esbuild initialize with worker failed; falling back to worker: false",
            firstErr,
          );
          // fallback: try without worker (main-thread). This often avoids CORS/worker path issues in dev.
          await esbuild.initialize({ wasmURL, worker: false });
          window.__esbuildInitialized = true;
        }
      })();

      // wait for the global promise and update state
      try {
        await window.__esbuildInitializePromise;
        if (!cancelled) setReady(true);
      } catch (err) {
        if (!cancelled) setError(err as Error);
        console.error("esbuild initialization failed:", err);
      }
    };

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  return { ready, error };
}
