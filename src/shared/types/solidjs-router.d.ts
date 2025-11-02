declare module "@solidjs/router" {
  import type { Component, JSX } from "solid-js";
  export const Route: Component<{ path: string; component: Component; children?: JSX.Element }>;
  export const Navigate: Component<{ href: string }>;
}


