export const metadata = {
  title: "Crypto AI",
  description: "AI Crypto Monitoring System"
};

export default function RootLayout({ children }) {
  return (
    <html lang="hu">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
