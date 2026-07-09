import Image from "next/image";

export function Logo() {
  return (
    <div className="flex items-center">
      <Image
        src="/vetech logo/vetech logo.png"
        alt="VETECH NDT & Metallurgical Services"
        width={380}
        height={140}
        priority
        // Increased height from h-14 to h-16 on mobile and 72px on desktop
        className="h-16 md:h-[72px] w-auto object-contain"
      />
    </div>
  );
}