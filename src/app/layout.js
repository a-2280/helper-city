import Header from "@/components/header";
import "../scss/site.scss"

export const metadata = {
  title: "Helper City",
  description:
    "Explore historic Main Street, local art, and the outdoors. There’s a lot to love about life here.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><Header />{children}</body>
    </html>
  );
}
