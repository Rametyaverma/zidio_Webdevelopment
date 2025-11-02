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

// function FileUpload() {
//   const [excelData, setExcelData] = useState([]);
//   const [headers, setHeaders] = useState([]);
//   const [xaxis, setXaxis] = useState("");
//   const [yaxis, setYaxis] = useState("");
//   const [chartType, setChartType] = useState("line");
//   const [chartGenerated, setChartGenerated] = useState(false); // <-- new state

//   const chartRef = useRef(null);

//   // Handle file upload
//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     const reader = new FileReader();

//     reader.onload = (event) => {
//       const data = new Uint8Array(event.target.result);
//       const workbook = XLSX.read(data, { type: "array" });

//       const worksheet = workbook.Sheets[workbook.SheetNames[0]];
//       const jsonData = XLSX.utils.sheet_to_json(worksheet);

//       setExcelData(jsonData);
//       setHeaders(Object.keys(jsonData[0]));
//       setChartGenerated(false); // reset chart generation
//     };

//     reader.readAsArrayBuffer(file);
//   };

//   // Chart.js data
//   const chartData = {
//     labels: excelData.map((row) => row[xaxis]),
//     datasets: [
//       {
//         label: `${yaxis} vs ${xaxis}`,
//         data: excelData.map((row) => row[yaxis]),
//         backgroundColor: ["rgba(75, 192, 192, 0.6)"],
//         borderColor: "rgba(75, 192, 192, 1)",
//         borderWidth: 2,
//       },
//     ],
//   };

//   // Download chart as PNG
//   const downloadChart = () => {
//     const chart = chartRef.current;
//     if (!chart) return;

//     const url = chart.toBase64Image();
//     const link = document.createElement("a");
//     link.href = url;
//     link.download = "chart.png";
//     link.click();
//   };

//   // Generate Chart Button handler
//   const handleGenerateChart = () => {
//     if (!xaxis || !yaxis) {
//       alert("Please select both X and Y axes.");
//       return;
//     }
//     setChartGenerated(true);
//   };

//   return (
//     <div className="pt-16 pb-24 flex flex-col items-center w-full">
//       <h1 className="text-4xl font-bold text-white-800 text-center mb-6">
//         Excel - Chart Generator
//       </h1>

//       {/* Styled File Upload */}
//       <label className="flex flex-col items-center px-6 py-4 bg-white text-blue-700 rounded-lg shadow-md tracking-wide uppercase border border-blue-400 cursor-pointer hover:bg-blue-100 mb-4">
//         <span className="text-sm">Select Excel File</span>
//         <input
//           type="file"
//           accept=".xlsx, .xls"
//           onChange={handleFileUpload}
//           className="hidden"
//         />
//       </label>

//       {/* Dropdowns */}
//       {headers.length > 0 && (
//         <div className="mt-4 space-x-4 flex flex-wrap justify-center">
//           <label>
//             X-Axis:
//             <select
//               onChange={(e) => setXaxis(e.target.value)}
//               value={xaxis}
//               className="ml-2 border border-gray-300 rounded px-2 py-1"
//             >
//               <option value="">Select</option>
//               {headers.map((col) => (
//                 <option key={col} value={col}>
//                   {col}
//                 </option>
//               ))}
//             </select>
//           </label>

//           <label>
//             Y-Axis:
//             <select
//               onChange={(e) => setYaxis(e.target.value)}
//               value={yaxis}
//               className="ml-2 border border-gray-300 rounded px-2 py-1"
//             >
//               <option value="">Select</option>
//               {headers.map((col) => (
//                 <option key={col} value={col}>
//                   {col}
//                 </option>
//               ))}
//             </select>
//           </label>

//           <label>
//             Chart Type:
//             <select
//               onChange={(e) => setChartType(e.target.value)}
//               value={chartType}
//               className="ml-2 border border-gray-300 rounded px-2 py-1"
//             >
//               <option value="line">Line</option>
//               <option value="bar">Bar</option>
//               <option value="pie">Pie</option>
//             </select>
//           </label>
//         </div>
//       )}

//       {/* Generate Chart Button */}
//       {headers.length > 0 && (
//         <button
//           onClick={handleGenerateChart}
//           className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           Generate Chart
//         </button>
//       )}

//       {/* Chart Display */}
//       {chartGenerated && (
//         <div className="w-full max-w-3xl mt-6 mb-6">
//           {chartType === "line" && <Line ref={chartRef} data={chartData} />}
//           {chartType === "bar" && <Bar ref={chartRef} data={chartData} />}
//           {chartType === "pie" && <Pie ref={chartRef} data={chartData} />}
//         </div>
//       )}

//       {/* Download Button */}
//       {chartGenerated && (
//         <button
//           onClick={downloadChart}
//           className="mb-6 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//         >
//           Download Chart
//         </button>
//       )}
//     </div>
//   );
// }

// export default FileUpload;
