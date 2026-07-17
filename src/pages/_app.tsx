import "@/styles/globals.css";

import type { AppProps } from "next/app";

import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import Providers from "@/components/provider/Providers";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Providers>
      <Navbar />

      <Component {...pageProps} />

      <Footer />
    </Providers>
  );
}
