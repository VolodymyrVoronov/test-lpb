import * as esbuild from "esbuild-wasm";
import { saveAs } from "file-saver";
import JSZip from "jszip";
import { Button } from "./components/ui/button";
import { useEsbuild } from "./hooks/useEsbuild";

const DEMO_APP = `
export default function Demo() {
  return (
    <div className="p-10 text-center h-screen w-screen flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold text-blue-600">Hello from Builder!</h1>
      <p className="mt-2 text-gray-600">This page was bundled in-browser 🎉</p>
      <p className="mt-2 text-gray-600">Click export to generate a static bundle.</p>
      
      <div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Export
        </button>
      </div>
    </div>
  );
}
`;

const App = () => {
  const { ready, error } = useEsbuild();

  const handleExport = async () => {
    if (!ready) return;

    const result = await esbuild.build({
      bundle: true,
      write: false,
      format: "iife",
      globalName: "AppBundle",
      jsx: "transform",
      jsxFactory: "React.createElement",
      jsxFragment: "React.Fragment",
      external: ["react", "react-dom"],
      stdin: {
        contents: DEMO_APP,
        resolveDir: "/",
        sourcefile: "app.jsx",
        loader: "jsx",
      },
    });

    const js = result.outputFiles[0].text;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Exported Page</title>

          <!-- Daisy UI CDN -->
          <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
          <link href="https://cdn.jsdelivr.net/npm/daisyui@5/themes.css" rel="stylesheet" type="text/css" />

          <!-- Tailwind CSS CDN -->
          <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
          </head>
        <body>
          <div id="root"></div>
          
          <!-- React + ReactDOM CDN -->
          <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
          <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>

          <!-- Run the bundled app once ReactDOM is ready -->
          <script>
            ${js}

            const App = AppBundle.default;
            ReactDOM.createRoot(document.getElementById("root")).render(
              React.createElement(App)
            );
          </script>
        </body>
      </html>
    `;

    const zip = new JSZip();
    zip.file("index.html", html);

    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, "landing-page.zip");
  };

  return (
    <div className="p-10 text-center h-screen w-screen flex flex-col justify-center items-center">
      {error && (
        <div style={{ color: "red", marginBottom: 8 }}>
          Compiler error: {error.message}
        </div>
      )}
      <Button onClick={handleExport} disabled={!ready}>
        {ready ? "Export Landing Page" : "Loading Compiler..."}
      </Button>
    </div>
  );
};

export default App;

