"use client";

import { Briefcase, FlaskConical, House, Layers, Mail, Moon, Route, Sun, User } from "lucide-react";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { Dock, DockIcon } from "@/components/ui/dock";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { buttonVariants } from "@/components/ui/button";
import { toggleTheme, useIsDark } from "@/components/ThemeToggle";
import { person } from "@/content/data";
import { cn } from "@/lib/utils";

const sections = [
  { href: "#home", label: "Home", Icon: House },
  { href: "#about", label: "About", Icon: User },
  { href: "#work", label: "Work", Icon: Briefcase },
  { href: "#research", label: "Research", Icon: FlaskConical },
  { href: "#skills", label: "Skills", Icon: Layers },
  { href: "#experience", label: "Experience", Icon: Route },
];

const social = [
  { href: person.links.github, label: "GitHub", Icon: GitHubLogoIcon },
  { href: person.links.linkedin, label: "LinkedIn", Icon: LinkedInLogoIcon },
  { href: "#contact", label: "Contact", Icon: Mail },
];

const iconBtn = cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-10 rounded-full");

/** Floating dock, bottom centre. */
export function NavDock() {
  const dark = useIsDark();
  return (
    <nav aria-label="Primary" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <Dock iconSize={40} iconMagnification={52} iconDistance={110} className="pointer-events-auto mt-0 bg-background/80 shadow-lg shadow-black/5 supports-[backdrop-filter]:bg-background/70">
        {sections.map(({ href, label, Icon }) => (
          <DockIcon key={label}>
            <Tooltip>
              <TooltipTrigger asChild>
                <a href={href} aria-label={label} className={iconBtn}>
                  <Icon className="size-[18px]" />
                </a>
              </TooltipTrigger>
              <TooltipContent side="top">{label}</TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}
        <Separator orientation="vertical" className="mx-0.5 h-full" />
        {social.map(({ href, label, Icon }) => (
          <DockIcon key={label} className="hidden sm:flex">
            <Tooltip>
              <TooltipTrigger asChild>
                <a href={href} aria-label={label} className={iconBtn} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <Icon className="size-[18px]" />
                </a>
              </TooltipTrigger>
              <TooltipContent side="top">{label}</TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}
        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <button type="button" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className={iconBtn}>
                {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
              </button>
            </TooltipTrigger>
            <TooltipContent side="top">{dark ? "Light mode" : "Dark mode"}</TooltipContent>
          </Tooltip>
        </DockIcon>
      </Dock>
    </nav>
  );
}
