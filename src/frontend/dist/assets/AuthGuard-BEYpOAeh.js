import { u as useInternetIdentity, i as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-D8Ap8V5f.js";
function AuthGuard({ children }) {
  const { loginStatus, isAuthenticated } = useInternetIdentity();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (loginStatus !== "initializing" && !isAuthenticated) {
      navigate({ to: "/" });
    }
  }, [loginStatus, isAuthenticated, navigate]);
  if (loginStatus === "initializing") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen bg-background flex items-center justify-center",
        "data-ocid": "auth.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body", children: "Authenticating..." })
        ] })
      }
    );
  }
  if (!isAuthenticated) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
export {
  AuthGuard as A
};
