import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { calculateMean, calculateMedian, calculateStdDev } from '../utils/stats';
import StatsCard from './StatsCard';
import PredictionChart from './PredictionChart';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Dashboard = ({ data }) => {
  const values = data.map(item => item.value);
  const labels = data.map(item => new Date(item.created_at).toLocaleTimeString());

  const mean = calculateMean(values);
  const median = calculateMedian(values);
  const stdDev = calculateStdDev(values, mean);

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: 'Detecciones de Movimiento',
        data: values,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Detecciones de Movimiento del Sensor PIR' },
    },
  };

  return (
    <div className="container mx-auto p-4">
      <div className="chart-container bg-white shadow-md rounded-lg">
        <Line data={chartData} options={options} />
      </div>
      <div className="stats-grid">
        <StatsCard title="Media" value={mean.toFixed(2)} />
        <StatsCard title="Mediana" value={median.toFixed(2)} />
        <StatsCard title="Desviación Estándar" value={stdDev.toFixed(2)} />
      </div>
      <PredictionChart data={values} labels={labels} />
    </div>
  );
};

export default Dashboard;