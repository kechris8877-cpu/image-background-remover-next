'use client'

import { useEffect, useState } from 'react'

interface ProcessingIndicatorProps {
  message?: string
}

export default function ProcessingIndicator({ message = '正在处理图片，请稍候...' }: ProcessingIndicatorProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval)
          return 90
        }
        return prev + Math.random() * 15
      })
    }, 200)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
        <p className="text-white mb-4">{message}</p>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <p className="text-sm text-white/70">{Math.round(progress)}%</p>
      </div>
    </div>
  )
}