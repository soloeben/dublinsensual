"use client";

import { Navbar } from "@heroui-pro/react/navbar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <Navbar
      position="sticky"
      maxWidth="2xl"
      className="!border-b !border-white/10 !bg-[#0a0f26]/70 backdrop-blur-xl [view-transition-name:site-header]"
    >
      <Navbar.Header>
        <Navbar.Brand>
          <Link href="/" transitionTypes={["nav-back"]} aria-label="Dublin Sensual, Toxicat Edition — home" className="flex flex-col leading-none no-underline">
            <span className="text-[1.05rem] font-light uppercase tracking-[0.22em] text-[#efe7fb]">Dublin Sensual</span>
            <span className="mt-1 text-[0.58rem] font-medium uppercase tracking-[0.5em] text-[#e16cba]">Toxicat Edition</span>
          </Link>
        </Navbar.Brand>
        <Navbar.Spacer />
        <Navbar.Content className="!hidden lg:!flex">
          {nav.map((item) => (
            <Navbar.Item key={item.href} href={item.href} isCurrent={isCurrent(item.href)} className="text-[0.72rem] font-medium uppercase tracking-[0.22em]">
              {item.label}
            </Navbar.Item>
          ))}
        </Navbar.Content>
        <Navbar.MenuToggle className="lg:!hidden" />
      </Navbar.Header>
      <Navbar.Menu>
        {nav.map((item) => (
          <Navbar.MenuItem key={item.href} href={item.href} isCurrent={isCurrent(item.href)} className="uppercase tracking-[0.22em]">
            {item.label}
          </Navbar.MenuItem>
        ))}
      </Navbar.Menu>
    </Navbar>
  );
}
