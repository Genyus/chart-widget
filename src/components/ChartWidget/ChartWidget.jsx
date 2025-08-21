import React from 'react';
import ChartDisplay from './ChartDisplay';
import ChartLegend from './ChartLegend';
import { useChartData } from './hooks/useChartData';

const ChartWidget = () => {
  const { data, loading, error, refetch } = useChartData();

  if (error) {
    return (
      <div className="card p-6 max-w-4xl mx-auto">
        <div className="text-center">
          <div className="text-red-500 text-lg font-semibold mb-2">Error Loading Chart</div>
          <p className="text-gray-600 mb-4">{error.message}</p>
          <button onClick={refetch} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="card p-8">
        {/* Header with percentage info */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-2">
            <span className="text-gray-500 text-sm">16.7% ↑ $145.50 increased</span>
            <span className="text-2xl font-semibold text-gray-900">$4,005.65</span>
          </div>
        </div>

        {/* Chart Display */}
        <div className="mb-6">
          <ChartDisplay
            data={data}
            loading={loading}
          />
        </div>

        {/* Legend */}
        <ChartLegend />
      </div>
    </div>
  );
};

export default ChartWidget; 