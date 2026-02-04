import "./globals.css";
import Header from "./components/Header";

export const metadata = {
  title: "Rania | Web Developer",
  description: "Portfolio de développeuse web – clean, moderne et professionnel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
