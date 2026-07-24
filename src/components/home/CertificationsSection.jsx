"use client";

const certifications = [
  { id: "ASNT", label: "ASNT", type: "text", desc: "Certified" },
  { id: "CWI", label: "CWI", type: "text", desc: "Certified" },
  { 
    id: "NABL", 
    label: "NABL", 
    type: "image", 
    src: "/nabl.png", 
    desc: "NABL Accredited" 
  },
  { id: "ASME", label: "ASME", type: "text", desc: "Certified" },
  { id: "API", label: "API", type: "text", desc: "Certified" },
  { id: "ISO 9001", label: "ISO 9001", type: "text", desc: "Certified" }
];

export function CertificationsSection() {
  return (
    <section className="py-24 bg-charcoal text-white">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-red">
            Certifications & Standards
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Compliance you can audit.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10">
          {certifications.map((c) => (
            <div
              key={c.id}
              // Increased min-height to accommodate the inner circle content and keep symmetry
              className="bg-charcoal p-8 hover:bg-brand-red/90 transition-colors flex flex-col items-center justify-center h-full min-h-[220px]"
            >
              {c.type === "text" ? (
                <>
                  <div className="text-2xl font-bold tracking-wider">{c.label}</div>
                  <div className="mt-2 text-xs uppercase tracking-widest text-white/50 text-center">
                    {c.desc}
                  </div>
                </>
              ) : (
                // This specific block is for the NABL (image-based) item
                // to add the circular background and fix the merging issue
                <div className="size-36 bg-white rounded-full flex flex-col items-center justify-center p-4">
                  {/* Logo inside the circle, kept large and clear */}
                  <img 
                    src={c.src} 
                    alt={`${c.label} Certification`}
                    // Adjust image size to fit neatly within the circle
                    className="h-16 md:h-18 w-auto object-contain"
                  />
                  {/* Styled this text dark and placed inside the circle */}
                  <div className="mt-2 text-xs uppercase tracking-widest text-charcoal text-center">
                    {c.desc}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}