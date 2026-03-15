"use client";

import Image from "next/image";

export const KartHero = () => {
  return (
    <div className="relative h-[520px] w-full overflow-hidden rounded-[2rem] lg:h-[580px]">
      <Image
        src="/image00024.jpg"
        alt="F&S Chassis Crosskart"
        fill
        className="object-cover object-center"
        sizes="(max-width: 1024px) 100vw, 1280px"
        priority
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/40 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070d]/70 via-transparent to-[#05070d]/50" />
      <div className="absolute left-6 top-6 h-12 w-[190px] lg:left-8 lg:top-8 lg:h-14 lg:w-[220px]">
        <Image
          src="/FSChassis_dark-02.png"
          alt="F&S Chassis Scandinavia"
          fill
          className="object-contain object-left"
          priority
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-8 lg:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-orange-300">
          F&S Chassis Scandinavia
        </p>
        <h2 className="mt-2 font-display text-3xl leading-tight text-white lg:text-5xl">
          Bygget for å vinne.
        </h2>
        <p className="mt-3 max-w-md text-sm text-slate-300">
          Race-klare crosskarts med uovertruffen ytelse. Bestill chassis og deler på forespørsel.
        </p>
      </div>
    </div>
  );
};
