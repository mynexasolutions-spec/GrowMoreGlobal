"use client";

import { useState } from "react";
import { propertyTypes, whatsappLink } from "./data";
import { Icon } from "./icons";
import { Select } from "./select";

const fieldClass =
  "mt-1 block min-h-12 w-full appearance-none rounded-xl border border-gray-400 bg-white px-4 py-2 text-base font-normal text-ink 3xl:text-lg";

/** Nothing is stored: submitting opens WhatsApp with the enquiry written out. */
export function EnquiryForm() {
  const [interest, setInterest] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const lines = ["Name", "Interested in", "Preferred location", "Message"]
          .filter((key) => String(data.get(key)).trim())
          .map((key) => `${key}: ${String(data.get(key)).trim()}`);
        window.open(
          whatsappLink(["Hi GMG Realty, I have an enquiry.", ...lines].join("\n")),
          "_blank",
          "noopener,noreferrer",
        );
      }}
      className="space-y-5 rounded-3xl bg-white p-6 shadow-[0_10px_40px_rgba(11,27,58,.12)] sm:p-8 3xl:p-10"
    >
      <label className="block font-semibold text-navy">
        Your name
        <input name="Name" required autoComplete="name" className={fieldClass} />
      </label>
      <Select
        variant="form"
        name="Interested in"
        label="Interested in"
        placeholder="Select property type"
        value={interest}
        options={[...propertyTypes, "Selling my property"]}
        onChange={setInterest}
      />
      <label className="block font-semibold text-navy">
        Preferred location (optional)
        <input name="Preferred location" className={fieldClass} />
      </label>
      <label className="block font-semibold text-navy">
        Message (optional)
        <textarea name="Message" rows={4} className={fieldClass} />
      </label>
      <button type="submit" className="btn btn-green w-full">
        <Icon name="whatsapp" />
        Send on WhatsApp
      </button>
      <p className="text-small">WhatsApp will open with your message ready to send.</p>
    </form>
  );
}
