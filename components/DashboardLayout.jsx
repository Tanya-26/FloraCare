export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-green-600 p-4 text-white font-bold text-xl shadow-md">
        Greenhouse Dashboard
      </nav>
      <main className="p-6 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}