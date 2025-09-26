"use client"

import {
  Chart as ChartJS,
  CategoryScale, // x軸 類別刻度 
  LinearScale,   // y軸 線性刻度 
  PointElement,  // 數據點
  LineElement,   // 線元素
  Title,         // 標題
  Tooltip,       // 提示框
  Legend,        // 圖例
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface PriceTrendData {
  category: string
  averagePrice: number
}

interface PriceTrendChartProps {
  data: PriceTrendData[]
}

export function PriceTrendChart({ data }: PriceTrendChartProps) {
  const chartData = {
    labels: data.map(item => item.category),
    datasets: [
      {
        label: '平均價格',
        data: data.map(item => item.averagePrice),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context: { parsed: { y: number } }) {
            return `平均價格: $${context.parsed.y.toFixed(2)}`
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: number | string) {
            return '$' + Number(value).toFixed(0)
          }
        }
      },
    },
  }

  return (
    <div className="h-64 w-full">
      <Line data={chartData} options={options} />
    </div>
  )
}
