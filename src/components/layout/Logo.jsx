export function Logo() {
  return (
    <div className="flex items-center">
      <Image
        src="/vetech logo/vetech logo.png"
        alt="VETECH NDT & Metallurgical Services"
        width={380}
        height={140}
        priority
        // Increased from h-16 md:h-[72px] to h-20 md:h-24
        className="h-20 md:h-24 w-auto object-contain"
      />
    </div>
  );
}