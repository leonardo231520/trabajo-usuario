import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const PredictionChart = ({ data, labels }) => {
  // Calcular regresión lineal simple
  const n = data.length;
  const x = data.map((_, i) => i);
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = data.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((a, b, i) => a + b * data[i], 0);
  const sumXX = x.reduce((a, b) => a + b * b, 0);
  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // Generar predicciones para los próximos 5 puntos
  const predictionLength = 5;
  const extendedLabels = [...labels, ...Array(predictionLength).fill().map((_, i) => `Predicción ${i + 1}`)];
  const predictedValues = Array(n + predictionLength).fill().map((_, i) => slope * i + intercept);

  const chartData = {
    labels: extendedLabels,
    datasets: [
      {
        label: 'Datos Históricos',
        data: [...data, ...Array(predictionLength).fill(null)],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1,
      },
      {
        label: 'Predicción',
        data: predictedValues,
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderDash: [5, 5],
        tension: 0.1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Predicciones de Detecciones de Movimiento' },
    },
  };

  return (
    <div className="chart-container bg-white shadow-md rounded-lg mt-6">
      <Line data={chartData} options={options} />
    </div>
  );
};

export default PredictionChart;