/* @refresh reload */
// @ts-expect-error - Router is exported but TypeScript has issues resolving it with current module resolution
import { Router } from "@solidjs/router";
import { render } from "solid-js/web";

import { AppProviders } from "@app/providers/AppProviders";
import { AppRoutes } from "@app/routes";

import "@styles/tailwind.css";

const Root = () => (
  <AppProviders>
    <Router>
      <AppRoutes />
    </Router>
  </AppProviders>
);

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element with id 'root' was not found");
}

render(() => <Root />, root);

