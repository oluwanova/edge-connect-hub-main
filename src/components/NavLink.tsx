///edge-connect-hub-main\src\components\NavLink.tsx
import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  className?: string | ((props: { isActive: boolean; isPending: boolean }) => string);
  children?: React.ReactNode;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ className, children, to, ...props }, ref) => {
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) =>
          cn(
            // CORE STYLES - Matches your meticulous dashboard buttons
            "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-500",
            "h-10 px-4",
            // INACTIVE STATE
            "text-gray-500 hover:text-white hover:bg-slate-900/50",
            // ACTIVE STATE - High contrast Gold/Black
            isActive && "text-gold-500 bg-gold-500/10 font-black border border-gold-500/20 shadow-lg shadow-gold-500/5",
            typeof className === "function" ? className({ isActive, isPending }) : className
          )
        }
        {...props}
      >
        {children}
      </RouterNavLink>
    );
  }
);

NavLink.displayName = "NavLink";

export { NavLink };