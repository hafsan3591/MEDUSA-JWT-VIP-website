import './globals.css';

export const metadata = {
  title: 'Medusa JWT API',
  description: 'Premium JWT API Dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
