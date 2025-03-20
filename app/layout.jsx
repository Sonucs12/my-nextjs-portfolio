import './styles/globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>My Portfolio</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
