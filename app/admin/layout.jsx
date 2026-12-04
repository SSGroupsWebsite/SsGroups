export const metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

// Always rendered per request: never cached.
export const dynamic = "force-dynamic";

export default function AdminRootLayout({ children }) {
  return children;
}
