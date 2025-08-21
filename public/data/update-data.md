# Chart Data Management

This directory contains the JSON data files used by the chart widget.

## Files

- `chart-data.json` - Main chart data file

## Data Structure

The `chart-data.json` file should follow this structure:

```json
{
  "data": [
    {
      "month": "Oct",
      "China": 950.45,
      "UE": 620.30,
      "USA": 780.15,
      "Canada": 412.80,
      "Other": 224.50
    }
  ],
  "metadata": {
    "currency": "USD",
    "lastUpdated": "2025-08-20T12:00:00Z",
    "regions": ["China", "UE", "USA", "Canada", "Other"]
  }
}
```

## Updating Data

To update the chart data:

1. Edit the `chart-data.json` file directly
2. Refresh the browser or click the "Refresh Data" button in the chart widget
3. The chart will automatically load the new data

## Data Fields

- **month**: Display name for the time period
- **China**: Numeric value for China region
- **UE**: Numeric value for UE region  
- **USA**: Numeric value for USA region
- **Canada**: Numeric value for Canada region
- **Other**: Numeric value for Other region

All numeric values should be positive numbers (can include decimals).