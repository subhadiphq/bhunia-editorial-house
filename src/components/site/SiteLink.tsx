import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { DepartmentSlug } from "@/lib/collections";
import type { SectionSlug } from "@/lib/site";

export type SiteLinkSlug = SectionSlug | DepartmentSlug;

interface SiteLinkProps {
  slug: SiteLinkSlug;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

/** Keeps completed destinations and holding pages on one navigation contract. */
export function SiteLink({ slug, children, className, onClick }: SiteLinkProps) {
  const props = {
    className,
    activeProps: { "aria-current": "page" as const },
    ...(onClick ? { onClick } : {}),
  };

  switch (slug) {
    case "collections":
      return (
        <Link to="/collections" {...props}>
          {children}
        </Link>
      );
    case "men":
      return (
        <Link to="/collections/men" {...props}>
          {children}
        </Link>
      );
    case "women":
      return (
        <Link to="/collections/women" {...props}>
          {children}
        </Link>
      );
    case "bags":
      return (
        <Link to="/collections/bags" {...props}>
          {children}
        </Link>
      );
    case "accessories":
      return (
        <Link to="/collections/accessories" {...props}>
          {children}
        </Link>
      );
    case "footwear":
      return (
        <Link to="/collections/footwear" {...props}>
          {children}
        </Link>
      );
    case "objects":
      return (
        <Link to="/objects" {...props}>
          {children}
        </Link>
      );
    case "journal":
      return (
        <Link to="/journal" {...props}>
          {children}
        </Link>
      );
    case "the-house":
      return (
        <Link to="/the-house" {...props}>
          {children}
        </Link>
      );
    case "archive":
      return (
        <Link to="/collections/archive" {...props}>
          {children}
        </Link>
      );
    default:
      return (
        <Link to="/$section" params={{ section: slug }} {...props}>
          {children}
        </Link>
      );
  }
}
