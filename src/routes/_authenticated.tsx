import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getSession } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated")({
  component: AuthLayout,
});

function AuthLayout() {
  const nav = useNavigate();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!getSession()) {
      nav({ to: "/login" });
    } else {
      setReady(true);
    }
  }, [nav]);
  if (!ready) return null;
  return <Outlet />;
}
