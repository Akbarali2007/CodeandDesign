import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";

const SOCIAL_LABELS = {
  facebook: "Facebook",
  instagram: "Instagram",
  twitter: "X (Twitter)",
  linkedin: "LinkedIn",
  github: "GitHub",
  behance: "Behance",
  dribbble: "Dribbble",
  youtube: "YouTube",
  tiktok: "TikTok",
  whatsapp: "WhatsApp",
  website: "Website",
};

function buildSocialList(socials) {
  if (!socials || typeof socials !== "object") return [];

  const list = [];

  for (const [key, label] of Object.entries(SOCIAL_LABELS)) {
    const url = typeof socials[key] === "string" ? socials[key].trim() : "";
    if (url) {
      list.push({ label, url });
    }
  }

  if (Array.isArray(socials.customLinks)) {
    for (const item of socials.customLinks) {
      const label = String(item?.label || "").trim();
      const url = String(item?.url || "").trim();
      if (url) {
        list.push({ label: label || "Link", url });
      }
    }
  }

  return list;
}

export default function ContactInfoCard({ contactInfo }) {
  const { title, email, location, phone, socials } = contactInfo;
  const socialLinks = buildSocialList(socials);

  return (
    <aside className="service-card-sweep space-y-5 rounded-xl border border-white/10 bg-[#0D1520]/90 p-6 lg:col-span-4">
      <div className="space-y-4">
        <h2 className="font-heading text-base font-bold text-white">{title}</h2>

        {email && (
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-3 text-xs text-slate-300 transition hover:text-teal-300"
          >
            <Mail className="h-4 w-4 shrink-0 text-teal-300" />
            <span className="break-all">{email}</span>
          </a>
        )}

        {phone && (
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-3 text-xs text-slate-300 transition hover:text-teal-300"
          >
            <Phone className="h-4 w-4 shrink-0 text-teal-300" />
            <span>{phone}</span>
          </a>
        )}

        {location && (
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <MapPin className="h-4 w-4 shrink-0 text-teal-300" />
            <span>{location}</span>
          </div>
        )}
      </div>

      {socialLinks.length > 0 && (
        <div className="border-t border-white/10 pt-4">
          <p className="mb-3 text-xs font-semibold text-white">Follow / Connect</p>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080E16] px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition hover:border-teal-400/40 hover:text-teal-300"
              >
                <span>{item.label}</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}