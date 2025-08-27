import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "../store";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const token = useAppSelector((s) => s.auth.token);
    const location = useLocation();
    if (!token) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }
    return <>{children}</>;
}
