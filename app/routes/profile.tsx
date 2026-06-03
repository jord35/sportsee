import { useOutletContext } from "react-router";
import type { Route } from "./+types/profile";
import type { ProtectedOutletContext } from "./protected";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "SportSee - Profil" },
        {
            name: "description",
            content: "Votre profil utilisateur SportSee",
        },
    ];
}

function formatCreationDate(date: string) {
    return new Intl.DateTimeFormat("fr-FR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).format(new Date(date));
}

export default function Profile() {
    const { profile, statistics } = useOutletContext<ProtectedOutletContext>();

    return (
        <div>
            <section>
                <div>
                    <img
                        src={profile.profilePicture}
                        alt={`Profil de ${profile.firstName} ${profile.lastName}`}
                    />

                    <div>
                        <p>Profil utilisateur</p>
                        <h2>{profile.firstName} {profile.lastName}</h2>
                        <p>Compte cree le {formatCreationDate(profile.createdAt)}</p>
                    </div>
                </div>

                <div>
                    <div>
                        <p>Age</p>
                        <p>{profile.age} ans</p>
                    </div>
                    <div>
                        <p>Poids</p>
                        <p>{profile.weight} kg</p>
                    </div>
                    <div>
                        <p>Taille</p>
                        <p>{profile.height} cm</p>
                    </div>
                    <div>
                        <p>Sessions</p>
                        <p>{statistics.totalSessions}</p>
                    </div>
                </div>
            </section>

            <section>
                <article>
                    <p>Distance totale</p>
                    <p>{statistics.totalDistance} km</p>
                </article>

                <article>
                    <p>Duree totale</p>
                    <p>{Math.round(statistics.totalDuration / 60)} h</p>
                </article>

                <article>
                    <p>Rythme moyen</p>
                    <p>{Math.round(Number(statistics.totalDistance) / statistics.totalSessions)} km</p>
                    <p>Distance moyenne par session</p>
                </article>
            </section>
        </div>
    );
}
