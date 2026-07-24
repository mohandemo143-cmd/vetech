"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { services } from "@/lib/data";

export function ServicesSection() {
  const [serviceMenu, setServiceMenu] = useState(false);

  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="red-bar text-xs uppercase tracking-[0.25em] font-semibold text-brand-red">
              Our Services
            </div>
            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-charcoal leading-tight max-w-2xl">
              A comprehensive suite of NDT methods.
            </h2>
          </div>

          {/* ========================= */}
          {/* Hover Menu Wrapper */}
          {/* ========================= */}
          <div
            className="relative z-50"
            onMouseEnter={() => setServiceMenu(true)}
            onMouseLeave={() => setServiceMenu(false)}
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-charcoal font-semibold hover:text-brand-red transition-colors py-2"
            >
              View all 20 services <ArrowRight className="h-4 w-4" />
            </Link>

            {/* Mega Menu Dropdown */}
            <div
              className={`absolute right-0 top-full mt-2 w-[320px] md:w-[800px] lg:w-[900px] rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 overflow-hidden ${
                serviceMenu
                  ? "opacity-100 visible translate-y-0"
                  : "opacity-0 invisible -translate-y-2"
              }`}
            >
              {/* Header */}
              <div className="px-6 py-3 border-b bg-gray-50">
                <h3 className="text-xl font-bold text-charcoal">
                  Our Services
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Select a service to know more.
                </p>
              </div>

              {/* Services Grid (Removed truncate, added items-start so numbers stay at top when text wraps) */}
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-1 px-6 py-4">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={() => setServiceMenu(false)}
                    className="group flex items-start gap-2 rounded-lg px-2 py-1.5 transition-all duration-200 hover:bg-red-50 hover:text-brand-red"
                  >
                    <span className="text-brand-red font-bold text-sm min-w-[20px] mt-[1px]">
                      {service.number}
                    </span>
                    <span className="text-[13px] font-medium leading-snug text-charcoal group-hover:text-brand-red">
                      {service.title}
                    </span>
                  </Link>
                ))}
              </div>

              {/* Footer */}
              <div className="border-t bg-gray-50 px-6 py-3 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <p className="text-xs text-gray-500">
                  20+ Professional NDT & Inspection Services
                </p>
                <Link
                  href="/services"
                  onClick={() => setServiceMenu(false)}
                  className="font-semibold text-sm text-brand-red hover:underline"
                >
                  View All Services →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ========================= */}
        {/* Service Cards Grid */}
        {/* ========================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 9).map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group bg-white border border-border hover:border-brand-red transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                <div className="absolute top-4 left-4 bg-brand-red text-white text-xs font-bold px-2.5 py-1">
                  {s.number}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-semibold text-lg text-charcoal group-hover:text-brand-red transition-colors leading-snug">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {s.short}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal group-hover:text-brand-red">
                  Learn more <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}