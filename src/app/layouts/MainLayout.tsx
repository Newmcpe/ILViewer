import { ActionHeader } from "@widgets/action-header";
import { EditsStream } from "@widgets/edits-stream";
import { Sidebar } from "@widgets/sidebar";
import { StatusBar } from "@widgets/status-bar";

import type { Component, ParentProps } from "solid-js";

export const MainLayout: Component<ParentProps> = (props) => {
  return (
    <div class="fixed inset-0 bg-canvas-muted text-content">
      <div class="grid grid-cols-[56px_250px_1fr] grid-rows-[calc(100%-26px)_26px] w-full h-full">
        <Sidebar />

        <section class="bg-surface col-2 row-1 flex flex-col min-h-0">
          <ActionHeader title="Default" />
          <EditsStream />
          <div class="flex-1 overflow-hidden" />
        </section>

        <main class="col-3 row-1 bg-canvas-muted text-content">
          {props.children}
        </main>

        <StatusBar />
      </div>
    </div>
  );
};

