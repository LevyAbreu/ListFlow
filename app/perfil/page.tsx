import ProfileHeader from "@/src/components/profile/ProfileHeader";
import AccountSettings from "@/src/components/profile/AccountSettings";
import AppPreferences from "@/src/components/profile/AppPreferences";
import DangerZone from "@/src/components/profile/DangerZone";

export default function ProfilePage() {
  return (
    <div className="p-8 max-w-5xl mx-auto bg-primary min-h-screen animate-in fade-in duration-700">
      <ProfileHeader />
      
      <div className="grid grid-cols-1 gap-10">
        <AccountSettings />
        <AppPreferences />
        <DangerZone />
      </div>

      <footer className="mt-12 text-center text-[10px] font-black text-text-muted/30 uppercase tracking-[0.5em]">
        <div>
          ListFlow v1.0 • Manaus/AM
        </div>
        <div>
          Made By - Levy Abreu
        </div>
      </footer>
    </div>
  );
}