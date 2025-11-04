'use client';

import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler);

export default function TotalMeetings() {
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = [10, 11, 12, 13, 14, 15];
  const values = [3200, 3300, 3600, 3000, 4500, 3100];
  const highlightIndex = 4;

  const data = {
    labels,
    datasets: [
      {
        data: values,
        fill: true,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(124, 58, 237, 0.3)');
          gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');
          return gradient;
        },
        borderColor: '#7C3AED',
        pointBackgroundColor: (ctx) =>
          ctx.dataIndex === highlightIndex ? '#7C3AED' : 'transparent',
        pointRadius: (ctx) => (ctx.dataIndex === highlightIndex ? 5 : 0),
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        display: false,
        grid: {
          drawOnChartArea: true,
          drawTicks: false,
          drawBorder: false,
          color: (ctx) => (ctx.index === highlightIndex ? '#5A32EA' : '#e5e7eb'),
        },
      },
      y: {
        display: false,
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: (context) => `${context.raw}: Meetings`,
        },
        backgroundColor: '#fff',
        titleColor: '#7C3AED',
        bodyColor: '#7C3AED',
        borderColor: '#7C3AED',
        borderWidth: 1,
        titleFont: { weight: 'bold' },
      },
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="w-full h-full rounded-xl bg-white shadow-md px-4 py-2">
      <h2 className="text-[16px] text-[#000000A1] font-semibold mb-4">Total Meetings</h2>

      {/* Day and date row ABOVE the chart */}
      <div className="flex justify-between px-1 mb-2 text-xs">
        {labels.map((day, idx) => (
          <div key={idx} className="flex flex-col items-center text-xs font-medium text-gray-500">
            <span>{day}</span>
            <span>{dates[idx]}</span>
          </div>
        ))}
      </div>

      {/* Chart below day/date labels */}
      <div className="">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
