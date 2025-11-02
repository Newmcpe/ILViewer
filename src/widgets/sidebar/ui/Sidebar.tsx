import { For } from "solid-js";
import { Dynamic } from "solid-js/web";

import { getSidebarItems } from "../model/sidebarItems";

import type { Component } from "solid-js";

export const Sidebar: Component = () => {
  const items = getSidebarItems();
  return (
    <aside class="bg-canvas col-1 row-1 flex flex-col z-100" role="navigation" aria-label="Sidebar">
      <div class="flex-1 flex flex-col">
        <For each={items}>{(item) => (
          <button type="button" class={`flex items-center justify-center w-14 h-14 relative cursor-pointer ${item.spacerBefore ? "mt-auto" : ""}`} title={item.label} aria-label={item.label}>
            <Dynamic component={item.icon} class="w-6 h-6 select-none" />
          </button>
        )}</For>
      </div>
    </aside>
  );
};

