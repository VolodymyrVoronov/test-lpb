import { useEsbuild } from "./hooks/useEsbuild";
import { useExportLandingPage } from "./hooks/useExportLandingPage";

import { Button } from "./components/ui/button";

const App = () => {
  const { ready, error } = useEsbuild();
  const { exportPage, loading, error: exportError } = useExportLandingPage();

  return (
    <div className="p-10 text-center h-screen w-screen flex flex-col justify-center items-center">
      {error && (
        <div style={{ color: "red", marginBottom: 8 }}>
          Compiler error: {error.message}
        </div>
      )}

      {exportError && (
        <div className="text-red-600 mb-4">
          Export error: {exportError.message}
        </div>
      )}

      <Button onClick={exportPage} disabled={!ready}>
        {!ready
          ? "Loading Compiler..."
          : loading
          ? "Exporting..."
          : "Export Landing Page"}
      </Button>
    </div>
  );
};

export default App;

