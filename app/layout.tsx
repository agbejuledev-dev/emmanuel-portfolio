import "./globals.css";
export const metadata = { title: "Emmanuel Fadeyi | Architect turned cross-border deal maker", description: "From architecture to real estate and investor partnerships across Lagos, Kigali, London and Dubai." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
