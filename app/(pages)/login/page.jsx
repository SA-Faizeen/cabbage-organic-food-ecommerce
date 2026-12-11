import LoginForm from "@/components/login/LoginForm";
import PageBanner from "@/components/PageBanner";
import React from "react";

export default function Login() {
  return (
    <main>
      <PageBanner page={"login"} />
      <LoginForm />
    </main>
  );
}
