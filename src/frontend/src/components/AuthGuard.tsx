import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { type ReactNode, useEffect } from "react";

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const { loginStatus, isAuthenticated } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (loginStatus !== "initializing" && !isAuthenticated) {
      navigate({ to: "/" });
    }
  }, [loginStatus, isAuthenticated, navigate]);

  if (loginStatus === "initializing") {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center"
        data-ocid="auth.loading_state"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-muted-foreground font-body">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
