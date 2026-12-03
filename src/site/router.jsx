import App from "../App";
import { ServicePage, AboutPage, WorkPage, NotFoundPage, HubPage, PrivacyPage, ContactPage } from "./pages";
import { ALL_PAGES, ABOUT, WORK, PRIVACY, CONTACT, hubByPath } from "./data";

// Maps a URL path to a page component. Each route is prerendered to static HTML at build time.
export function pageFor(pathname) {
  const path = (pathname.replace(/\/+$/, "") || "/").toLowerCase();
  if (path === "/") return <App />;
  if (path === ABOUT.path) return <AboutPage />;
  if (path === WORK.path) return <WorkPage />;
  if (path === PRIVACY.path) return <PrivacyPage />;
  if (path === CONTACT.path) return <ContactPage />;
  const hub = hubByPath(path);
  if (hub) return <HubPage hub={hub} />;
  const svc = ALL_PAGES.find((s) => s.path === path);
  if (svc) return <ServicePage slug={svc.slug} />;
  return <NotFoundPage />;
}
