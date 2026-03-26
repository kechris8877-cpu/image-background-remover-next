'use client'

import { useState, useRef, useCallback } from 'react'

interface AlertProps {
  type: 'success' | 'error' | 'warning'
  message: string
  onClose: () => void
}

export default function Alert({ type, message, onClose }: AlertProps) {
  const getStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800'
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800'
    }
  }

  return (
    <div className={`border rounded-lg p-4 flex items-center justify-between ${getStyles()}`}>
      <div className="flex items-center">
        <span className="mr-2">
          {type === 'success' && '✅'}
          {type === 'error' && '❌'}
          {type === 'warning' && '⚠️'}
        </span>
        <span className="font-medium">{message}</span>
      </div>
      <button
        onClick={onClose}
        className="ml-4 text-current hover:opacity-70"
      >
        ✕
      </button>
    </div>
  )
}