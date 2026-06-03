import { useState, type FormEvent } from "react";
import { redirect, useNavigate } from "react-router";
import { useAuth } from "../contexts/auth";
import type { Route } from "./+types/login";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "SportSee - Connexion" },
        { name: "description", content: "Connectez-vous à votre compte SportSee" },
    ];
}

export async function clientLoader({ }: Route.ClientLoaderArgs) {
    // If already authenticated, redirect to dashboard
    const token =
        typeof window !== "undefined"
            ? localStorage.getItem("sportsee_token")
            : null;
    if (token) {
        return redirect("/dashboard");
    }
    return null;
}

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            const response = await fetch("http://localhost:8000/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || "Identifiants invalides");
            }

            const data = await response.json();
            login(data.token);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Une erreur est survenue",
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div>
            <div>
                <h1>SportSee</h1>
                <p>Connectez-vous pour accéder à votre tableau de bord</p>

                {error && (
                    <div>{error}</div>
                )}

                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="username">Nom d'utilisateur</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            autoComplete="username"
                            placeholder="Entrez votre nom d'utilisateur"
                        />
                    </div>

                    <div>
                        <label htmlFor="password">Mot de passe</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="current-password"
                            placeholder="Entrez votre mot de passe"
                        />
                    </div>

                    <button type="submit" disabled={isLoading}>
                        {isLoading ? "Connexion..." : "Se connecter"}
                    </button>
                </form>

                <p>
                    Comptes de test : sophiemartin / password123, emmaleroy / password789,
                    marcdubois / password456
                </p>
            </div>
        </div>
    );
}
