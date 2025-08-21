import { useMemo } from 'react';

const metricConfigs = {
  revenue: {
    label: 'Revenue',
    color: '#3B82F6',
    format: 'currency',
    yAxisDomain: [0, 'dataMax + 10000']
  },
  users: {
    label: 'Users',
    color: '#10B981',
    format: 'number',
    yAxisDomain: [0, 'dataMax + 200']
  },
  orders: {
    label: 'Orders',
    color: '#F59E0B',
    format: 'number',
    yAxisDomain: [0, 'dataMax + 50']
  },
  conversion: {
    label: 'Conversion Rate',
    color: '#EF4444',
    format: 'percentage',
    yAxisDomain: [0, 5]
  }
};

export const useChartConfig = (chartType, selectedMetrics) => {
  const chartConfig = useMemo(() => {
    const datasets = selectedMetrics.map(metric => ({
      key: metric,
      ...metricConfigs[metric]
    }));

    const baseConfig = {
      datasets,
      chartType,
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 750,
        easing: 'easeInOutQuart'
      }
    };

    // Chart-specific configurations
    switch (chartType) {
      case 'line':
        return {
          ...baseConfig,
          lineConfig: {
            strokeWidth: 2,
            dotRadius: 4,
            activeDotRadius: 6,
            smooth: true
          }
        };
      
      case 'area':
        return {
          ...baseConfig,
          areaConfig: {
            fillOpacity: 0.1,
            strokeWidth: 2,
            smooth: true
          }
        };
      
      case 'bar':
        return {
          ...baseConfig,
          barConfig: {
            barWidth: '60%',
            borderRadius: 4,
            grouped: true
          }
        };
      
      default:
        return baseConfig;
    }
  }, [chartType, selectedMetrics]);

  const updateChartConfig = (newConfig) => {
    // This function can be used to update chart configuration dynamically
    // For now, the config is derived from props, but you could extend this
    // to allow runtime configuration changes
    console.log('Chart config updated:', newConfig);
  };

  return {
    chartConfig,
    updateChartConfig
  };
}; 