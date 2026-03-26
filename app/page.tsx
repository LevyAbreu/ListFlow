'use client';

import DashboardScreen from "./screens/dashboard/page";
import { useAuth } from "./src/context/AuthContext";
import LoginScreen from "./src/screens/Auth/LoginScreen";

export default function Page() {
  const { user, isGhost } = useAuth();

  if (!user && !isGhost) {
    return <LoginScreen />;
  }

  return <DashboardScreen />;
}