import React from "react";

export default function ContactInfo({ Icon, title, subtitle }) {
  return (
    <div className="group flex items-center gap-x-6">
      <div className="flex gap-x-4.5">
        <span className="inline-flex rounded-full bg-brand p-5.75">
          <Icon className="size-6 text-white" />
        </span>
      </div>
      <div>
        <h4 className="font-heading text-lg font-bold text-ink">{title}</h4>
        <p className="mt-1 text-base text-ash">{subtitle}</p>
      </div>
    </div>
  );
}
