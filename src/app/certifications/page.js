"use client";

import Image from "next/image";
import { 
  Award, 
  FileCheck, 
  CalendarDays, 
  Hash,
  ShieldCheck
} from "lucide-react";

import { PageHero } from "@/components/shared/PageHero";
import { heroImages } from "@/lib/data";

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Certifications"
        title="Commitment to Quality & Excellence"
        subtitle="Accredited to international standards, ensuring the highest level of competence in testing and metallurgical services."
        // Using a standard index from your heroImages array, adjust if needed
        image={heroImages[1]} 
      />

      <section className="py-24 bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* LEFT SIDE - DETAILS */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-brand-red text-sm font-semibold mb-6">
                <ShieldCheck className="h-4 w-4" />
                ISO/IEC 17025:2017 Accredited
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal leading-tight">
                National Accreditation Board for Testing and Calibration Laboratories (NABL)
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                VETECH NDT & METALLURGICAL SERVICES PRIVATE LIMITED has been assessed and accredited in accordance with the standard <strong>ISO/IEC 17025:2017</strong>. This certification demonstrates our technical competence and compliance with the "General Requirements for the Competence of Testing & Calibration Laboratories".
              </p>
            </div>

            <div className="bg-gray-50 border border-border p-8 rounded-md">
              <h3 className="text-lg font-bold text-charcoal mb-6">
                Accreditation Details
              </h3>
              
              <ul className="space-y-6">
                <li className="flex gap-4 items-start">
                  <Award className="h-6 w-6 text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-charcoal">Field of Accreditation</p>
                    <p className="text-sm text-gray-600 mt-1">TESTING</p>
                  </div>
                </li>

                <li className="flex gap-4 items-start">
                  <Hash className="h-6 w-6 text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-charcoal">Certificate Number</p>
                    <p className="text-sm text-gray-600 mt-1">TC-18068</p>
                  </div>
                </li>

                <li className="flex gap-4 items-start">
                  <CalendarDays className="h-6 w-6 text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-charcoal">Validity Period</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Issue Date: 18/05/2026 <br/>
                      Valid Until: 17/05/2030
                    </p>
                  </div>
                </li>

                <li className="flex gap-4 items-start">
                  <FileCheck className="h-6 w-6 text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-charcoal">Facilities Covered</p>
                    <p className="text-sm text-gray-600 mt-1">
                      H. NO. 5-5-35/53A/NR, Prasanthi Nagar, Kukatpally, Hyderabad, Medchal Malkajgiri, Telangana, India
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT SIDE - CERTIFICATE IMAGE */}
          <div className="lg:sticky lg:top-32 border border-border p-3 bg-white shadow-lg rounded-xl">
            <Image
              src="/certifications/Certificate_TC-18068.png"
              alt="NABL ISO/IEC 17025:2017 Certificate of Accreditation"
              width={800}
              height={1130}
              className="w-full h-auto rounded border border-gray-100"
              priority
            />
          </div>

        </div>
      </section>
    </>
  );
}