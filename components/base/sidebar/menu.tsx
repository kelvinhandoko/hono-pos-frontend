import { Calendar, Home, Inbox, Search, Settings } from "lucide-react";

export const menuGroups = [
  {
    title: "General",
    items: [
      {
        title: "Home",
        url: "#",
        icon: Home,
      },
      {
        title: "Inbox",
        url: "#",
        icon: Inbox,
      },
    ],
  },
  {
    title: "Tools",
    items: [
      {
        title: "Calendar",
        url: "#",
        icon: Calendar,
      },
      {
        title: "Search",
        url: "#",
        icon: Search,
      },
    ],
  },
  {
    title: "Preferences",
    items: [
      {
        title: "Settings",
        url: "#",
        icon: Settings,
      },
    ],
  },
];
