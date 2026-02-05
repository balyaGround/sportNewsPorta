import AdminLayout from "../../layouts/AdminLayout";

export default function Dashboard() {
  return (
    <AdminLayout title="Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Total Berita</p>
          <h3 className="text-2xl font-bold">—</h3>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Headline</p>
          <h3 className="text-2xl font-bold">—</h3>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Views Hari Ini</p>
          <h3 className="text-2xl font-bold">—</h3>
        </div>
      </div>
    </AdminLayout>
  );
}
