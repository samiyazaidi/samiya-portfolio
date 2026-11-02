
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp, LayoutGrid, Mail, Phone, X } from "lucide-react";
import { SiGithub as Github } from "react-icons/si";
import { FaLinkedinIn as Linkedin } from "react-icons/fa6";
import { links } from "../../data/links";
import { safeDestination } from "../../lib/placeholders";
import {
  CONTACT_EMAIL,
  confirmPhoneClick,
  getPhoneHref,
} from "../../utils/contactActions";

export const professionalIcons = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  phone: Phone,
};

function getLinkDetail(id: string, value: string, href: string | null) {
  if (value.trim()) return value;
  if (!href) return "Not configured";
  if (id === "email") return href.replace(/^mailto:/i, "");
  if (id === "phone") return href.replace(/^tel:/i, "");
  return "Open profile";
}

type PopoverPosition = {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
};

export function QuickLinksPopover() {
  const [open, setOpen] = useState(false);
  const [popoverPosition, setPopoverPosition] =
    useState<PopoverPosition | null>(null);

  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const professionalLinks = useMemo(
    () =>
      links.professional.map((link) => ({
        ...link,
        destination:
          link.id === "email"
            ? `mailto:${CONTACT_EMAIL}`
            : link.id === "phone"
              ? getPhoneHref(link.value)
              : safeDestination(link.href),
      })),
    [],
  );

  // Keep the popover within the viewport and aligned with its trigger.
  useEffect(() => {
    if (!open) return;

    const updatePosition = () => {
      const button = trigger.current;
      if (!button) return;

      const rect = button.getBoundingClientRect();

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      const gutter = 12;
      const width = Math.min(465, viewportWidth - gutter * 2);

      // Align to the trigger when possible, otherwise clamp to screen edges.
      const left = Math.max(
        gutter,
        Math.min(
          rect.right - width,
          viewportWidth - width - gutter,
        ),
      );

      const belowTop = rect.bottom + 12;

      const spaceBelow = viewportHeight - belowTop - gutter;
      const spaceAbove = rect.top - gutter * 2;

      // Open upward when there is not enough space below.
      const openAbove = spaceBelow < 280 && spaceAbove > spaceBelow;

      const availableSpace = openAbove ? spaceAbove : spaceBelow;

      const maxHeight = Math.max(
        120,
        Math.min(560, availableSpace),
      );

      const top = openAbove
        ? rect.top - gutter - maxHeight
        : belowTop;

      setPopoverPosition({
        top,
        left,
        width,
        maxHeight,
      });
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (
        !root.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener(
        "pointerdown",
        closeOnOutsidePointer,
      );
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={root} className="relative z-50">
      {/* Trigger */}
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="quick-links-popover"
        className={`inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-2 sm:gap-3 rounded-full px-4 sm:px-5 text-sm font-semibold transition-colors focus-visible:outline-accent-strong ${
          open
            ? "bg-primary text-dark-primary"
            : "bg-dark-primary text-on-dark hover:bg-tertiary"
        }`}
      >
        <span>Quick Links</span>

        {open ? (
          <ChevronUp size={18} aria-hidden="true" />
        ) : (
          <LayoutGrid size={17} aria-hidden="true" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.section
            id="quick-links-popover"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="region"
            aria-label="Quick links and contact destinations"
            className="fixed z-[60] overflow-y-auto overscroll-contain rounded-[22px] sm:rounded-[26px] border border-accent/25 bg-surface p-4 sm:p-5 md:p-7 text-text-primary shadow-2xl shadow-dark-secondary/20"
            style={{
              top: popoverPosition?.top ?? 12,
              left: popoverPosition?.left ?? 12,
              width: popoverPosition?.width ?? "calc(100vw - 24px)",
              maxHeight: popoverPosition?.maxHeight ?? "75dvh",
              visibility: popoverPosition ? "visible" : "hidden",
            }}
          >
            {/* Header */}
            <div className="mb-4 sm:mb-5 flex items-center justify-between gap-3 sm:gap-4">
              <h2 className="font-display text-[27px] leading-tight text-dark-primary sm:text-[34px]">
                A little closer.
              </h2>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  trigger.current?.focus();
                }}
                aria-label="Close Quick Links"
                className="flex size-9 shrink-0 items-center justify-center rounded-full text-dark-primary transition hover:bg-secondary focus-visible:outline-accent-strong"
              >
                <X size={21} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            {/* Links */}
            <div className="space-y-1.5">
              {professionalLinks.map((link) => {
                const Icon =
                  professionalIcons[
                    link.id as keyof typeof professionalIcons
                  ];

                if (!Icon) return null;

                const detail = getLinkDetail(
                  link.id,
                  link.value,
                  link.destination,
                );

                const rowClassName =
                  "flex min-h-[68px] sm:min-h-[76px] items-center gap-3 sm:gap-4 rounded-xl sm:rounded-2xl bg-secondary px-3.5 sm:px-4 md:px-5 py-3 sm:py-3.5 transition-colors";

                const contents = (
                  <>
                    <span className="flex size-7 shrink-0 items-center justify-center text-accent-strong">
                      <Icon size={22} aria-hidden="true" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm sm:text-base font-semibold leading-5 text-accent-strong">
                        {link.label}
                      </span>

                      <span className="mt-1 block break-words text-xs sm:text-sm leading-5 text-accent-strong/75">
                        {detail}
                      </span>
                    </span>
                  </>
                );

                if (!link.destination) {
                  return (
                    <div
                      key={link.id}
                      className={`${rowClassName} cursor-default`}
                      aria-label={`${link.label}: ${detail}`}
                    >
                      {contents}
                    </div>
                  );
                }

                return (
                  <a
                    key={link.id}
                    href={link.destination}
                    onClick={(event) => {
                      if (link.id === "phone") {
                        confirmPhoneClick(event, link.value);
                      }
                    }}
                    target={
                      link.destination.startsWith("https:")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      link.destination.startsWith("https:")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={`${rowClassName} hover:bg-tertiary/60 focus-visible:outline-accent-strong`}
                  >
                    {contents}
                  </a>
                );
              })}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
