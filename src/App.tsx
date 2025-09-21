import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ROUTES } from "./constants";

import Spinner from "./components/Spinner";

const Start = lazy(() => import("./pages/Start"));
const Main = lazy(() => import("./pages/Main"));

const App = () => {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <Spinner
            wrapperClassName="h-screen flex items-center justify-center"
            loaderClassName="size-5 text-primary"
          />
        }
      >
        <Routes>
          <Route path={ROUTES.START} element={<Start />} />
          <Route path={ROUTES.CONSTRUCTOR} element={<Main />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
