import React from "react";
import { createRoot } from "react-dom/client";
import HomePage from "../app/page";
import CookiePolicyPage from "../app/cookie-policy/page";
import PrivacyPolicyPage from "../app/privacy-policy/page";
import { ConsentProvider } from "../app/components/consent-provider";
import "../app/globals.css";

const pathname = window.location.pathname.replace(/\/$/, "") || "/";
const Page = pathname === "/cookie-policy"
  ? CookiePolicyPage
  : pathname === "/privacy-policy"
    ? PrivacyPolicyPage
    : HomePage;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ConsentProvider>
      <Page />
    </ConsentProvider>
  </React.StrictMode>,
);
