import { ExchangeProvider } from "@/context/ExchangeActorContext";
import { LanguageProvider } from "@/context/LanguageContext";
import "@/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ExchangeProvider>
      <LanguageProvider>
        <Component {...pageProps} />
      </LanguageProvider>
    </ExchangeProvider>
  );
}
