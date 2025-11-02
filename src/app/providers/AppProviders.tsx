import { QueryClient, QueryClientProvider } from "@tanstack/solid-query";

import type { ParentProps } from "solid-js";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export function AppProviders(props: ParentProps) {
  return <QueryClientProvider client={queryClient}>{props.children}</QueryClientProvider>;
}

