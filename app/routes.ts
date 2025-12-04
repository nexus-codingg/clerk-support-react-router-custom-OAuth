import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("sign-in", "routes/sign-in.tsx"),
  route("sign-up", "routes/sign-up.tsx"),
  route("sign-in/continue", "routes/sign-in.continue.tsx"),
  route("sso-callback", "routes/sso-callback.tsx"),
  route("dashboard", "routes/dashboard.tsx"),
  route("*", "routes/$.tsx"),
] satisfies RouteConfig;
