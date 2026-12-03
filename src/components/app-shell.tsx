import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  FileSearch,
  LayoutDashboard,
  Map,
  Menu,
  MessagesSquare,
  Sparkles,
  Target,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/resume-analyzer", label: "Resume analyzer", icon: FileSearch },
  { to: "/job-matcher", label: "Job matcher", icon: Target },
  { to: "/skill-gap-analysis", label: "Skill gap analysis", icon: ChartNoAxesCombined },
  { to: "/interview-preparation", label: "Interview prep", icon: MessagesSquare },
  { to: "/career-roadmap", label: "Career roadmap", icon: Map },
  { to: "/application-tracker", label: "Applications", icon: BriefcaseBusiness },
] as const;

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Workspace" className="space-y-1">
      <p className="mb-3 px-3 text-xs font-semibold uppercase text-muted-foreground">Workspace</p>
      {navigationItems.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          activeOptions={{ exact: true }}
          onClick={onNavigate}
          className="flex min-h-10 items-center gap-3 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:font-semibold data-[status=active]:text-secondary-foreground"
        >
          <item.icon aria-hidden="true" className="size-[18px] shrink-0" />
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Sparkles aria-hidden="true" className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-sm font-bold text-foreground">
          Career Copilot
        </span>
        <span className="block text-xs text-muted-foreground">AI workspace</span>
      </span>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (router) => router.location.pathname });
  const currentPage = navigationItems.find((item) => item.to === pathname)?.label ?? "Workspace";

  return (
    <div className="min-h-screen bg-background md:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar px-4 py-6 md:flex">
        <div className="px-2 pb-9">
          <BrandMark />
        </div>
        <NavigationLinks />
        <div className="mt-auto border-t border-sidebar-border pt-5">
          <div className="flex items-center gap-3 px-2">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
              AM
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-sidebar-foreground">
                Alex Morgan
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                Student profile
              </span>
            </span>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-border bg-background px-4 sm:px-6 lg:px-9">
          <div className="flex min-w-0 items-center gap-3">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  aria-label="Open navigation menu"
                  className="md:hidden"
                  size="icon"
                  variant="ghost"
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-72 max-w-[85vw] p-5" side="left">
                <SheetHeader className="mb-8 pr-8 text-left">
                  <SheetTitle>
                    <BrandMark />
                  </SheetTitle>
                </SheetHeader>
                <NavigationLinks onNavigate={() => setMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>
            <div className="hidden h-6 w-px bg-border sm:block md:hidden" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{currentPage}</p>
              <p className="hidden text-xs text-muted-foreground sm:block">
                Your student career workspace
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden text-sm font-medium text-foreground sm:block">Alex Morgan</span>
            <span
              aria-label="Alex Morgan profile"
              className="flex size-9 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground"
              role="img"
            >
              AM
            </span>
          </div>
        </header>
        <main className="w-full flex-1">
          <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}