import { Home, MessageSquare, FileText, Info, Bell, Settings } from "lucide-solid";

import type { Component, ComponentProps } from "solid-js";

export type SidebarItem = {
  icon: Component<ComponentProps<"svg">>;
  label: string;
  spacerBefore?: boolean;
};

export function getSidebarItems(): SidebarItem[] {
  return [
    { icon: Home, label: "Главная" },
    { icon: MessageSquare, label: "Обсуждение" },
    { icon: FileText, label: "Журналы" },
    { icon: Info, label: "О программе", spacerBefore: true },
    { icon: Bell, label: "Уведомления" },
    { icon: Settings, label: "Настройки" },
  ];
}

