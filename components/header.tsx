"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { NavigationMenu as Menu } from "@base-ui/react/navigation-menu";

import { cta, login, sections, socials } from "./navigation";

const interaction =
  "motion-safe:transition-colors motion-safe:duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";
const navLink = `${interaction} nav-label rounded-md py-2`;

export function Header() {
  const openedByHover = useRef(false);
  const container = useRef<HTMLDivElement>(null);

  return (
    <header className="fixed inset-x-3 top-4 z-50 mx-auto max-h-[calc(100dvh-2rem)] max-w-230 overflow-auto rounded-[26px] border border-surface/60 bg-surface/96 shadow-[0_8px_32px_-8px] shadow-inverse/15 backdrop-blur-xl">
      <Menu.Root
        aria-label="Principal"
        delay={0}
        closeDelay={120}
        className="text-sm font-normal text-foreground md:text-base/5"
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
          className="flex flex-wrap items-center justify-between
            [&:has(.nav-label[aria-expanded=true])_.nav-label:not([aria-expanded=true])]:text-secondary
            [&:has(.nav-label:focus-visible)_.nav-label:not(:focus-visible)]:text-secondary
            [@media(hover:hover)]:[&:has(.nav-label:hover)_.nav-label]:text-secondary
            [@media(hover:hover)]:[&:has(.nav-label:hover)_.nav-label:hover]:text-inherit"
        >
          <Menu.Item className="ml-5">
            <Menu.Link render={<Link href="/" />}>
              <Image
                src="/logo.svg"
                alt="Alpha Sistemas"
                width={82}
                height={28}
              />
            </Menu.Link>
          </Menu.Item>
          <Menu.Item className="order-1 flex w-full justify-evenly pb-2 md:order-0 md:w-auto md:gap-6 md:pb-0">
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
            <Menu.Link
              render={<Link href={cta.href} />}
              className={`${interaction} rounded-full bg-action px-3 py-2 font-semibold text-on-action hover:bg-action-hover focus-visible:bg-action-hover active:bg-action-pressed sm:px-4`}
            >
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
