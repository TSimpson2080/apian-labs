import "./globals.css";

export const metadata = {
  title: "Relay Send + Trace Example",
  description: "Example UI for sending a message and fetching a trace from Apian Labs Relay.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="page">
          <header className="header">
            <h1>Apian Labs Relay</h1>
            <p>Send a test message and fetch its trace timeline.</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
