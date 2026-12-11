import ContactForm from "@/components/contact/ContactForm";
import PageBanner from "@/components/PageBanner";
import React from "react";

export default function contact() {
  return (
    <main>
      <PageBanner title={"Contact Us"} page={"Contact"} />
      <ContactForm />
    </main>
  );
}
