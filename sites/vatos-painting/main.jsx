import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import SiteHeader from "./components/site/SiteHeader";
import SiteFooter from "./components/site/SiteFooter";
import ChatWidget from "./components/site/ChatWidget";
import Home, { page as home } from "./routes/index";
import Services, { page as services } from "./routes/services";
import Gallery, { page as gallery } from "./routes/gallery";
import Reviews, { page as reviews } from "./routes/reviews";
import Estimate, { page as estimate } from "./routes/estimate";
import Preview, { page as preview } from "./routes/preview";
import Contact, { page as contact } from "./routes/contact";
import { SITE_PATH } from "./lib/site";
import "./index.css";

const pages = [
  [home, Home], [services, Services], [gallery, Gallery], [reviews, Reviews],
  [estimate, Estimate], [preview, Preview], [contact, Contact],
];

function Page({ details, children }) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = details.title;
    document.querySelector('meta[name="description"]').content = details.description;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [details, pathname, hash]);
  return children;
}

function MissingPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-24">
      <h1 className="font-display text-4xl font-bold">Page not found</h1>
      <Link to="/" className="mt-6 inline-block underline">Back to Vatos Painting</Link>
    </main>
  );
}

createRoot(document.getElementById("vatos")).render(
  <BrowserRouter basename={SITE_PATH}>
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <div className="flex-1">
        <Routes>
          {pages.map(([details, Component]) => (
            <Route key={details.path} path={details.path} element={
              <Page details={details}><Component /></Page>
            } />
          ))}
          <Route path="*" element={<MissingPage />} />
        </Routes>
      </div>
      <SiteFooter />
      <ChatWidget />
    </div>
  </BrowserRouter>,
);
