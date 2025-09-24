import MainLayout from "@/layouts/MainLayout";

import MainHeader from "@/components/MainHeader";
import BuilderWrapper from "@/components/BuilderWrapper";

const Main = () => {
  return (
    <MainLayout>
      <MainHeader />
      <div className="bg-green-400">Left</div>
      <BuilderWrapper>
        Builder
        <div>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem rem
          quod animi dicta obcaecati deserunt nobis cum ex fuga. Inventore,
          incidunt. Repudiandae nemo suscipit saepe. Repudiandae repellendus
          libero assumenda dignissimos. Eos recusandae numquam voluptate maxime
          deleniti, quam necessitatibus tempore. Omnis, sunt placeat.
          Consectetur vitae provident atque ipsa placeat natus iusto, laudantium
          numquam minus? Aliquid harum sed facilis minus doloremque odio.
          Nesciunt consequatur inventore ipsam odit error eius voluptatibus,
          atque recusandae blanditiis rerum. Nihil, error dolorum explicabo
          libero ab alias quo nostrum pariatur necessitatibus reiciendis dicta
          voluptatem architecto doloribus dolorem repellendus! Excepturi nam non
          culpa suscipit, dolore nesciunt tempora facere reprehenderit
          necessitatibus aspernatur enim nemo in, soluta ullam, ipsum amet cum
          ut nulla at! Vitae reiciendis ad voluptatibus ipsum rem iure?
          Repellendus ullam et quisquam eum cum enim mollitia rerum eaque quis
          perferendis earum consectetur officiis, fugit neque error fugiat ut
          officia, vero molestiae beatae corporis amet incidunt commodi.
          Consectetur, blanditiis.
        </div>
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
