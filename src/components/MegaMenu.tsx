"use client";
import Image from "next/image";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  Menu as MenuIcon,
  X,
} from "lucide-react";

export type MegaMenuLink = {
  label: string;
  href: string;
};

export type MegaMenuSection = {
  title?: string;
  links: MegaMenuLink[];
};

export type MegaMenuItem = {
  label: string;
  href?: string;
  sections: [MegaMenuSection, MegaMenuSection];
  featured: {
    image: string;
    imageAlt: string;
    description: string;
    label: string;
    href: string;
  };
};

type MegaMenuProps = {
  logo: ReactNode;
  items: MegaMenuItem[];
  giftsHref?: string;
  donateHref?: string;
  onSearch?: () => void;
  headerHeight?: number;
};

export default function MegaMenu({
  logo,
  items,
  giftsHref = "/gifts",
  donateHref = "/donate",
  onSearch,
  headerHeight = 82,
}: MegaMenuProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileActive, setMobileActive] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const panelId = useId();

  const activeItem = items.find((item) => item.label === activeMenu);

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileActive(null);
  };


  useEffect(() => {
  setActiveMenu(null);
  setMobileOpen(false);
  setMobileActive(null);
}, [pathname]);

  useEffect(() => {
    if (!activeMenu && !mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenus();
        return;
      }

      if (event.key === "Tab" && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeMenu, mobileOpen]);

  const toggleDesktopMenu = (label: string) => {
    setActiveMenu((current) => (current === label ? null : label));
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[60] h-[82px] border-b border-neutral-200 bg-white"
        style={{ height: headerHeight }}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center px-5 md:px-10">
          <Link
            href="/"
            aria-label="Go to homepage"
            className="mr-8 flex shrink-0 items-center"
            onClick={closeMenus}
          >
            {logo}
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden h-full items-center gap-8 lg:flex"
          >
            {items.map((item) => {
              const isActive = activeMenu === item.label;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => toggleDesktopMenu(item.label)}
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  className={`relative flex h-full items-center gap-2 text-[16px] cursor-pointer font-medium transition-colors ${
                    isActive
                      ? "text-[#c83d29]"
                      : "text-neutral-900 hover:text-[#c83d29]"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <ChevronUp size={17} />
                  ) : (
                    <ChevronDown size={17} />
                  )}
                  <span
                    className={`absolute bottom-[23px] left-0 h-[2px] bg-[#c83d29] transition-all ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="ml-auto hidden items-center gap-4 lg:flex">
            <button
              type="button"
              aria-label="Search"
              onClick={onSearch}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-800 hover:bg-neutral-100"
            >
              <Search size={21} />
            </button>

            <Link
              href={giftsHref}
              className="rounded-full bg-[#751b0d] px-8 py-3 text-[16px] font-semibold text-white transition hover:bg-[#581307]"
            >
              Gifts
            </Link>

            <Link
              href={donateHref}
              className="rounded-full bg-[#cf402b] px-8 py-3 text-[16px] font-semibold text-white transition hover:bg-[#a92e1c]"
            >
              Donate
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="ml-auto flex items-center gap-3 lg:hidden">
            <button
              type="button"
              aria-label="Search"
              onClick={onSearch}
              className="rounded-full border border-neutral-300 p-2.5"
            >
              <Search size={20} />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((value) => !value)}
              className="rounded-full border border-neutral-300 p-2.5"
            >
              {mobileOpen ? <X size={21} /> : <MenuIcon size={21} />}
            </button>
          </div>
        </div>
      </header>

      {/* Desktop backdrop */}
      <AnimatePresence>
        {activeMenu && (
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeMenus}
            className="fixed inset-x-0 bottom-0 z-[40] bg-black/45 backdrop-blur-[5px] lg:block hidden"
            style={{ top: headerHeight }}
          />
        )}
      </AnimatePresence>

      {/* Desktop mega menu */}
      <AnimatePresence mode="wait">
        {activeItem && (
          <motion.div
            key={activeItem.label}
            id={panelId}
            ref={menuRef}
            role="region"
            aria-label={`${activeItem.label} menu`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 z-[50] hidden overflow-y-auto bg-white lg:block"
            style={{
              top: headerHeight,
              maxHeight: `calc(100dvh - ${headerHeight}px)`,
              minHeight: "min(562px, calc(100dvh - 82px))",
            }}
          >
            <div className="mx-auto grid max-w-[1112px] grid-cols-[1fr_1fr_1.12fr] gap-12 px-0 py-16">
              {activeItem.sections.map((section, index) => (
                <div key={`${activeItem.label}-${index}`}>
                  {section.title && (
                    <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                      {section.title}
                    </h2>
                  )}

                  <ul className="space-y-[17px]">
                    {section.links.map((link, index) => (
                      <li key={`${link.label}-${index}`}>
                        <Link
                          href={link.href}
                          onClick={closeMenus}
                          className="text-[18px] leading-7 text-neutral-800 underline decoration-[1px] underline-offset-[4px] transition hover:text-[#c83d29] cursor-pointer"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {index === 0 && (
                    <Link
                      href={activeItem.href || "#"}
                      onClick={closeMenus}
                      className="mt-8 inline-flex rounded-full border-2 border-neutral-900 px-5 py-3 text-[17px] font-semibold transition hover:bg-neutral-900 hover:text-white"
                    >
                      Explore {activeItem.label}
                    </Link>
                  )}
                </div>
              ))}

              <div>
                <Link
                  href={activeItem.featured.href}
                  onClick={closeMenus}
                  className="group block"
                >
                  <div className="overflow-hidden rounded-[4px]">

                      <Image
                                              src={activeItem.featured.image}
                                              alt="Emeka Anaebonam Foundation"
                                              width={170}
                                              height={58}
                                              priority
                                              className="h-auto w-[145px] object-contain"
                                            />
                  </div>

                  <p className="mt-8 text-[16px] leading-[1.55] text-neutral-800">
                    {activeItem.featured.description}
                  </p>

                  <span className="mt-6 inline-flex rounded-full border-2 border-neutral-900 px-5 py-3 text-[17px] font-semibold transition group-hover:bg-neutral-900 group-hover:text-white">
                    {activeItem.featured.label}
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenus}
              className="fixed inset-0 z-[40] bg-black/40 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              ref={menuRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
              className="fixed bottom-0 right-0 z-[50] w-full overflow-y-auto bg-white px-6 pb-10 pt-6 lg:hidden"
              style={{ top: headerHeight }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="divide-y divide-neutral-200">
                {items.map((item) => {
                  const expanded = mobileActive === item.label;

                  return (
                    <div key={item.label} className="py-4">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileActive(expanded ? null : item.label)
                        }
                        aria-expanded={expanded}
                        className="flex w-full items-center justify-between text-left text-xl font-semibold cursor-pointer"
                      >
                        {item.label}
                        {expanded ? (
                          <ChevronUp size={21} />
                        ) : (
                          <ChevronDown size={21} />
                        )}
                      </button>

                      <AnimatePresence>
                        {expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="grid gap-7 pb-4 pt-5">
                              {item.sections.map((section, index) => (
                                <div key={`${index}-${index}`}>
                                  {section.title && (
                                    <h3 className="mb-3 text-sm font-semibold uppercase text-neutral-500">
                                      {section.title}
                                    </h3>
                                  )}
                                  <ul className="space-y-3">
                                    {section.links.map((link, index) => (
                                      <li key={`${link.label}${index}`}>
                                        <Link
                                          href={link.href}
                                          onClick={closeMenus}
                                          className="text-base text-neutral-800 underline underline-offset-4"
                                        >
                                          {link.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}

                              <Link
                                href={item.featured.href}
                                onClick={closeMenus}
                                className="block"
                              >

                                 <Image
                                              src={item.featured.image}
                                              alt="Emeka Anaebonam Foundation"
                                              width={170}
                                              height={58}
                                              priority
                                              className="h-auto w-[145px] object-contain"
                                            />
                                <p className="mt-3 text-sm leading-6">
                                  {item.featured.description}
                                </p>
                                <span className="mt-3 inline-block font-semibold underline underline-offset-4">
                                  {item.featured.label}
                                </span>
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <Link
                  href={giftsHref}
                  onClick={closeMenus}
                  className="rounded-full bg-[#751b0d] px-5 py-3 text-center font-semibold text-white"
                >
                  Gifts
                </Link>
                <Link
                  href={donateHref}
                  onClick={closeMenus}
                  className="rounded-full bg-[#cf402b] px-5 py-3 text-center font-semibold text-white"
                >
                  Donate
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
