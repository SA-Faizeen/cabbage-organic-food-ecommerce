import PageBanner from "@/components/PageBanner";
import RegisterForm from "@/components/register/RegisterForm";
import React from "react";

export default function Register() {
  return (
    <main>
      <PageBanner page={"Register"} />
      <RegisterForm />
    </main>
  );
}
