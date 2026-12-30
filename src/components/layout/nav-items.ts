import {
  LayoutDashboard,
  MessageSquareText,
  Sparkles,
  BarChart3,
  Settings,
} from "lucide-react";

export const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Feedback", href: "/feedback", icon: MessageSquareText },
  { label: "AI Assistant", href: "/ai-assistant", icon: Sparkles },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
] as const;
