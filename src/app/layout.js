import './globals.css';
import Navbar from '../components/Navbar';
import { ModProvider } from '../context/ModContext'; // <-- Make sure this is here

export const metadata = {
  title: 'Study Buddy',
  description: 'Promoting mental health and time management for students.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ModProvider> {/* This provider must wrap all children */}
          <div className="container">
            <Navbar />
            <main className="content">{children}</main>
          </div>
        </ModProvider>
      </body>
    </html>
  );
}