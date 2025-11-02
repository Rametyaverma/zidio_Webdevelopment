// src/components/FileUploadCard.jsx
import React, { useState, useRef, useEffect } from "react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  RadialLinearScale,
} from "chart.js";
import { Line, Bar, Pie, Doughnut, Scatter, Radar } from "react-chartjs-2";
import { useDispatch } from "react-redux";
import { uploadFile, fetchUploads } from "../features/uploadSlice";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend
);

export default function FileUploadCard() {
  const [excelData, setExcelData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [xaxis, setXaxis] = useState("");
  const [yaxes, setYaxes] = useState([]);
  const [chartType, setChartType] = useState("line");
  const [chartGenerated, setChartGenerated] = useState(false);
  const [chartTitle, setChartTitle] = useState("My Chart");
  const [showLegend, setShowLegend] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [chartColor, setChartColor] = useState("rgba(75, 192, 192, 0.6)");
  const [stats, setStats] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [openDownload, setOpenDownload] = useState(false);
  const [openXaxis, setOpenXaxis] = useState(false);
  const [openYAxis, setOpenYAxis] = useState(false);
  const [openChartType, setOpenChartType] = useState(false);

  const chartRef = useRef(null);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();

  // --- File Upload & Parsing ---
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    const validTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];
    const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!validTypes.includes(file.type) && ![".xls", ".xlsx"].includes(ext)) {
      setUploadStatus("error");
      setUploadProgress(0);
      alert("❌ Invalid file type! Only Excel (.xls/.xlsx) allowed.");
      return;
    }

    setUploadProgress(0);
    setUploadStatus("uploading");

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        setExcelData(jsonData);
        setHeaders(Object.keys(jsonData[0]));
        setChartGenerated(false);

        let progress = 0;
        const interval = setInterval(() => {
          progress += 20;
          if (progress >= 100) {
            clearInterval(interval);
            setUploadProgress(100);
            setUploadStatus("success");
          } else setUploadProgress(progress);
        }, 200);
      } catch (err) {
        console.error(err);
        setUploadStatus("error");
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // --- Compute Stats ---
  const computeStats = (col) => {
    const values = excelData.map((row) => parseFloat(row[col])).filter((v) => !isNaN(v));
    if (!values.length) return null;
    const mean = (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2);
    const min = Math.min(...values).toFixed(2);
    const max = Math.max(...values).toFixed(2);
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
      sorted.length % 2 !== 0 ? sorted[mid].toFixed(2) : ((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2);
    return { mean, min, max, median };
  };

  // --- Chart Data ---
  const chartData = {
    labels: excelData.map((row) => row[xaxis]),
    datasets: yaxes.map((y) => ({
      label: `${y} vs ${xaxis}`,
      data: excelData.map((row) => row[y]),
      backgroundColor: chartColor,
      borderColor: chartColor,
      borderWidth: 2,
    })),
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: showLegend },
      title: { display: true, text: chartTitle, font: { size: 18 } },
    },
    scales: {
      x: { grid: { display: showGrid } },
      y: { grid: { display: showGrid } },
    },
  };

  // --- Generate Chart + Upload Metadata ---
  const handleGenerateChart = async () => {
    if (!xaxis || yaxes.length === 0) {
      alert("Select X axis and Y axis.");
      return;
    }

    setChartGenerated(true);
    const computedStats = computeStats(yaxes[0]);
    setStats(computedStats);

    const formData = new FormData();
    if (selectedFile) formData.append("file", selectedFile);
    formData.append("chartType", chartType);
    formData.append("xaxis", xaxis);
    formData.append("yaxes", JSON.stringify(yaxes));
    formData.append("stats", JSON.stringify(computedStats));
    formData.append("excelData", JSON.stringify(excelData));

    try {
      const res = await dispatch(uploadFile(formData)).unwrap();
      if (res) dispatch(fetchUploads());
    } catch (err) {
      console.error("Upload failed:", err);
      // alert("Upload failed!");
    }
  };

  // --- Download Chart ---
  const downloadChart = (format) => {
    if (!chartRef.current) return;
    const url = chartRef.current.toBase64Image();
    if (format === "png") {
      const link = document.createElement("a");
      link.href = url;
      link.download = "chart.png";
      link.click();
    } else if (format === "pdf") {
      const pdf = new jsPDF();
      pdf.addImage(url, "PNG", 15, 40, 180, 100);
      pdf.save("chart.pdf");
    }
  };

  // --- Close dropdown when clicking outside ---
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDownload(false);
        setOpenXaxis(false);
        setOpenYAxis(false);
        setOpenChartType(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- Render Chart DropUp Menu Component ---
  const DropUp = ({ label, value, options, isOpen, setIsOpen, onSelect }) => (
    <div className="mb-4 bg-white shadow-md rounded-xl p-4 relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <div className="relative inline-block w-full text-left">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex justify-between w-full rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-400"
        >
          {value || "-- Select --"}
          <svg
            className="w-5 h-5 ml-2 -mr-1 transition-transform duration-200"
            style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 15l-7-7-7 7" />
          </svg>
        </button>
        {isOpen && (
          <div className="origin-bottom-left absolute bottom-full left-0 mb-2 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
            <div className="py-1">
              {options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { onSelect(opt); setIsOpen(false); }}
                  className={`block w-full text-left px-4 py-2 text-sm ${value === opt ? "bg-purple-100 text-purple-700" : "text-gray-700 hover:bg-purple-50"
                    }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="pt-6 flex flex-col items-center w-full">

      {/* === File Upload Section === */}
      <div
        className={`relative flex flex-col items-center justify-center w-full max-w-3xl h-52 p-8 border-2 border-dashed rounded-2xl shadow-lg transition bg-gradient-to-br
          ${uploadStatus === "success"
            ? "border-green-500 from-green-50 to-white"
            : uploadStatus === "error"
              ? "border-red-500 from-red-50 to-white"
              : "border-purple-400 from-purple-50 to-white hover:border-purple-600"
          }`}
        onDrop={(e) => { e.preventDefault(); handleFileUpload({ target: { files: e.dataTransfer.files } }); }}
        onDragOver={(e) => e.preventDefault()}
      >
        <input
          type="file"
          accept=".xlsx, .xls"
          onChange={handleFileUpload}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        <svg className="w-14 h-14 text-purple-600 mb-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M4 12l8-8 8 8M12 4v12" />
        </svg>
        <p className="text-gray-800 font-semibold">Drag & Drop your Excel file here</p>
        <p className="text-sm text-gray-500">or click to browse</p>
        <p className="text-xs text-gray-400">Supported Formats: .xls, .xlsx</p>
        {uploadStatus !== "idle" && (
          <div className="w-full mt-4">
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${uploadStatus === "error"
                    ? "bg-red-500"
                    : uploadStatus === "success"
                      ? "bg-green-500"
                      : "bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-[length:200%_100%] animate-progress"
                  }`}
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className={`mt-2 text-sm font-medium text-center ${uploadStatus === "error" ? "text-red-600" : uploadStatus === "success" ? "text-green-600" : "text-blue-600"}`}>
              {uploadStatus === "uploading" && "Uploading..."}
              {uploadStatus === "success" && "✅ File Uploaded Successfully"}
              {uploadStatus === "error" && "❌ Error reading file"}
            </p>
          </div>
        )}
      </div>

      {/* === Chart Config & Generate === */}
      {uploadStatus === "success" && headers.length > 0 && (
        <div className="mt-10 bg-gradient-to-br from-purple-50 via-white to-purple-100 shadow-xl rounded-2xl p-8 w-full max-w-4xl border border-purple-200">

          <DropUp
            label="X-Axis"
            value={xaxis}
            options={headers}
            isOpen={openXaxis}
            setIsOpen={setOpenXaxis}
            onSelect={setXaxis}
          />
          <DropUp
            label="Y-Axis"
            value={yaxes[0]}
            options={headers}
            isOpen={openYAxis}
            setIsOpen={setOpenYAxis}
            onSelect={(val) => setYaxes([val])}
          />
          <DropUp
            label="Chart Type"
            value={chartType}
            options={["line", "bar", "pie", "doughnut", "scatter", "radar"]}
            isOpen={openChartType}
            setIsOpen={setOpenChartType}
            onSelect={setChartType}
          />

          <button
            onClick={handleGenerateChart}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl shadow-lg hover:from-purple-700 hover:to-purple-800 transition font-semibold mt-6"
          >
            🚀 Generate Chart
          </button>
        </div>
      )}

      {/* === Chart Display === */}
      {chartGenerated && (
        <div className="w-full max-w-5xl mt-10 mb-6 bg-white shadow-lg rounded-xl p-6">
          {chartType === "line" && <Line ref={chartRef} data={chartData} options={chartOptions} height={400} />}
          {chartType === "bar" && <Bar ref={chartRef} data={chartData} options={chartOptions} height={400} />}
          {chartType === "pie" && <Pie ref={chartRef} data={chartData} options={chartOptions} height={400} />}
          {chartType === "doughnut" && <Doughnut ref={chartRef} data={chartData} options={chartOptions} height={400} />}
          {chartType === "scatter" && <Scatter ref={chartRef} data={chartData} options={chartOptions} height={400} />}
          {chartType === "radar" && <Radar ref={chartRef} data={chartData} options={chartOptions} height={400} />}
          {chartType === "3d" && <div className="text-center text-red-500">🚀 3D Charts with Three.js coming soon!</div>}

          {/* === Download Buttons === */}
          <div className="mt-6 flex gap-4 justify-center">
            <button
              onClick={() => downloadChart("png")}
              className="px-6 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition font-semibold"
            >
              📷 Download PNG
            </button>
            <button
              onClick={() => downloadChart("pdf")}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition font-semibold"
            >
              📄 Download PDF
            </button>
          </div>
        </div>
      )};

      {/* === Stats & Download === */}
      {stats && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 w-full max-w-lg mb-6 shadow-md">
          <h2 className="text-lg font-bold text-purple-700 mb-2">📈 Data Insights</h2>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p><strong>Mean:</strong> {stats.mean}</p>
            <p><strong>Median:</strong> {stats.median}</p>
            <p><strong>Min:</strong> {stats.min}</p>
            <p><strong>Max:</strong> {stats.max}</p>
          </div>
        </div>
      )}


    </div>
  );
}
