import { useCallback, useEffect, useState } from 'react';

// Function to load chart data from JSON file
const loadChartData = async () => {
  try {
    const response = await fetch('/data/chart-data.json');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const jsonData = await response.json();
    
    // Transform the data to include calculated totals
    const transformedData = jsonData.data.map(item => ({
      ...item,
      total: Number((item.China + item.UE + item.USA + item.Canada + item.Other).toFixed(2))
    }));
    
    return {
      data: transformedData,
      metadata: jsonData.metadata
    };
  } catch (error) {
    console.error('Error loading chart data:', error);
    throw new Error('Failed to load chart data from JSON file');
  }
};

export const useChartData = () => {
  const [data, setData] = useState([]);
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Load data from JSON file
      const result = await loadChartData();
      setData(result.data);
      setMetadata(result.metadata);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    metadata,
    loading,
    error,
    refetch
  };
}; 