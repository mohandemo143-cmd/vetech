"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import { services } from "@/lib/data"; // Change path if needed

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/gallery", label: "Gallery" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
];

export function Logo() {
  return (
    <div className="flex items-center">
      <Image
        src="/vetech logo/vetech logo.png"
        alt="VETECH NDT & Metallurgical Services"
        width={380}
        height={140}
        priority
        className="h-20 md:h-24 w-auto object-contain"
      />
    </div>
  );
}

export function Header() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [serviceMenu, setServiceMenu] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);

  // Close all menus whenever the route changes
  useEffect(() => {
    setOpen(false);
    setMobileServices(false);
    setServiceMenu(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container-x flex items-center justify-between min-h-[88px]">

        {/* Logo */}
        <Link href="/" aria-label="Vetech Home">
          <Logo />
        </Link>

        {/* ========================= */}
        {/* Desktop Navigation */}
        {/* ========================= */}

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            if (item.label === "Services") {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServiceMenu(true)}
                  onMouseLeave={() => setServiceMenu(false)}
                >
                  <Link
                    href="/services"
                    className={`px-4 py-2 text-sm font-medium flex items-center gap-1 transition-colors ${
                      active
                        ? "text-brand-red"
                        : "text-charcoal hover:text-brand-red"
                    }`}
                  >
                    Services
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        serviceMenu ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  {/* Mega Menu */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[900px] rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 overflow-hidden ${
                      serviceMenu
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    {/* Header */}
                    <div className="px-8 py-5 border-b bg-gray-50">
                      <h3 className="text-2xl font-bold text-charcoal">
                        Our Services
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Select a service to know more.
                      </p>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-4 gap-x-6 gap-y-1 p-6">
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={() => setServiceMenu(false)}
                          className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-all duration-200 hover:bg-red-50 hover:text-brand-red"
                        >
                          <span className="text-brand-red font-bold text-sm min-w-[24px]">
                            {service.number}
                          </span>
                          <span className="text-[14px] font-medium leading-snug text-charcoal group-hover:text-brand-red">
                            {service.title}
                          </span>
                        </Link>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="border-t bg-gray-50 px-8 py-4 flex justify-between items-center">
                      <p className="text-sm text-gray-500">
                        20+ Professional NDT & Inspection Services
                      </p>
                      <Link
                        href="/services"
                        onClick={() => setServiceMenu(false)}
                        className="font-semibold text-brand-red hover:underline"
                      >
                        View All Services →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-brand-red"
                    : "text-charcoal hover:text-brand-red"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-brand-red" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ========================= */}
        {/* Desktop Right Side / NABL Logo */}
        {/* ========================= */}

        <div className="hidden lg:flex items-center pl-6 border-l border-gray-200">
          <Link href="/certifications" aria-label="View our NABL Certifications">
            <Image
              src="/nabl.png"
              alt="NABL Accredited TC-18068"
              width={75}
              height={95}
              priority
              className="h-[72px] w-auto object-contain hover:opacity-80 transition-opacity"
            />
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden p-2 text-charcoal"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* ========================= */}
      {/* Mobile Menu */}
      {/* ========================= */}

      {open && (
        <div className="lg:hidden bg-white border-t border-border">
          <nav className="container-x py-4">
            {nav.map((item) => {
              if (item.label === "Services") {
                return (
                  <div key={item.href} className="border-b">
                    <div className="flex justify-between items-center w-full">
                      <Link
                        href="/services"
                        onClick={() => setOpen(false)}
                        className="py-3 font-medium text-charcoal flex-grow"
                      >
                        Services
                      </Link>

                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          setMobileServices(!mobileServices);
                        }}
                        className="p-3 -mr-3"
                      >
                        <ChevronDown
                          className={`transition-transform ${
                            mobileServices ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {mobileServices && (
                      <div className="pl-4 pb-3">
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="block py-2 text-sm text-gray-600 hover:text-brand-red"
                          >
                            {service.title}
                          </Link>
                        ))}
                        <Link
                          href="/services"
                          className="block pt-3 font-semibold text-brand-red"
                        >
                          View All Services →
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-3 border-b text-charcoal font-medium"
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Mobile Contact / NABL Area */}
            <div className="mt-5 flex flex-col items-center gap-4">
              <Link
                href="/contact"
                className="w-full block bg-brand-red text-white py-3 text-center rounded-md font-semibold"
              >
                Request Quote
              </Link>
              
              <Link href="/certifications" className="mt-2">
                <Image
                  src="/nabl.png"
                  alt="NABL Accredited TC-18068"
                  width={60}
                  height={76}
                  className="h-16 w-auto object-contain"
                />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}