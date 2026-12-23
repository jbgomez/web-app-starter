import { lazy, StrictMode, Suspense, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router";
import "./styles/global.css";
import { Appearance } from "./components/Appearance";
import { InvitationRoute } from "./features/invitation/InvitationRoute";

const Gallery = import.meta.env.DEV
  ? lazy(() => import("./dev/Gallery"))
  : null;
function App() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current !== pathname) {
      main.current?.focus();
      previous.current = pathname;
    }
  }, [pathname]);
  return (
    <>
      <header>
        <Appearance />
      </header>
      <main ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<InvitationRoute />} />
          <Route path="/details" element={<InvitationRoute details />} />
          {Gallery && (
            <Route
              path="/gallery"
              element={
                <Suspense fallback="Loading…">
                  <Gallery />
                </Suspense>
              }
            />
          )}
          <Route
            path="*"
            element={
              <div>
                <title>Page not found</title>
                <h1>Page not found</h1>
                <Link className="underline" to="/">
                  Go home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
