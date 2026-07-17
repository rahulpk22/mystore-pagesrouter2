import { ReactNode } from "react";

import { CartProvider } from "@/context/CartContext";

interface Props {
  children: ReactNode;
}

export default function Providers({ children }: Props) {
  return <CartProvider>{children}</CartProvider>;
}
