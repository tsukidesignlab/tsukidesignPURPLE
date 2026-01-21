
import "./globals.css";

export const metadata = {
  title: "Tsuki Design & Innovation Lab",
  description: "StellarVision – Visual Training for Children",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
