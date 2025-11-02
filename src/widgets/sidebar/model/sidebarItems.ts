import { Home, MessageSquare, FileText, Info, Bell, Settings } from "lucide-solid";

import type { Component, ComponentProps } from "solid-js";

export type SidebarItem = {
  icon: Component<ComponentProps<"svg">>;
  label: string;
  spacerBefore?: boolean;
};

export function getSidebarItems(): SidebarItem[] {
  return [
    { icon: Home, label: "Home" },
    { icon: MessageSquare, label: "Talk" },
    { icon: FileText, label: "Logs" },
    { icon: Info, label: "About", spacerBefore: true },
    { icon: Bell, label: "Notifications" },
    { icon: Settings, label: "Settings" },
  ];
}

