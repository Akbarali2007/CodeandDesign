"use client";

import { useEffect, useMemo, useState } from "react";
import api, { inquiriesApi, profileApi } from "@/services/api";
import ContactInfoCard from "@/components/contact/ContactInfoCard";
import ContactForm from "@/components/contact/ContactForm";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function extractProfileData(payload) {
  const root = payload?.data ?? payload ?? {};
  const profile = root?.profile ?? root?.user ?? root;

  return {
    email:
      profile?.email ||
      profile?.contactEmail ||
      profile?.socials?.email ||
      "",
    phone:
      profile?.phone ||
      profile?.contactPhone ||
      profile?.socials?.phone ||
      "",
    location:
      profile?.location ||
      profile?.address ||
      profile?.city ||
      "",
    socials: profile?.socials || {},
  };
}

export default function ContactClient() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const fallbackInfo = useMemo(
    () => ({
      title: process.env.NEXT_PUBLIC_CONTACT_INFO_TITLE || "Direct Contact",
      email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
      phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
      location: process.env.NEXT_PUBLIC_CONTACT_LOCATION || "",
      socials: {},
    }),
    []
  );

  const [contactInfo, setContactInfo] = useState(fallbackInfo);

  useEffect(() => {
    let active = true;

    const loadProfileContact = async () => {
      try {
        const res = await profileApi.get();
        if (!active) return;

        const dbInfo = extractProfileData(res?.data);

        setContactInfo((prev) => ({
          title: prev.title,
          email: dbInfo.email || fallbackInfo.email,
          phone: dbInfo.phone || fallbackInfo.phone,
          location: dbInfo.location || fallbackInfo.location,
          socials: dbInfo.socials || {},
        }));
      } catch {
        // Keep env fallback if /api/profile is unreachable
      }
    };

    loadProfileContact();

    return () => {
      active = false;
    };
  }, [fallbackInfo]);

  const contactConfig = useMemo(
    () => ({
      heading:
        process.env.NEXT_PUBLIC_CONTACT_HEADING || "Hire Me / Start a Project",
      subheading:
        process.env.NEXT_PUBLIC_CONTACT_SUBTITLE ||
        "Share your brand goals, deliverables, and timeline to get started.",
      placeholders: {
        name:
          process.env.NEXT_PUBLIC_CONTACT_NAME_PLACEHOLDER || "Full name",
        email:
          process.env.NEXT_PUBLIC_CONTACT_EMAIL_PLACEHOLDER || "you@domain.com",
        subject:
          process.env.NEXT_PUBLIC_CONTACT_SUBJECT_PLACEHOLDER ||
          "Project scope or service needed",
        message:
          process.env.NEXT_PUBLIC_CONTACT_MESSAGE_PLACEHOLDER ||
          "Timeline, budget range, and key goals...",
      },
    }),
    []
  );

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      if (typeof inquiriesApi?.create === "function") {
        await inquiriesApi.create(form);
      } else {
        await api.post("/messages", form);
      }

      setStatus({
        type: "success",
        text: "Your inquiry has been sent successfully.",
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err?.friendlyMessage ||
          "Could not send your inquiry right now. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="hero-enter mx-auto max-w-8xl px-4 py-12 sm:px-15 sm:py-16">
      <div className="hero-item-enter text-center">
        <h1 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
          {contactConfig.heading}
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          {contactConfig.subheading}
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <ContactInfoCard contactInfo={contactInfo} />
        <ContactForm
          form={form}
          placeholders={contactConfig.placeholders}
          status={status}
          submitting={submitting}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}