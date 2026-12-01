import "./globals.css";
import BackToTop from "./components/BackToTop";

export const metadata = {
  title: "After Motion Z",
  description:
    "Create amazing videos on your Android phone with After Motion Z.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        {children}
        <BackToTop />
      </body>
    </html>
  );
}