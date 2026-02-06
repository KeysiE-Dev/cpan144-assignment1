import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "CPAN 144 Assignment 1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

