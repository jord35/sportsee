import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";


export default [
  index("routes/home.tsx"),
  route("login", "routes/login.tsx"),
  route("not-found", "routes/not-found.tsx"),
  layout("routes/protected.tsx", [
    route("dashboard", "routes/dashboard.tsx"),
    route("profile", "routes/profile.tsx"),
  ]),
] satisfies RouteConfig;
