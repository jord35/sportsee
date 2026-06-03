import type { Route } from "./+types/not-found";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Page introuvable - SportSee" },
        { name: "description", content: "La page demandée n'existe pas." },
    ];
}

export default function NotFound() {
    return (
        <div>
            <h1>404</h1>
            <h2>
                Page introuvable
            </h2>
            <p>
                La page que vous recherchez n'existe pas ou a été déplacée.
                Vérifiez l'URL ou retournez à l'accueil.
            </p>
            <a
                href="/"
                
            >
                Retour à l'accueil
            </a>
        </div>
    );
}
