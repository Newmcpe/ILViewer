import { For, type Component } from "solid-js";

type Edit = {
  id: string;
  threatScore: number;
  wiki: string;
  changeCount: number;
  pageTitle: string;
  ipAddress: string;
};

const mockEdits: Edit[] = [
  {
    id: "1",
    threatScore: 94,
    wiki: "ruwiki",
    changeCount: 13,
    pageTitle: "Гусь-Хрустальный",
    ipAddress: "194.67.55.233",
  },
];

export const EditsStream: Component = () => {
  return (
    <div class="overflow-y-auto">
      <For each={mockEdits}>
        {(edit) => (
          <a
            href={`/diff?edit=${edit.id}`}
            class="block px-2 py-2 hover:bg-canvas transition-colors text-content font-normal no-underline hover:opacity-100"
          >
            <div class="flex items-start">
              <div class="w-4 shrink-0 flex flex-col items-center">
                <div class="mt-0.5 size-4 rounded bg-red text-xss text-white flex items-center justify-center">
                  {edit.threatScore}
                </div>
              </div>
              <div class="flex-1 px-1">
                <div class="text-sm whitespace-nowrap overflow-hidden text-ellipsis">
                  <span>{edit.wiki}</span>
                  <span class={`ml-1 ${edit.changeCount > 0 ? "text-green" : "text-red"}`}>
                    ({edit.changeCount > 0 ? "+" : ""}{edit.changeCount})
                  </span>
                </div>
                <div class="text-[11px] opacity-90 whitespace-nowrap overflow-hidden text-ellipsis">
                  {edit.pageTitle}
                </div>
                <div class="text-[11px] opacity-40 whitespace-nowrap overflow-hidden text-ellipsis">
                  {edit.ipAddress}
                </div>
              </div>
            </div>
          </a>
        )}
      </For>
    </div>
  );
};

