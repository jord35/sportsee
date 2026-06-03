import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";


export default [
  index("routes/login.tsx"),
  route("*", "routes/not-found.tsx"),
  layout("routes/protected.tsx", [
    route("dashboard", "routes/dashboard.tsx"),
    route("profile", "routes/profile.tsx"),
  ]),
] satisfies RouteConfig;
