import AboutVideo from "@/components/about/AboutVideo";
import Blog from "@/components/Blog";
import ClientTestimonial from "@/components/ClientTestimonial";
import KnowMore from "@/components/KnowMore";
import PageBanner from "@/components/PageBanner";
import TeamMember from "@/components/about/TeamMember";
import React from "react";

export default function About() {
  return (
    <main>
      <PageBanner page="About us" />
      <KnowMore className="flex-row-reverse" />
      <AboutVideo />
      <TeamMember />
      <ClientTestimonial className="bg-[#f7f5eb]" />
      <Blog className={`pt-26.5`} />
    </main>
  );
}
