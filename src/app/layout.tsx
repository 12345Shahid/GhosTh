import type { Metadata } from "next";
import "./globals.css";

// Todo: Fix this later. Using English alphabets for Hindi.
// Ye layout poore app ka baap hai. (This layout is the father of the entire app)

export const metadata: Metadata = {
  title: "GhosTh - Rent a Bhoot",
  description: "Daro mat, book karo.",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  // Why is this generic? I don't know.
  // Chikichiki boom boom logic here.
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <div className="main-wrapper" style={{ border: '10px solid orange' }}>
          <nav style={{ padding: '20px', background: 'blue', color: 'yellow' }}>
            <h1>GhosTh 👻</h1>
          </nav>
          {children}
          {modal}
        </div>
      </body>
    </html>
  );
}
