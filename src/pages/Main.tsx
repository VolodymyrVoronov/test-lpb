import MainLayout from "@/layouts/MainLayout";

import MainHeader from "@/components/MainHeader";
import BuilderWrapper from "@/components/BuilderWrapper";

const Main = () => {
  return (
    <MainLayout>
      <MainHeader />
      <div className="bg-green-400">Left</div>
      <BuilderWrapper>asd</BuilderWrapper>
      <div className="bg-yellow-400">Right</div>
      <div className="bg-pink-400">Footer</div>
    </MainLayout>
  );
};

export default Main;

// const { ready, error } = useEsbuild();
// const { exportPage, loading, error: exportError } = useExportLandingPage();

// return (
//   <div className="p-10 text-center h-screen w-screen flex flex-col justify-center items-center">
//     {error && (
//       <div style={{ color: "red", marginBottom: 8 }}>
//         Compiler error: {error.message}
//       </div>
//     )}

//     {exportError && (
//       <div className="text-red-600 mb-4">
//         Export error: {exportError.message}
//       </div>
//     )}

//     <Button onClick={exportPage} disabled={!ready}>
//       {!ready
//         ? "Loading Compiler..."
//         : loading
//         ? "Exporting..."
//         : "Export Landing Page"}
//     </Button>
//   </div>
// );
