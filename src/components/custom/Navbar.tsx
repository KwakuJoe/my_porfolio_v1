// TopGlassNav.jsx
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { NavLink } from "react-router";
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const tipClass =
  "border-0 bg-gray-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium px-0.5";

const navItems = [
  {
    label: "Home",
    to: "/",
    icon: "mdi:home-outline",
  },
  {
    label: "Projects",
    to: "/projects",
    icon: "mdi:briefcase-outline",
  },
  {
    label: "Design",
    to: "/design",
    icon: "mdi:palette-outline",
  },
  {
    label: "Contact",
    to: "/contact",
    icon: "mdi:email-outline",
  },
];

export default function TopGlassNav() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const initialTheme = savedTheme || (systemDark ? "dark" : "light");

    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  return (
    <nav
      className="
        fixed left-1/2 top-4 z-50 -translate-x-1/2
        rounded-full border border-black/10 bg-white/20
        px-2 py-1.5
        shadow-[0_8px_30px_rgba(0,0,0,0.08)]
        backdrop-blur-2xl backdrop-saturate-150
        dark:border-white/10 dark:bg-white/4
        dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]
      "
      style={{
        width: "min(88vw, 360px)",
      }}
    >
      <div
        className="
          pointer-events-none absolute inset-0 rounded-full
          bg-linear-to-b from-white/30 to-white/3
          dark:from-white/10 dark:to-white/1
        "
      />

      <div
        className="
          pointer-events-none absolute inset-x-5 top-0 h-px
          bg-linear-to-r from-transparent via-white/45 to-transparent
          dark:via-white/20
        "
      />

      <TooltipProvider delay={150}>
      <div className="relative grid grid-cols-5 gap-1">
        {navItems.map((item) => (
          <Tooltip key={item.to}>
          <TooltipTrigger
            render={(props) => (
          <NavLink
            {...props}
            to={item.to}
            end={item.to === "/"}
            aria-label={item.label}
            className={({ isActive }) =>
              `
                group relative flex h-10 items-center justify-center rounded-full
                transition-all duration-200 ease-out
                ${
                  isActive
                    ? "bg-black/10 text-black dark:bg-white/15 dark:text-white"
                    : "text-black/55 hover:bg-black/5 hover:text-black dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-white"
                }
              `
            }
          >
            <Icon
              icon={item.icon}
              width="21"
              height="21"
              className="transition-all duration-200 group-hover:-translate-y-0.5"
            />
          </NavLink>
            )}
          />
          <TooltipPopup side="bottom" sideOffset={10} className={tipClass}>
            {item.label}
          </TooltipPopup>
          </Tooltip>
        ))}

        <Tooltip>
          <TooltipTrigger
            render={(props) => (
        <button
          {...props}
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="
            group relative flex h-10 items-center justify-center rounded-full
            text-black/55 transition-all duration-200 ease-out
            hover:bg-black/5 hover:text-black
            dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-white
          "
        >
          <Icon
            icon={theme === "dark" ? "mdi:white-balance-sunny" : "mdi:moon-waning-crescent"}
            width="21"
            height="21"
            className="transition-all duration-200 group-hover:-translate-y-0.5"
          />
        </button>
            )}
          />
          <TooltipPopup side="bottom" sideOffset={10} className={tipClass}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </TooltipPopup>
        </Tooltip>
      </div>
      </TooltipProvider>
    </nav>
  );
}