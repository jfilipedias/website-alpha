"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { NavigationMenu as Menu } from "@base-ui/react/navigation-menu";
import styles from "./header.module.css";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/alphasistemas",
    description: "Acompanhe as novidades da Alpha Sistemas.",
    icon: "/icons/instagram.svg",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UC7Uy4N1eS6OEKyRi3NEchMg",
    description: "Veja como usar o Ômega em vídeos e tutoriais.",
    icon: "/icons/youtube.svg",
  },
  {
    name: "WhatsApp",
    href: "https://api.whatsapp.com/send/?phone=558533119290",
    description: "Tire suas dúvidas com nossa equipe.",
    icon: "/icons/whatsapp.svg",
  },
];

const interaction =
  "motion-safe:transition-colors motion-safe:duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800";
const navLink = `${interaction} ${styles.label} rounded-md py-2`;

export default function Header() {
  const openedByHover = useRef(false);
  const container = useRef<HTMLDivElement>(null);
  
  return (
    <header className="fixed inset-x-3 top-4 z-50 mx-auto max-h-[calc(100dvh-2rem)] max-w-230 overflow-auto rounded-[26px] border border-white/60 bg-white/45 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.15)] backdrop-blur-xl">
      <Menu.Root
        aria-label="Principal"
        delay={0}
        closeDelay={120}
        className="text-sm font-normal text-neutral-900 md:text-base/5"
        onValueChange={(value, details) => {
          // Keep the menu open on the first mouse click after hovering.
          if (openedByHover.current && value === null &&
              details.reason === "trigger-press" && details.event.detail > 0) {
            details.cancel();
          }
          openedByHover.current = value !== null && details.reason === "trigger-hover";
        }}
      >
        <Menu.List className={`${styles.list} flex flex-wrap items-center justify-between`}>
          <Menu.Item className="ml-5">
            <Menu.Link render={<Link href="/" />}>
              <Image src="/logo.svg" alt="Alpha Sistemas" width={82} height={28} />
            </Menu.Link>
          </Menu.Item>
          <Menu.Item className="order-1 flex w-full justify-evenly pb-2 md:order-0 md:w-auto md:gap-6 md:pb-0">
            <Menu.Link href="#omega" className={navLink}>Ômega</Menu.Link>
            <Menu.Link href="#recursos" className={navLink}>Recursos</Menu.Link>
            <Menu.Trigger className={`${navLink} group inline-flex cursor-pointer items-center gap-1`}>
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
                    className={`${interaction} rounded-[13px] bg-white/55 p-3 hover:bg-white hover:text-emerald-800 focus-visible:bg-white focus-visible:text-emerald-800 active:bg-emerald-50`}
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      <Image src={icon} alt="" width={24} height={24} />
                      {name}
                    </span>
                    <span className="mt-1 block text-sm font-normal text-neutral-600 md:mt-4">{description}</span>
                  </Menu.Link>
                ))}
              </div>
            </Menu.Content>
          </Menu.Item>
          <Menu.Item className="flex items-center gap-3 p-1.75">
            <Menu.Link render={<Link href="/login" />} className={navLink}>
              Entrar
            </Menu.Link>
            <Menu.Link render={<Link href="#" />} className={`${interaction} rounded-full bg-emerald-800 px-3 py-2 font-semibold text-white hover:bg-emerald-700 focus-visible:bg-emerald-700 active:bg-emerald-950 sm:px-4`}>
              Contratar
            </Menu.Link>
          </Menu.Item>
        </Menu.List>
        <div ref={container} />
        <Menu.Portal container={container}>
          <Menu.Positioner className="static! w-full transform-none!">
            <Menu.Popup className={styles.popup}>
              <Menu.Viewport className="min-h-0 overflow-hidden" />
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </header>
  );
}
