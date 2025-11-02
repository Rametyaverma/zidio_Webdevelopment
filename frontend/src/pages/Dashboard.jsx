/* --- Dashboard.jsx --- */
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUploads } from "../features/uploadSlice";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
// import HistoryTableRow from "../components/HistoryTableRow";
// import FileUploadCard from "../components/FileUploadCard";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user, role } = useSelector((state) => state.auth);
  const { items: uploads, loading, error } = useSelector((state) => state.uploads);

  useEffect(() => {
    dispatch(fetchUploads());
  }, [dispatch]);

  return (
    <div className="bg-gray-800/30 rounded-xl min-h-screen">
      <Header />

      <div className="p-6">
        {/* User Welcome */}
        <div className="mb-6 text-white">
          
          <h1 className="text-4xl font-bold text-white">Dashboard</h1>
          {/* <p className="text-gray-400">
            {user?.email} {role ? `• Role: ${role}` : ""}
          </p> */}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard icon="fileText" title="Files Uploaded" value={uploads.length} change="+12.5%" />
          <StatCard icon="barChart" title="Charts Generated" value="452" change="+8.2%" />
          <StatCard icon="users" title="Active Users" value="32" change="-1.4%" />
          <StatCard icon="uploadCloud" title="Data Usage" value="2.7 GB" change="+5.0%" />
        </div>

        
        {/* Upload History */}
        <div className="mt-10">
          <div className="p-6 bg-gray-800 rounded-lg">
            <h3 className="text-lg font-semibold text-white">Upload History</h3>
            <div className="mt-4 overflow-x-auto">
              {loading ? (
                <p className="text-gray-400">Loading uploads...</p>
              ) : error ? (
                <p className="text-red-500">{error}</p>
              ) : uploads.length > 0 ? (
                <table className="w-full text-left">
                  <thead className="border-b border-gray-700">
                    <tr>
                      <th className="p-4 text-sm font-semibold text-gray-400">File Name</th>
                      <th className="p-4 text-sm font-semibold text-gray-400">Date</th>
                      <th className="p-4 text-sm font-semibold text-gray-400">Size</th>
                      <th className="p-4 text-sm font-semibold text-gray-400">Status</th>
                      <th className="p-4 text-sm font-semibold text-gray-400"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {uploads.map((file) => <HistoryTableRow key={file._id} file={file} />)
}
                  </tbody>
                </table>
              ) : (
                <p className="text-gray-400">No uploads yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
