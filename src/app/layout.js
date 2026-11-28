import "./globals.css";

export const metadata = {
  title: "Kavya | Personal Portfolio",
  description: "Personal portfolio website of Kavya",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
