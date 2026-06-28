import "./globals.css";
import { ConsentProvider } from "./components/consent-provider";

export const metadata = {
  title: "Szívből sütve | Pékségi partnerség",
  description:
    "A Szívből sütve pékségeket köt össze gondozási intézményekkel, hogy az el nem adott süteményekből születésnapi ünnep legyen.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="hu">
      <body><ConsentProvider>{children}</ConsentProvider></body>
    </html>
  );
}
