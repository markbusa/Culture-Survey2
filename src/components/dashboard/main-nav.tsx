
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
import { useState, useEffect } from "react";
import { auth as clientAuth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { getUserRole } from "@/lib/auth";


export function MainNav() {
  const pathname = usePathname();
  const [role, setRole] = useState('interviewer'); // Default to the most restrictive role
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(clientAuth, async (user) => {
      if (user) {
        const userRole = await getUserRole(user.uid);
        setRole(userRole);
      } else {
        // Handle case where there is no user, maybe redirect to login
        setRole('interviewer'); 
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const surveyLink = role === 'super-admin' ? "/dashboard/survey/new" : "/dashboard/survey/templates";

  const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
    { href: surveyLink, label: "Survey", icon: ClipboardList },
    { href: "/dashboard/ai-analysis", label: "AI Analysis", icon: Bot },
    { href: "/dashboard/reports", label: "Reports", icon: FileDown },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  if (loading) {
    return null; // Or a loading skeleton
  }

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
