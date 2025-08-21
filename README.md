# Chart Widget - React Analytics Dashboard

A modern, responsive React chart widget component built with Vite, Tailwind CSS, and Recharts. This project demonstrates how to create a professional analytics dashboard with interactive charts and real-time data visualization.

## Features

- **Multiple Chart Types**: Line, Area, and Bar charts
- **Interactive Controls**: Time range selection, metric filtering, chart type switching
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Real-time Data**: Mock data generation with realistic trends
- **Professional UI**: Clean, modern design with smooth animations
- **Accessibility**: ARIA labels, keyboard navigation support
- **Performance**: Optimized rendering with React hooks and memoization

## Tech Stack

- **React 19.1.1** - Latest React with modern hooks
- **Vite 7.1.2** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Composable charting library for React
- **PostCSS** - CSS processing with autoprefixer

## Project Structure

```
src/
├── components/
│   └── ChartWidget/
│       ├── ChartWidget.jsx      # Main container component
│       ├── ChartControls.jsx    # Control panel for filters
│       ├── ChartDisplay.jsx     # Chart rendering component
│       ├── ChartLegend.jsx      # Metrics summary and legend
│       ├── hooks/
│       │   ├── useChartData.js  # Data fetching and state
│       │   └── useChartConfig.js # Chart configuration
│       └── index.js             # Component exports
├── App.jsx                      # Main application component
├── index.css                    # Global styles and Tailwind
└── main.jsx                     # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd chart-widget
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

The ChartWidget component is fully self-contained and can be easily integrated into any React application:

```jsx
import { ChartWidget } from './components/ChartWidget';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <ChartWidget />
    </div>
  );
}
```

## Customization

### Adding New Metrics

1. Update the `metricConfigs` object in `useChartConfig.js`
2. Add the metric to the `metricOptions` array in `ChartControls.jsx`
3. Update the mock data generator in `useChartData.js`

### Styling

The component uses Tailwind CSS classes and custom CSS components. You can customize:

- Colors: Update the `tailwind.config.js` color palette
- Components: Modify the CSS component classes in `index.css`
- Layout: Adjust the responsive grid and spacing classes

### Chart Configuration

Chart behavior can be customized through the `useChartConfig` hook:

- Chart types and their specific settings
- Animation configurations
- Responsive behavior
- Y-axis domains and formatting

## Data Integration

The component currently uses mock data generation. To integrate with real APIs:

1. Replace the mock data generator in `useChartData.js`
2. Update the data fetching logic to call your API endpoints
3. Ensure your data format matches the expected structure:

```javascript
const data = [
  {
    date: 'Jan 1',
    revenue: 50000,
    users: 1000,
    orders: 500,
    conversion: 2.5
  }
  // ... more data points
];
```

## Performance Considerations

- **Memoization**: Chart configuration is memoized to prevent unnecessary re-renders
- **Lazy Loading**: Large datasets can be loaded incrementally
- **Responsive Charts**: Charts automatically resize based on container dimensions
- **Efficient Updates**: Only necessary chart elements are updated when data changes

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [Recharts](https://recharts.org/) for the excellent charting library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Vite](https://vitejs.dev/) for the fast build tool
