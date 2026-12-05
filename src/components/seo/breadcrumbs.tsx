import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  align?: "left" | "center";
  className?: string;
}

export function Breadcrumbs({
  items,
  align = "left",
  className,
}: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={[
        "flex items-center gap-2 text-sm text-muted-foreground",
        align === "center" ? "justify-center" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span
            key={`${item.href}-${index}`}
            className="flex items-center gap-2"
          >
            {index > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0" />}
            {isLast ? (
              <span className="text-foreground font-medium" aria-current="page">
                {item.name}
              </span>
            ) : (
              <Link
                href={item.href}
                className="hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
