import AdminShell from "@/components/admin/AdminShell";
import { logout } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/server/auth";
import { getContent } from "@/lib/server/content";
import { countUnreadEnquiries } from "@/lib/server/enquiries";

// Each page below also calls requireAdmin: layouts do not re-run on every navigation.
export default async function PanelLayout({ children }) {
  const user = await requireAdmin();
  const [settings, unread] = await Promise.all([getContent("settings"), countUnreadEnquiries()]);

  return (
    <AdminShell
      brand={settings.companyName}
      email={user.email}
      unread={unread}
      logoutAction={logout}
    >
      {children}
    </AdminShell>
  );
}
