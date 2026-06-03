import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "SportSee" },
    { name: "description", content: "Bienvenue sur SportSee" },
  ];
}

export default function Home() {
  return (
    <div>
      <h1>SportSee</h1>
      <p>Bienvenue sur SportSee, votre application de suivi sportif.</p>
      <nav>
        <Link to="/login">Connexion</Link>
      </nav>
    </div>
  );
}
