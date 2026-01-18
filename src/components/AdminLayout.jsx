export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow px-6 py-4 flex justify-between">
        <h1 className="font-bold text-lg">Portal Olahraga - Admin</h1>
        <button className="text-red-500">Logout</button>
      </header>

      <main className="p-6 max-w-5xl mx-auto">
        {children}
      </main>
    </div>
  );
}
