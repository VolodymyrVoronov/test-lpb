import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import MainLayout from "@/layouts/MainLayout";

import AccordionBuilderItems from "@/components/AccordionBuilderItems";
import Builder from "@/components/Builder";
import BuilderItem from "@/components/BuilderItem";
import BuilderItems from "@/components/BuilderItems";
import BuilderWrapper from "@/components/BuilderWrapper";
import LeftSide from "@/components/LeftSide";
import MainHeader from "@/components/MainHeader";

const Main = () => {
  const [items] = useAppStore(useShallow((state) => [state.items]));

  return (
    <MainLayout>
      <MainHeader />
      <LeftSide>
        <AccordionBuilderItems />
      </LeftSide>

      <BuilderWrapper>
        <Builder>
          <BuilderItems>
            {items.map((item) => (
              <BuilderItem key={item.id} id={item.id} content={item.content} />
            ))}
          </BuilderItems>
        </Builder>
      </BuilderWrapper>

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
