import "./globals.css";

export const metadata = {
  title: "Authentication App",
  description: "Login and Signup Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
