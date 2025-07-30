'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ClipboardList, History, LayoutList } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SurveyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    {
      href: '/dashboard/survey/new',
      label: 'New Survey',
      icon: ClipboardList,
    },
     {
      href: '/dashboard/survey/templates',
      label: 'Templates',
      icon: LayoutList,
    },
    {
      href: '/dashboard/survey/submissions',
      label: 'Submissions',
      icon: History,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          Culture Audit Survey
        </h2>
        <p className="text-muted-foreground">
          Capture and review employee feedback.
        </p>
      </div>

      <div className="flex items-center gap-2 border-b">
        {navItems.map((item) => (
          <Button
            key={item.href}
            variant="ghost"
            asChild
            className={cn(
              'rounded-none border-b-2 border-transparent hover:bg-muted/50',
              pathname === item.href &&
                'border-primary text-primary hover:border-primary hover:text-primary'
            )}
          >
            <Link href={item.href}>
              <item.icon className="mr-2 h-4 w-4" />
              {item.label}
            </Link>
          </Button>
        ))}
      </div>
      {children}
    </div>
  );
}
