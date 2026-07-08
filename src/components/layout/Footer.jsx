"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowRight
} from "lucide-react";

import { services, company } from "@/lib/data";

export function Footer() {
  const [serviceMenu, setServiceMenu] = useState(false);

  return (
    <footer className="bg-charcoal text-white/80">
      {/* Top Accent */}
      <div className="h-1 bg-brand-red" />

      <div className="container-x py-16 grid lg:grid-cols-12 gap-10">

        {/* ========================= */}
        {/* Company Intro & Logo Area */}
        {/* ========================= */}
        <div className="lg:col-span-4">
          
          <span className="inline-block text-4xl lg:text-5xl font-black tracking-widest text-brand-red drop-shadow-sm mb-1">
            VETECH
          </span>

          <h3 className="mt-2 text-2xl md:text-3xl font-light text-white leading-snug">
            Engineering <span className="font-bold">Trust</span> Through <br className="hidden lg:block" />
            Inspection <span className="font-bold">Excellence</span>
          </h3>

          <div className="mt-5 h-[2px] w-20 bg-brand-red" />

          <p className="mt-6 text-sm text-white/60 leading-relaxed max-w-sm">
            Precision-driven Non-Destructive Testing,
            Metallurgical Analysis and Quality Assurance
            partner supporting aerospace, defence,
            oil & gas, power generation and engineering
            industries for over 25 years.
          </p>

        </div>

        {/* ========================= */}
        {/* Company Links */}
        {/* ========================= */}
        <div className="lg:col-span-2">
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Company
          </h4>

          <ul className="space-y-2.5 text-sm">
            {[
              ["/", "Home"],
              ["/about", "About"],
              ["/services", "Services"],
              ["/industries", "Industries"],
              ["/gallery", "Gallery"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="hover:text-brand-red transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ========================= */}
        {/* Services & Hover Menu */}
        {/* ========================= */}
        <div className="lg:col-span-3 relative">
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Services
          </h4>

          <ul className="space-y-2.5 text-sm">
            {services.slice(0, 8).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="hover:text-brand-red transition-colors"
                >
                  {s.title
                    .replace(" & Inspection", "")
                    .replace(" Services", "")}
                </Link>
              </li>
            ))}
          </ul>

          {/* Hover Wrapper */}
          <div
            className="mt-5 inline-block relative z-[100]"
            onMouseEnter={() => setServiceMenu(true)}
            onMouseLeave={() => setServiceMenu(false)}
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-brand-red font-semibold hover:text-white transition-colors py-2 relative z-10"
            >
              View all 20 services <ArrowRight className="h-4 w-4" />
            </Link>

            {/* Invisible Hover Bridge (prevents mouseleave gap cut-off) */}
            <div className="absolute bottom-full left-0 w-full h-6 bg-transparent" />

            {/* Mega Menu Dropdown (Opening Upwards) */}
            <div
              className={`absolute left-0 md:-left-[150px] lg:-left-[350px] bottom-[calc(100%+12px)] w-[320px] md:w-[800px] lg:w-[900px] rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 overflow-hidden ${
                serviceMenu
                  ? "opacity-100 visible translate-y-0"
                  : "opacity-0 invisible translate-y-2"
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

              {/* Services Grid */}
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
                  20 Professional NDT & Inspection Services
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
        {/* Contact Info */}
        {/* ========================= */}
        <div className="lg:col-span-3">
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Contact
          </h4>

          <ul className="space-y-4 text-sm">

            <li className="flex gap-3">
              <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
              <span>{company.address}</span>
            </li>

            <li className="flex gap-3">
              <Mail className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />

              <div>
                {company.emails.map((e) => (
                  <a
                    key={e}
                    href={`mailto:${e}`}
                    className="block hover:text-brand-red transition-colors"
                  >
                    {e}
                  </a>
                ))}
              </div>
            </li>

            <li className="flex gap-3">
              <Phone className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />

              <div>
                {company.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s/g, "")}`}
                    className="block hover:text-brand-red transition-colors"
                  >
                    {p}
                  </a>
                ))}
              </div>
            </li>

            <li className="flex gap-3">
              <Globe className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />

              <a
                href={`https://${company.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-red transition-colors"
              >
                {company.website}
              </a>
            </li>

          </ul>
        </div>

      </div>

      {/* ========================= */}
      {/* Bottom Bar */}
      {/* ========================= */}
      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">

          <p>
            © {new Date().getFullYear()} VETECH NDT &
            Metallurgical Services Pvt. Ltd.
            All rights reserved.
          </p>

          <p className="text-center">
            Designed & Developed by{" "}
            <a
              href="https://www.ameyait.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-red font-semibold hover:text-brand-red transition-colors"
            >
              Ameya IT Solutions
            </a>
          </p>

          <p>
            GST: {company.gst}
          </p>

        </div>
      </div>
    </footer>
  );
}