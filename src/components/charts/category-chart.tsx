"use client"

import { Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS, 
  ArcElement, // 弧形元素
  Tooltip,    // 提示框
  Legend,     // 圖例
  Title
} from 'chart.js'

// chartjs 需先註冊圖表
ChartJS.register(ArcElement, Tooltip, Legend, Title)

interface CategoryChartProps {
  data: Record<string, number>
  title?: string
}

export function CategoryChart({ data, title = "產品分類分佈" }: CategoryChartProps) {
  const chartData = {
    labels: Object.keys(data),
    datasets: [
      {
        data: Object.values(data),
        backgroundColor: [
          '#FF6384',
          '#36A2EB', 
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40',
          '#FF6384',
          '#C9CBCF'
        ],
        borderWidth: 6,
        hoverOffset: 15,
        borderColor: '#fff'
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      // 底部各式圖例
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          // font: { size: 12, weight: 'bold' as const },
        }
      },
      // 標題
      title: {
        display: true,
        text: title,
        font: {
          size: 16,
          weight: 'bold' as const
        }
      },
      // 提示框
      tooltip: {
        callbacks: {
          label: function(context: {label: string, parsed: number, dataset: {data: number[]}}) {
            const label = context.label || ''
            const value = context.parsed
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0)
            const percentage = ((value / total) * 100).toFixed(1)
            return `${label}: ${value} (${percentage}%)`
          }
        }
      }
    }
  }

  return (
    <div className="h-80 w-full">
      <Pie data={chartData} options={options} />
    </div>
  )
}
