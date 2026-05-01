import "./globals.css";
import { CartProvider } from "./context/CartContext";
import Navbar from "./component/Navbar";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
       <Navbar/>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}