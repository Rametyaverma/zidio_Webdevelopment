/* --- HistoryTableRow.jsx --- */
import React, { useState } from 'react';
import Icon from './Icon';

export default function HistoryTableRow({ file }) {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const statusColor = {
        'Completed': 'bg-green-500/20 text-green-400',
        'Processing': 'bg-yellow-500/20 text-yellow-400',
        'Failed': 'bg-red-500/20 text-red-400',
    };

    return (
        <tr className="border-b border-gray-700 hover:bg-gray-800/50">
            <td className="p-4 text-sm font-medium text-white">{file.name}</td>
            <td className="p-4 text-sm text-gray-400">{file.date}</td>
            <td className="p-4 text-sm text-gray-400">{file.size}</td>
            <td className="p-4">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColor[file.status]}`}>{file.status}</span>
            </td>
            <td className="relative p-4 text-right">
                <button onClick={() => setDropdownOpen(!dropdownOpen)} className="p-1 text-gray-400 rounded-md hover:bg-gray-700 hover:text-white">
                    <Icon name="moreVertical" className="w-5 h-5" />
                </button>
                {dropdownOpen && (
                    <div className="absolute right-0 z-10 w-40 mt-2 origin-top-right bg-gray-800 border border-gray-700 rounded-md shadow-lg">
                        <div className="py-1">
                            <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">
                                <Icon name="view" className="w-4 h-4 mr-2" /> View Analysis
                            </a>
                            <a href="#" className="flex items-center px-4 py-2 text-sm text-red-400 hover:bg-gray-700">
                                <Icon name="trash" className="w-4 h-4 mr-2" /> Delete
                            </a>
                        </div>
                    </div>
                )}
            </td>
        </tr>
    );
}
