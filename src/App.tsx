import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ROUTES } from "./constants";

import Start from "./pages/Start";

import Spinner from "./components/Spinner";

const Main = lazy(() => import("./pages/Main"));

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.START} element={<Start />} />

        <Route
          path={ROUTES.CONSTRUCTOR}
          element={
            <Suspense
              fallback={
                <Spinner
                  wrapperClassName="h-screen flex items-center justify-center"
                  loaderClassName="size-5 text-primary"
                />
              }
            >
              <Main />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
