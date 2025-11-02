import type { Component } from "solid-js";

export const Presets: Component = () => {
  return (
    <div class="px-2 py-2">
      <div class="flex items-start">
        <div class="w-4 shrink-0 flex flex-col items-center">
          <div class="mt-0.5 w-4 h-4 rounded bg-(--color-negative) text-[11px] text-white leading-4 text-center">94</div>
        </div>
        <div class="flex-1 px-1">
          <div class="text-sm whitespace-nowrap overflow-hidden text-ellipsis">
            <span>ruwiki</span>
            <span class="ml-1 text-positive">(+13)</span>
          </div>
          <div class="text-[11px] opacity-90 whitespace-nowrap overflow-hidden text-ellipsis">Гусь-Хрустальный</div>
          <div class="text-[11px] opacity-40 whitespace-nowrap overflow-hidden text-ellipsis">194.67.55.233</div>
        </div>
      </div>
    </div>
  );
};

