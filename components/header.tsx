"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NavigationMenu as Menu } from "@base-ui/react/navigation-menu";

import { cta, login, sections, socials } from "./navigation";

const interaction =
  "motion-safe:transition-colors motion-safe:duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";
const navLink = `${interaction} nav-label rounded-md py-2`;

export function Header() {
  const openedByHover = useRef(false);
  const container = useRef<HTMLDivElement>(null);

  return (
    <header className="fixed inset-x-3 top-4 z-50 mx-auto max-h-[calc(100dvh-2rem)] max-w-230 overflow-auto rounded-[26px] border border-surface/60 bg-surface/65 shadow-[0_8px_32px_-8px] shadow-inverse/15 backdrop-blur-xl">
      <MobileNavigation />
      <Menu.Root
        aria-label="Principal"
        delay={0}
        closeDelay={120}
        className="hidden text-base/5 font-normal text-foreground md:block"
        onValueChange={(value, details) => {
          // Keep the menu open on the first mouse click after hovering.
          if (
            openedByHover.current &&
            value === null &&
            details.reason === "trigger-press" &&
            details.event.detail > 0
          ) {
            details.cancel();
          }
          openedByHover.current =
            value !== null && details.reason === "trigger-hover";
        }}
      >
        <Menu.List
          className="flex items-center justify-between
            [&:has(.nav-label[aria-expanded=true])_.nav-label:not([aria-expanded=true])]:text-secondary
            [&:has(.nav-label:focus-visible)_.nav-label:not(:focus-visible)]:text-secondary
            [@media(hover:hover)]:[&:has(.nav-label:hover)_.nav-label]:text-secondary
            [@media(hover:hover)]:[&:has(.nav-label:hover)_.nav-label:hover]:text-inherit"
        >
          <Menu.Item className="ml-5">
            <Menu.Link render={<Link href="/" />}>
              <Brand />
            </Menu.Link>
          </Menu.Item>
          <Menu.Item className="flex gap-6">
            {sections.map(({ name, href }) => (
              <Menu.Link key={href} href={href} className={navLink}>
                {name}
              </Menu.Link>
            ))}
            <Menu.Trigger
              className={`${navLink} inline-flex cursor-pointer items-center gap-1`}
            >
              Redes sociais
            </Menu.Trigger>
            <Menu.Content className="static! motion-safe:transition-opacity motion-safe:duration-260 data-ending-style:opacity-0">
              <div className="grid gap-2 px-3 pt-2 pb-3 md:grid-cols-3">
                {socials.map(({ name, href, description, icon }) => (
                  <Menu.Link
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${interaction} rounded-[13px] bg-surface/55 p-3 hover:bg-surface hover:text-action-hover focus-visible:bg-surface focus-visible:text-action-hover active:bg-action-subtle`}
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      <Image src={icon} alt="" width={24} height={24} />
                      {name}
                    </span>
                    <span className="mt-1 block text-sm font-normal text-secondary md:mt-4">
                      {description}
                    </span>
                  </Menu.Link>
                ))}
              </div>
            </Menu.Content>
          </Menu.Item>
          <Menu.Item className="flex items-center gap-3 p-1.75">
            <Menu.Link render={<Link href={login.href} />} className={navLink}>
              {login.name}
            </Menu.Link>
            <Menu.Link render={<Link href={cta.href} />} className={ctaStyle}>
              {cta.name}
            </Menu.Link>
          </Menu.Item>
        </Menu.List>
        <div ref={container} />
        <Menu.Portal container={container}>
          <Menu.Positioner className="static! w-full transform-none!">
            <Menu.Popup
              className="grid grid-rows-[1fr]
                data-starting-style:grid-rows-[0fr] data-starting-style:opacity-0
                data-ending-style:grid-rows-[0fr] data-ending-style:opacity-0
                motion-safe:[transition:grid-template-rows_260ms_cubic-bezier(0.22,1,0.36,1),opacity_180ms_ease-out]"
            >
              <Menu.Viewport className="min-h-0 overflow-hidden" />
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </header>
  );
}

const ctaStyle = `${interaction} rounded-full bg-action px-3 py-2 font-semibold text-on-action hover:bg-action-hover focus-visible:bg-action-hover active:bg-action-pressed sm:px-4`;

function Brand() {
  return <Image src="/logo.svg" alt="Alpha Sistemas" width={82} height={28} />;
}

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className="group-open:-rotate-90"
    >
      <path
        d="m6 3 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    function close() {
      setOpen(false);
    }
    function dismiss(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target))
        close();
    }
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <nav
      ref={nav}
      aria-label="Principal"
      className="md:hidden"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a"))
          setOpen(false);
      }}
    >
      <div className="flex items-center gap-1 py-1 pr-1 pl-4 text-sm">
        <Link href="/" className={`${interaction} mr-auto`}>
          <Brand />
        </Link>
        <Link href={cta.href} className={ctaStyle}>
          {cta.name}
        </Link>
        <button
          type="button"
          ref={toggle}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`${interaction} grid size-11 cursor-pointer place-items-center rounded-full`}
          onClick={() => setOpen(!open)}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d={open ? "M2 10h16" : "M2 7h16M2 13h16"} />
          </svg>
        </button>
      </div>
      <div id="mobile-menu" hidden={!open} className="space-y-2 px-3 pt-1 pb-3">
        {sections.map(({ name, href }) => (
          <a
            key={href}
            href={href}
            className={`${interaction} flex items-center justify-between rounded-2xl bg-surface/65 px-4 py-3 hover:bg-surface`}
          >
            {name}
            <Chevron />
          </a>
        ))}
        <details className="group rounded-2xl bg-surface/65">
          <summary
            className={`${interaction} flex cursor-pointer list-none items-center justify-between rounded-2xl px-4 py-3 [&::-webkit-details-marker]:hidden`}
          >
            Redes sociais{" "}
            <span className="rotate-90 group-open:rotate-0">
              <Chevron />
            </span>
          </summary>
          <div className="mx-4 border-t border-foreground/10 py-1">
            {socials.map(({ name, href, icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${interaction} flex min-h-11 items-center gap-3 rounded-lg font-semibold hover:text-action-hover`}
              >
                <Image src={icon} width={20} height={20} alt="" />
                {name}
              </a>
            ))}
          </div>
        </details>
        <Link
          href={login.href}
          className={`${interaction} block rounded-2xl bg-inverse py-3 text-center font-semibold text-on-inverse-strong`}
        >
          {login.name}
        </Link>
      </div>
    </nav>
  );
}
