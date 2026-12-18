import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { initTheme } from "../hooks/useTheme";

function NotFoundComponent() {
  return (
    <main className="wrap flex min-h-screen flex-col justify-center py-24">
      <p className="label">Error 404</p>
      <h1 className="mt-4 text-[40px] leading-[1.1] text-fg sm:text-[56px]">Nothing at this address.</h1>
      <p className="mt-4 max-w-[48ch] text-[17px] text-fg-2">
        The page may have moved, or the link was mistyped. Everything that exists is linked from the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">
          Back to the portfolio
        </Link>
        <Link to="/timeline" className="btn btn-ghost">
          Learning log
        </Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="wrap flex min-h-screen flex-col justify-center py-24">
      <div>
        <p className="label">Something broke</p>
        <h1 className="mt-4 text-[32px] leading-tight text-fg">This page didn’t load.</h1>
        <p className="mt-3 max-w-[48ch] text-[17px] text-fg-2">
          Something went wrong while rendering it. Try again, or head back to the portfolio.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn btn-primary"
          >
            Try again
          </button>
          <a
            href="/"
            className="btn btn-ghost"
          >
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Apply saved theme before first paint to avoid flash
  useEffect(() => {
    initTheme();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
