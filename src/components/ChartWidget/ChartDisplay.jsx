import React from 'react';
import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis
} from 'recharts';

const ChartDisplay = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chart data...</p>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-400 text-6xl mb-4">📊</div>
          <p className="text-gray-600">No data available</p>
        </div>
      </div>
    );
  }

  // Colors matching the screenshot
  const colors = {
    China: '#3730A3',     // Dark navy blue
    UE: '#7C3AED',        // Purple
    USA: '#3B82F6',       // Medium blue  
    Canada: '#06B6D4',    // Teal
    Other: '#67E8F9'      // Light teal
  };

  // Transform data for individual bars with gaps
  const transformedData = data.map(item => ({
    month: item.month,
    China: item.China,
    UE: item.UE, 
    USA: item.USA,
    Canada: item.Canada,
    Other: item.Other,
    total: item.China + item.UE + item.USA + item.Canada + item.Other
  }));

  // Custom bar shape for rounded corners with gaps
  const RoundedStackedBar = (props) => {
    const { payload, x, y, width, height } = props;
    
    if (!payload || height <= 0) return null;

    const regions = ['China', 'UE', 'USA', 'Canada', 'Other'];
    const total = regions.reduce((sum, region) => sum + (payload[region] || 0), 0);
    const gap = 3; // Gap between segments
    
    // Calculate total height needed for all segments plus gaps
    const totalGaps = (regions.length - 1) * gap;
    const availableHeight = height - totalGaps;
    
    let currentY = y + height; // Start from bottom
    
    return (
      <g>
        {regions.map((region, index) => {
          const value = payload[region] || 0;
          const segmentHeight = (value / total) * availableHeight;
          
          if (segmentHeight <= 0) return null;
          
          // Add gap before each segment except the first one
          if (index > 0) {
            currentY -= gap;
          }
          
          currentY -= segmentHeight;
          
          return (
            <rect
              key={region}
              x={x}
              y={currentY}
              width={width}
              height={segmentHeight}
              fill={colors[region]}
              rx={8}
              ry={8}
            />
          );
        })}
      </g>
    );
  };

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={transformedData}
          margin={{ top: 40, right: 30, left: 20, bottom: 20 }}
          barCategoryGap="25%"
        >
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 14, fill: '#6B7280' }}
          />
          <YAxis hide />
          
          {/* Single bar with custom shape for stacked effect */}
          <Bar 
            dataKey="total" 
            shape={<RoundedStackedBar />}
          >
            <LabelList 
              dataKey="total"
              position="top" 
              formatter={(value) => `$${value.toLocaleString()}`}
              style={{ fill: '#374151', fontSize: '14px', fontWeight: '500' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartDisplay; 