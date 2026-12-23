import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App, { siteRootPath } from "./App";

/** Catches render errors and shows a friendly fallback instead of a blank page. */
class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error(error);
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="flex min-h-[100svh] flex-col items-center justify-center bg-bg px-6 py-20 text-center">
          <p aria-hidden className="text-[clamp(3.5rem,10vw,6rem)] font-normal leading-none tracking-[-0.04em]">
            <span className="hero-letter text-gred" style={{ "--ld": "0ms" } as React.CSSProperties}>
              Oops
            </span>
          </p>
          <h1 className="mt-4 text-3xl font-medium sm:text-4xl">Something went wrong</h1>
          <p className="mt-3 max-w-md text-base leading-7 text-muted sm:text-lg">
            An unexpected error occurred. Reloading the page usually fixes it.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn btn-filled" onClick={() => window.location.reload()}>
              Reload page
            </button>
            <a href={`${siteRootPath()}/`} className="btn btn-gray">
              Back to homepage
            </a>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
