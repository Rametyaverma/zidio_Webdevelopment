// import React, { useState, useRef } from "react";
// import * as XLSX from "xlsx";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//   ArcElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import { Line, Bar, Pie } from "react-chartjs-2";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//   ArcElement,
//   Title,
//   Tooltip,
//   Legend
// );

// // Helper component for Icons (using inline SVGs)
// const Icon = ({ name, className }) => {
//     const icons = {
//         uploadCloud: (
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//                 <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M12 12v9" /><path d="m16 16-4-4-4 4" />
//             </svg>
//         ),
//         fileText: (
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//                 <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />
//             </svg>
//         ),
//         barChart: (
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//                 <line x1="12" x2="12" y1="20" y2="10" /><line x1="18" x2="18" y1="20" y2="4" /><line x1="6" x2="6" y1="20" y2="16" />
//             </svg>
//         ),
//         users: (
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//                 <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
//             </svg>
//         ),
//         trash: (
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//                 <path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
//             </svg>
//         ),
//         view: (
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//                 <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" />
//             </svg>
//         ),
//         moreVertical: (
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" /></svg>
//         )
//     };
//     return icons[name] || null;
// };

// // --- Sub-components for the Dashboard ---

// const Header = () => (
//     <header className="flex items-center justify-between p-4 bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 rounded-t-xl">
//         <div>
//             <h1 className="text-xl font-bold text-white">Dashboard</h1>
//             <p className="text-sm text-gray-400">Welcome back, User!</p>
//         </div>
//         <div className="flex items-center space-x-4">
//             <button className="text-gray-400 hover:text-white">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
//             </button>
//             <img
//                 src="https://placehold.co/40x40/7c3aed/ffffff?text=U"
//                 alt="User Avatar"
//                 className="w-10 h-10 rounded-full border-2 border-purple-500"
//             />
//         </div>
//     </header>
// );

// const StatCard = ({ icon, title, value, change }) => (
//     <div className="p-4 bg-gray-800 rounded-lg">
//         <div className="flex items-center justify-between">
//             <div className="p-2 bg-purple-600/20 rounded-md">
//                 <Icon name={icon} className="w-6 h-6 text-purple-400" />
//             </div>
//             {change && <span className={`text-sm font-medium ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{change}</span>}
//         </div>
//         <div className="mt-4">
//             <p className="text-3xl font-bold text-white">{value}</p>
//             <p className="text-sm text-gray-400">{title}</p>
//         </div>
//     </div>
// );

// const FileUploadCard = () => {
//     const [excelData, setExcelData] = useState([]);
//     const [headers, setHeaders] = useState([]);
//     const [xaxis, setXaxis] = useState("");
//     const [yaxis, setYaxis] = useState("");
//     const [chartType, setChartType] = useState("line");
//     const [chartGenerated, setChartGenerated] = useState(false); // <-- new state

//     const chartRef = useRef(null);

//     // Handle file upload
//     const handleFileUpload = (e) => {
//         const file = e.target.files[0];
//         const reader = new FileReader();

//         reader.onload = (event) => {
//             const data = new Uint8Array(event.target.result);
//             const workbook = XLSX.read(data, { type: "array" });

//             const worksheet = workbook.Sheets[workbook.SheetNames[0]];
//             const jsonData = XLSX.utils.sheet_to_json(worksheet);

//             setExcelData(jsonData);
//             setHeaders(Object.keys(jsonData[0]));
//             setChartGenerated(false); // reset chart generation
//         };

//         reader.readAsArrayBuffer(file);
//     };

//     // Chart.js data
//     const chartData = {
//         labels: excelData.map((row) => row[xaxis]),
//         datasets: [
//             {
//                 label: `${yaxis} vs ${xaxis}`,
//                 data: excelData.map((row) => row[yaxis]),
//                 backgroundColor: ["rgba(75, 192, 192, 0.6)"],
//                 borderColor: "rgba(75, 192, 192, 1)",
//                 borderWidth: 2,
//             },
//         ],
//     };

//     // Download chart as PNG
//     const downloadChart = () => {
//         const chart = chartRef.current;
//         if (!chart) return;

//         const url = chart.toBase64Image();
//         const link = document.createElement("a");
//         link.href = url;
//         link.download = "chart.png";
//         link.click();
//     };

//     // Generate Chart Button handler
//     const handleGenerateChart = () => {
//         if (!xaxis || !yaxis) {
//             alert("Please select both X and Y axes.");
//             return;
//         }
//         setChartGenerated(true);
//     };

//     return (
//         <div className="pt-16 pb-24 flex flex-col items-center w-full">
//             <h1 className="text-4xl font-bold text-blue-800 text-center mb-6">
//                 Excel - Chart Generator
//             </h1>

//             {/* Styled File Upload */}
//             <label className="flex flex-col items-center px-6 py-4 bg-white text-blue-700 rounded-lg shadow-md tracking-wide uppercase border border-blue-400 cursor-pointer hover:bg-blue-100 mb-4">
//                 <span className="text-sm">Select Excel File</span>
//                 <input
//                     type="file"
//                     accept=".xlsx, .xls"
//                     onChange={handleFileUpload}
//                     className="hidden"
//                 />
//             </label>

//             {/* Dropdowns */}
//             {headers.length > 0 && (
//                 <div className="mt-4 space-x-4 flex flex-wrap justify-center">
//                     <label>
//                         X-Axis:
//                         <select
//                             onChange={(e) => setXaxis(e.target.value)}
//                             value={xaxis}
//                             className="ml-2 border border-gray-300 rounded px-2 py-1"
//                         >
//                             <option value="">Select</option>
//                             {headers.map((col) => (
//                                 <option key={col} value={col}>
//                                     {col}
//                                 </option>
//                             ))}
//                         </select>
//                     </label>

//                     <label>
//                         Y-Axis:
//                         <select
//                             onChange={(e) => setYaxis(e.target.value)}
//                             value={yaxis}
//                             className="ml-2 border border-gray-300 rounded px-2 py-1"
//                         >
//                             <option value="">Select</option>
//                             {headers.map((col) => (
//                                 <option key={col} value={col}>
//                                     {col}
//                                 </option>
//                             ))}
//                         </select>
//                     </label>

//                     <label>
//                         Chart Type:
//                         <select
//                             onChange={(e) => setChartType(e.target.value)}
//                             value={chartType}
//                             className="ml-2 border border-gray-300 rounded px-2 py-1"
//                         >
//                             <option value="line">Line</option>
//                             <option value="bar">Bar</option>
//                             <option value="pie">Pie</option>
//                         </select>
//                     </label>
//                 </div>
//             )}

//             {/* Generate Chart Button */}
//             {headers.length > 0 && (
//                 <button
//                     onClick={handleGenerateChart}
//                     className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//                 >
//                     Generate Chart
//                 </button>
//             )}

//             {/* Chart Display */}
//             {chartGenerated && (
//                 <div className="w-full max-w-3xl mt-6 mb-6">
//                     {chartType === "line" && <Line ref={chartRef} data={chartData} />}
//                     {chartType === "bar" && <Bar ref={chartRef} data={chartData} />}
//                     {chartType === "pie" && <Pie ref={chartRef} data={chartData} />}
//                 </div>
//             )}

//             {/* Download Button */}
//             {chartGenerated && (
//                 <button
//                     onClick={downloadChart}
//                     className="mb-6 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//                 >
//                     Download Chart
//                 </button>
//             )}
//         </div>
//     );
// };

// const HistoryTableRow = ({ file }) => {
//     const [dropdownOpen, setDropdownOpen] = useState(false);
//     const statusColor = {
//         'Completed': 'bg-green-500/20 text-green-400',
//         'Processing': 'bg-yellow-500/20 text-yellow-400',
//         'Failed': 'bg-red-500/20 text-red-400',
//     };
//     return (
//         <tr className="border-b border-gray-700 hover:bg-gray-800/50">
//             <td className="p-4 text-sm font-medium text-white">{file.name}</td>
//             <td className="p-4 text-sm text-gray-400">{file.date}</td>
//             <td className="p-4 text-sm text-gray-400">{file.size}</td>
//             <td className="p-4">
//                 <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColor[file.status]}`}>
//                     {file.status}
//                 </span>
//             </td>
//             <td className="relative p-4 text-right">
//                 <button onClick={() => setDropdownOpen(!dropdownOpen)} className="p-1 text-gray-400 rounded-md hover:bg-gray-700 hover:text-white">
//                     <Icon name="moreVertical" className="w-5 h-5" />
//                 </button>
//                 {dropdownOpen && (
//                     <div className="absolute right-0 z-10 w-40 mt-2 origin-top-right bg-gray-800 border border-gray-700 rounded-md shadow-lg">
//                         <div className="py-1">
//                             <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">
//                                 <Icon name="view" className="w-4 h-4 mr-2" /> View Analysis
//                             </a>
//                             <a href="#" className="flex items-center px-4 py-2 text-sm text-red-400 hover:bg-gray-700">
//                                 <Icon name="trash" className="w-4 h-4 mr-2" /> Delete
//                             </a>
//                         </div>
//                     </div>
//                 )}
//             </td>
//         </tr>
//     )
// };


// // --- Main Application Component ---
// export default function App() {
//     const mockHistory = [
//         { name: 'Q3_Sales_Report.xlsx', date: '2025-09-06', size: '2.1MB', status: 'Completed' },
//         { name: 'Marketing_Campaign_Data.xls', date: '2025-09-05', size: '500KB', status: 'Completed' },
//         { name: 'User_Activity_Log.xlsx', date: '2025-09-05', size: '15.7MB', status: 'Processing' },
//         { name: 'Inventory_Levels.xlsx', date: '2025-09-04', size: '780KB', status: 'Completed' },
//         { name: 'Financial_Projections_v2.xls', date: '2025-09-03', size: '1.2MB', status: 'Failed' },
//     ];

//     return (
//         <div className="flex h-screen font-sans text-gray-300 bg-gray-900">
//             {/* Sidebar - simplified for this example */}
//             <nav className="w-64 p-4 space-y-4 bg-gray-900 border-r border-gray-800">
//                 <div className="flex items-center space-x-2">
//                     <div className="p-2 bg-purple-600 rounded-lg">
//                         <Icon name="barChart" className="w-6 h-6 text-white" />
//                     </div>
//                     <h2 className="text-2xl font-bold text-white">DataViz</h2>
//                 </div>
//                 <div className="flex-grow">
//                     {['Dashboard', 'My Charts', 'Settings', 'Admin Panel'].map(item => (
//                         <a key={item} href="#" className={`flex items-center px-4 py-2 mt-2 rounded-lg transition-colors duration-200 ${item === 'Dashboard' ? 'bg-purple-600/30 text-white' : 'hover:bg-gray-800'}`}>
//                             {item}
//                         </a>
//                     ))}
//                 </div>
//             </nav>

//             {/* Main Content */}
//             <main className="flex-1 p-6 overflow-y-auto">
//                 <div className="bg-gray-800/30 rounded-xl">
//                     <Header />
//                     <div className="p-6">
//                         {/* Stats Grid */}
//                         <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
//                             <StatCard icon="fileText" title="Files Uploaded" value="128" change="+12.5%" />
//                             <StatCard icon="barChart" title="Charts Generated" value="452" change="+8.2%" />
//                             <StatCard icon="users" title="Active Users" value="32" change="-1.4%" />
//                             <StatCard icon="uploadCloud" title="Data Usage" value="2.7 GB" change="+5.0%" />
//                         </div>

//                         {/* Main Section: Upload and History */}
//                         <div className="grid grid-cols-1 gap-6 mt-8 lg:grid-cols-3">
//                             <div className="lg:col-span-1">
//                                 <FileUploadCard />
//                             </div>
//                             <div className="lg:col-span-2">
//                                 <div className="p-6 bg-gray-800 rounded-lg">
//                                     <h3 className="text-lg font-semibold text-white">Upload History</h3>
//                                     <div className="mt-4 overflow-x-auto">
//                                         <table className="w-full text-left">
//                                             <thead className="border-b border-gray-700">
//                                                 <tr>
//                                                     <th className="p-4 text-sm font-semibold text-gray-400">File Name</th>
//                                                     <th className="p-4 text-sm font-semibold text-gray-400">Date</th>
//                                                     <th className="p-4 text-sm font-semibold text-gray-400">Size</th>
//                                                     <th className="p-4 text-sm font-semibold text-gray-400">Status</th>
//                                                     <th className="p-4 text-sm font-semibold text-gray-400"></th>
//                                                 </tr>
//                                             </thead>
//                                             <tbody>
//                                                 {mockHistory.map((file, index) => (
//                                                     <HistoryTableRow key={index} file={file} />
//                                                 ))}
//                                             </tbody>
//                                         </table>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </main>
//         </div>
//     );
// }
