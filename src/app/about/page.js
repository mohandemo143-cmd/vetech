import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Target,
  ShieldCheck,
  Award,
  Users,
} from "lucide-react";

import { PageHero } from "@/components/shared/PageHero";
// Ensure this is used if needed, or remove the import if unused
// import { Counter } from "@/components/shared/Counter"; 
import { heroImages } from "@/lib/data";

const timeline = [
  {
    y: "Foundation",
    t: "Established by Mr. G. Srinivas Rao — pioneer in foundry technology and NDT practice.",
  },
  {
    y: "Expansion",
    t: "Built a dedicated quality control department with multi-skilled SNT-TC-1A certified technicians.",
  },
  {
    y: "Certifications",
    t: "Added Certified Weld Inspectors (CWIs) and broadened NDT capability to 20+ methods.",
  },
  {
    y: "Today",
    t: "Trusted partner for aerospace, defence, petrochemical, automotive and engineering majors across India and beyond.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Vetech"
        title="Built on precision. Grown on trust."
        subtitle="A trusted Hyderabad-based NDT & Metallurgical inspection partner with deep technical expertise serving the most demanding industrial sectors."
        image={heroImages[2]}
      />

      {/* STORY */}
      <section className="py-24 bg-white">
        <div className="container-x grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT - Main Content */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-red mb-4">
                Our Story
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal leading-tight">
                A leading-edge testing company specializing in Non-Destructive & Destructive Testing.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
Based in Hyderabad, VETECH NDT & Metallurgical Services Pvt. Ltd. is a leading provider of Non-Destructive Testing (NDT), Destructive Testing (DT), and Metallurgical Inspection services. We support critical industries including chemical and petrochemical, oil & gas, power generation, cement, construction, and general engineering with precision-driven inspection solutions, technical expertise, and a strong commitment to quality, safety, and regulatory compliance.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-charcoal mb-3">
                  Our Foundation
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Established by Mr. G. Srinivas Rao—expert in both foundry technology and NDT practices—VETECH was built with a vision to offer top-tier testing services backed by deep technical expertise.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-charcoal mb-3">
                  Our Expertise
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  A dedicated quality control department led by seasoned professionals with hands-on industry knowledge and multi-skilled technicians capable of executing complex assignments onsite and offsite.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-charcoal mb-3">
                  Client-Centric Approach
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our experienced customer service specialists work closely with clients to plan and execute NDT projects efficiently while ensuring every examination remains technically sound and cost-effective.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT - Sidebar */}
          <aside className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
            
            {/* FOUNDER CARD */}
            <div className="bg-charcoal text-white p-8 md:p-10 shadow-lg">
              <div className="text-xs uppercase tracking-[0.2em] text-brand-red font-semibold mb-2">
                Founder
              </div>
              <h3 className="text-2xl font-bold mb-4">
                Mr. G. Srinivas Rao
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Founder and guiding hand behind VETECH. With a background in foundry technology and NDT practice, his vision shaped a company defined by accuracy, integrity and technical depth.
              </p>
            </div>

            {/* GLANCE CARD */}
            <div className="p-8 md:p-10 border-l-4 border-brand-red bg-secondary shadow-sm">
              <h4 className="font-bold text-charcoal text-xl mb-6">
                At a Glance
              </h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                {[
                  "Equipped with reference standards & codes",
                  "Advanced technical expertise backed by certified inspection professionals.",
                  "Advanced infrastructure",
                  "Responsive customer support",
                ].map((p) => (
                  <li key={p} className="flex gap-3 items-start">
                    <CheckCircle2 className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                    <span className="leading-tight">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24 bg-secondary">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-red">
              Journey
            </div>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-charcoal">
              Two and a half decades of inspection excellence.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map((step, i) => (
              <div
                key={i}
                className="relative bg-white p-8 border-t-4 border-brand-red shadow-sm flex flex-col h-full"
              >
                <div className="text-6xl font-bold text-brand-red/10 absolute top-4 right-4 pointer-events-none">
                  {i + 1}
                </div>
                <div className="font-bold text-charcoal text-xl mb-3 relative z-10">
                  {step.y}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed relative z-10 flex-grow">
                  {step.t}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24 bg-white">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-red">
              Our Values
            </div>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-charcoal">
              The principles behind every inspection.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { Icon: Target, t: "Accuracy" },
              { Icon: ShieldCheck, t: "Safety" },
              { Icon: Award, t: "Reliability" },
              { Icon: CheckCircle2, t: "Compliance" },
              { Icon: Users, t: "Technical Excellence" },
            ].map(({ Icon, t }) => (
              <div
                key={t}
                className="p-8 border border-border text-center hover:border-brand-red hover:-translate-y-1 transition-all flex flex-col items-center justify-center h-full min-h-[160px]"
              >
                <Icon className="h-10 w-10 text-brand-red mb-4" strokeWidth={1.5} />
                <div className="font-semibold text-charcoal text-sm md:text-base leading-tight">
                  {t}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal text-white">
        <div className="container-x flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <h2 className="text-3xl md:text-4xl font-bold max-w-2xl leading-tight">
            Partner with a team that treats every weld like its own.
          </h2>
          <Link
            href="/contact"
            className="bg-brand-red px-8 py-4 font-semibold inline-flex items-center gap-2 hover:bg-brand-red/90 transition-colors shrink-0"
          >
            Get in touch
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}