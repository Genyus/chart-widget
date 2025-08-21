import React from 'react';

const ChartLegend = () => {
  // Colors and labels matching the screenshot
  const regions = [
    { name: 'China', color: '#3730A3' },
    { name: 'UE', color: '#7C3AED' },
    { name: 'USA', color: '#3B82F6' },
    { name: 'Canada', color: '#06B6D4' },
    { name: 'Other', color: '#67E8F9' }
  ];

  return (
    <div className="flex justify-center mt-8">
      <div className="flex flex-wrap items-center gap-6">
        {regions.map((region) => (
          <div key={region.name} className="flex items-center">
            <div
              className="w-4 h-4 rounded-sm mr-2"
              style={{ backgroundColor: region.color }}
            />
            <span className="text-sm text-gray-600 font-medium">
              {region.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChartLegend; 