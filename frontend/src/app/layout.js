import "./globals.css";
import ReduxProvider from "../redux/Provider";

export const metadata = {
  title: "CMS",
  description: "Content Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}