import { lazy, Suspense, useEffect } from "react";
import { toast } from "sonner";
import { useShallow } from "zustand/react/shallow";

import { useEsbuild } from "@/hooks/useEsbuild";
import { useAppStore } from "@/store/app";

import MainLayout from "@/layouts/MainLayout";

import Builder from "@/components/Builder";
import BuilderItem from "@/components/BuilderItem";
import BuilderItems from "@/components/BuilderItems";
import BuilderWrapper from "@/components/BuilderWrapper";
import LeftSide from "@/components/LeftSide";
import RightSide from "@/components/RightSide";
import Spinner from "@/components/Spinner";

import Accordion from "@/components/default-daisyui/Accordion";
import Avatar from "@/components/default-daisyui/Avatar";
import Badge from "@/components/default-daisyui/Badge";
import Card from "@/components/default-daisyui/Card";
import Carousel from "@/components/default-daisyui/Carousel";

const AccordionBuilderItems = lazy(
  () => import("@/components/AccordionBuilderItems"),
);
const AvatarBuilderItems = lazy(
  () => import("@/components/AvatarBuilderItems"),
);
const BadgeBuilderItems = lazy(() => import("@/components/BadgeBuilderItems"));
const CardBuilderItems = lazy(() => import("@/components/CardBuilderItems"));
const CarouselBuilderItems = lazy(
  () => import("@/components/CarouselBuilderItems"),
);
const ContainerAlignmentSettings = lazy(
  () => import("@/components/ContainerAligmentSettings"),
);
const ContainerMarginSettings = lazy(
  () => import("@/components/ContainerMarginSettings"),
);
const ContainerPaddingSettings = lazy(
  () => import("@/components/ContainerPaddingSettings"),
);
const ContainerWidthSettings = lazy(
  () => import("@/components/ContainerWidthSettings"),
);
const ContainerBgImageSettings = lazy(
  () => import("@/components/ContainerBgImageSettings"),
);
const ContainerBgColorSettings = lazy(
  () => import("@/components/ContainerBgColorSettings"),
);
const ContainerItemSettings = lazy(
  () => import("@/components/ContainerItemSettings"),
);
const PageSettings = lazy(() => import("@/components/PageSettings"));
const MainHeader = lazy(() => import("@/components/MainHeader"));
const EditingDrawer = lazy(() => import("@/components/EditingDrawer"));

const Main = () => {
  const [items, id, mode, addBuilderItem, selectItem] = useAppStore(
    useShallow((state) => [
      state.items,
      state.selectedItem?.id,
      state.mode,
      state.addBuilderItem,
      state.selectItem,
    ]),
  );

  const { ready, error } = useEsbuild();

  useEffect(() => {
    if (error) {
      toast.error(error.message, {
        richColors: true,
        position: "bottom-center",
      });
    }

    if (ready) {
      toast.success("Compiler ready. You can start building!", {
        richColors: true,
        position: "bottom-center",
      });
    }
  }, [ready, error]);

  return (
    <>
      <MainLayout>
        <Suspense
          fallback={
            <Spinner
              wrapperClassName="h-full flex items-center justify-center min-h-[44px]"
              loaderClassName="size-5 text-primary"
            />
          }
        >
          <MainHeader />
        </Suspense>

        <LeftSide>
          <Suspense
            fallback={
              <Spinner
                wrapperClassName="h-full flex items-center justify-center mt-5"
                loaderClassName="size-5 text-primary"
              />
            }
          >
            <AccordionBuilderItems addBuilderItem={addBuilderItem} />
            <AvatarBuilderItems addBuilderItem={addBuilderItem} />
            <BadgeBuilderItems addBuilderItem={addBuilderItem} />
            <CardBuilderItems addBuilderItem={addBuilderItem} />
            <CarouselBuilderItems addBuilderItem={addBuilderItem} />
          </Suspense>
        </LeftSide>

        <BuilderWrapper>
          <Builder>
            <BuilderItems>
              {items.map((item) => (
                <BuilderItem
                  key={item.id}
                  id={item.id}
                  mode={mode}
                  container={item.container}
                  isSelected={item.id === id}
                  onClick={() => selectItem(item.id)}
                >
                  {item.type === "collapse" && (
                    <Accordion key={item.id} {...item} />
                  )}
                  {item.type === "avatar" && <Avatar key={item.id} {...item} />}
                  {item.type === "badge" && <Badge key={item.id} {...item} />}
                  {item.type === "card" && <Card key={item.id} {...item} />}
                  {item.type === "carousel" && (
                    <Carousel key={item.id} {...item} />
                  )}
                </BuilderItem>
              ))}
            </BuilderItems>
          </Builder>
        </BuilderWrapper>

        <RightSide>
          <Suspense
            fallback={
              <Spinner
                wrapperClassName="h-full flex items-center justify-center mt-5"
                loaderClassName="size-5 text-primary"
              />
            }
          >
            <PageSettings />
            <ContainerItemSettings />
            <ContainerWidthSettings />
            <ContainerAlignmentSettings />
            <ContainerMarginSettings />
            <ContainerPaddingSettings />
            <ContainerBgImageSettings />
            <ContainerBgColorSettings />
          </Suspense>
        </RightSide>

        <div className="bg-pink-400">Footer</div>
      </MainLayout>

      <Suspense
        fallback={
          <Spinner
            wrapperClassName="h-full flex items-center justify-center mt-5"
            loaderClassName="size-5 text-primary"
          />
        }
      >
        <EditingDrawer />
      </Suspense>
    </>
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
