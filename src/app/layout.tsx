import "@fontsource-variable/nunito-sans";
import "@fontsource-variable/fraunces";
import "@fontsource/dancing-script/latin-600.css";
import "./style.css";
import "./opening.css";

export const metadata = {
  title: "Being Brighter",
  description: "A little space to check in, plan and focus with Pip.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
