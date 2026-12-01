"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FileText } from "lucide-react";

export function MobileNavigation({ isOpen, onClose, navLinks, pathname, resumePath }) {
  const reduced = useReducedMotion();
  const firstLinkRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Focus first link when menu opens
  useEffect(() => {
    if (isOpen && firstLinkRef.current) {
      firstLinkRef.current.focus();
    }
  }, [isOpen]);

  const variants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: "auto" },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          id="mobile-nav"
          initial={reduced ? false : "hidden"}
          animate="visible"
          exit={reduced ? false : "hidden"}
          variants={variants}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="overflow-hidden border-t border-border bg-background md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1 px-4 py-3">
            {navLinks.map((link, i) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={link.href}
                    onClick={onClose}
                    className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            {resumePath && !resumePath.startsWith("[") && (
              <li>
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <FileText className="h-4 w-4" />
                  Resume
                </a>
              </li>
            )}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
