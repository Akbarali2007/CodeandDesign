import Link from "next/link";

export default function BrandLogo({ href = "/" }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5">
      <img
        src="/Logo.png"
        alt="Code & Design Logo"
        className="h-10 w-10 shrink-0 rounded-lg object-contain transition-transform duration-200 group-hover:scale-105"
      />
      <div className="leading-none">
        <div className="font-heading bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#2CEAA3] bg-clip-text text-sm font-extrabold tracking-wide text-transparent">
          CODE &amp; DESIGN
        </div>
        <div className="mt-0.5 text-[9px] font-medium tracking-[0.14em] text-slate-400 uppercase">
          GRAPHIC DESIGN &amp; WEB DEVELOPMENT
        </div>
      </div>
    </Link>
  );
}