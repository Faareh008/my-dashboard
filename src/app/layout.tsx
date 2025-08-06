import './globals.css';
import SessionProviderWrapper from '../../components/SessionProviderWrapper';
import Sidebar from '../../components/Sidebar';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>
          <div className="flex min-h-screen">
            <div className="w-64 bg-white shadow">
              <Sidebar />
            </div>
            <main className="flex-1 p-6 bg-gray-50">{children}</main>
          </div>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
