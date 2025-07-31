
'use client'

import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Icons } from "@/components/icons";
import { LayoutGrid, Bot, FileDown, Settings, ClipboardList } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// In a real app, this would come from an authentication context
const useUserRole = () => {
    return 'super-admin'; // or 'super-admin'
}

export function MainNav() {
  const pathname = usePathname();
  const role = useUserRole();

  const surveyLink = role === 'super-admin' ? "/dashboard/survey/new" : "/dashboard/survey/templates";

  const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
    { href: surveyLink, label: "Survey", icon: ClipboardList },
    { href: "/dashboard/ai-analysis", label: "AI Analysis", icon: Bot },
    { href: "/dashboard/reports", label: "Reports", icon: FileDown },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2 p-2">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-semibold">Culture Compass</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith('/dashboard/survey') && item.label === 'Survey' ? true : pathname === item.href}
                tooltip={{ children: item.label, side: "right", align: "center" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
