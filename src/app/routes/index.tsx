import { Navigate, Route } from "@solidjs/router";
import { lazy, Suspense } from "solid-js";

const MainLayout = lazy(() =>
  import("@app/layouts").then((m) => ({ default: m.MainLayout }))
);

const IndexPage = lazy(() =>
  import("@pages/index").then((m) => ({ default: m.Welcome }))
);

const DiffPage = lazy(() =>
  import("@pages/diff").then((m) => ({ default: m.DiffPage }))
);

const RedirectHome = () => <Navigate href="/" />;

export function AppRoutes() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <Route path="/" component={MainLayout}>
        <Route path="/" component={IndexPage} />
        <Route path="/diff" component={DiffPage} />
      </Route>
      <Route path="*" component={RedirectHome} />
    </Suspense>
  );
}

