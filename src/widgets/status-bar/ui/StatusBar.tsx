import { createSignal, onCleanup, onMount, type Component } from "solid-js";

import eyeIcon from "@shared/assets/icons/eye-filled.svg";
import pencilIcon from "@shared/assets/icons/pencil-filled.svg";
import reportIcon from "@shared/assets/icons/report-filled.svg";
import rollbackIcon from "@shared/assets/icons/rollback-filled.svg";
import tagIcon from "@shared/assets/icons/tag-filled.svg";
import warningIcon from "@shared/assets/icons/warning-filled.svg";

export const StatusBar: Component = () => {
  const [timeFormat, setTimeFormat] = createSignal<"long" | "short">("long");
  const [timeLabel, setTimeLabel] = createSignal("");

  const updateTime = () => {
    const locale = navigator.language || "ru-RU";
    const now = new Date();
    if (timeFormat() === "long") {
      const formatter = new Intl.DateTimeFormat(locale, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "UTC",
      });
      setTimeLabel(formatter.format(now));
    } else {
      const formatter = new Intl.DateTimeFormat(locale, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "UTC",
      });
      setTimeLabel(formatter.format(now));
    }
  };

  onMount(() => {
    updateTime();
    const timerId = setInterval(updateTime, 1000);
    onCleanup(() => clearInterval(timerId));
  });

  return (
    <footer class="col-[1/_span_3] row-2 h-[26px] bg-canvas text-xs leading-none z-100 flex items-center px-2 shadow-(--shadow-outline) border-t border-divider" aria-label="Строка состояния">
      <div class="flex items-center text-white/80">
        <button type="button" class=" h-full flex items-center cursor-pointer">
          <div class="mr-2 w-2.5 h-2.5 rounded-full bg-green-400 block" />
          <span>Подключено к потоку</span>
        </button>

        <div class="ml-2 px-2 h-full flex items-center">
          <img src={eyeIcon} alt="Просмотрено" class="block w-3 h-3 mr-1.5 opacity-60 filter invert" />
          <span>0</span>
        </div>

        <button type="button" class="px-2 h-full flex items-center cursor-pointer">
          <img src={rollbackIcon} alt="Откаты" class="block w-3 h-3 mr-1.5 opacity-60 filter invert" />
          <span>0</span>
        </button>

        <div class="px-0 h-full flex items-center"><span class="block font-bold">·</span></div>

        <button type="button" class="px-2 h-full flex items-center cursor-pointer">
          <span>0</span>
        </button>

        <div class="px-2 h-full flex items-center">
          <img src={tagIcon} alt="Удаления" class="block w-3 h-3 mr-1.5 opacity-60 filter invert" />
          <span>0</span>
        </div>

        <div class="px-2 h-full flex items-center">
          <img src={pencilIcon} alt="Правки" class="block w-3 h-3 mr-1.5 opacity-60 filter invert" />
          <span>0</span>
        </div>

        <div class="px-2 h-full flex items-center">
          <img src={warningIcon} alt="Предупреждения" class="block w-3 h-3 mr-1.5 opacity-60 filter invert" />
          <span>0</span>
        </div>

        <div class="px-2 h-full flex items-center">
          <img src={reportIcon} alt="Сообщения" class="block w-3 h-3 mr-1.5 opacity-60 filter invert" />
          <span>0</span>
        </div>
      </div>

      <button type="button" class="cursor-pointer ml-auto px-2 h-full flex items-center text-white/80 hover:text-white" onClick={() => { setTimeFormat(timeFormat() === "long" ? "short" : "long"); updateTime(); }}>
        {timeLabel() || "Time"}
      </button>
    </footer>
  );
};

