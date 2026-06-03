import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

const TOKEN_KEY = "sportsee_token";
const EXPIRATION_KEY = "sportsee_expires_at";
const TOKEN_DURATION = 3600000; // 1 heure en millisecondes

type AuthContextType = {
    token: string | null;
    isAuthenticated: boolean;
    login: (token: string) => void;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

function getStoredToken(): string | null {
    if (typeof window === "undefined") return null;

    // Vérifier si le token a expiré
    const expiresAt = sessionStorage.getItem(EXPIRATION_KEY);
    if (expiresAt && Date.now() > parseInt(expiresAt, 10)) {
        sessionStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(EXPIRATION_KEY);
        return null;
    }

    return sessionStorage.getItem(TOKEN_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(getStoredToken);

    const login = useCallback((newToken: string) => {
        sessionStorage.setItem(TOKEN_KEY, newToken);
        sessionStorage.setItem(EXPIRATION_KEY, String(Date.now() + TOKEN_DURATION));
        setToken(newToken);
    }, []);

    const logout = useCallback(() => {
        sessionStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(EXPIRATION_KEY);
        setToken(null);
    }, []);

    const value: AuthContextType = {
        token,
        isAuthenticated: token !== null,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
