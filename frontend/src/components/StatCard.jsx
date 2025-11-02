import React from "react";
import Icon from "./Icon";

const StatCard = ({ icon, title, value, change }) => (
    <div className="p-4 bg-gray-800 rounded-lg">
        <div className="flex items-center justify-between">
            <div className="p-2 bg-purple-600/20 rounded-md">
                <Icon name={icon} className="w-6 h-6 text-purple-400" />
            </div>
            {change && <span className={`text-sm font-medium ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{change}</span>}
        </div>
        <div className="mt-4">
            <p className="text-3xl font-bold text-white">{value}</p>
            <p className="text-sm text-gray-400">{title}</p>
        </div>
    </div>
);

export default StatCard;
