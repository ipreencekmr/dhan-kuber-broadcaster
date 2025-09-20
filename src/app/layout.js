import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
  title: 'Dhan Kuber Cooperative Society',
  description: 'WhatsApp Broadcast Dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
