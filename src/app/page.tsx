'use client'

import { useState, useRef, useCallback } from 'react'
import ImageUpload from '@/components/ImageUpload'
import ImagePreview from '@/components/ImagePreview'
import ProcessingIndicator from '@/components/ProcessingIndicator'
import Alert from '@/components/Alert'

interface ProcessedImage {
  original: string
  processed: string
}

export default function Home() {
  const [currentImage, setCurrentImage] = useState<string | null>(null)
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [alert, setAlert] = useState<{ type: 'success' | 'error' | 'warning', message: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = useCallback((imageData: string) => {
    setCurrentImage(imageData)
    setProcessedImage(null)
    setAlert({ type: 'success', message: '图片上传成功！点击"处理图片"开始处理' })
  }, [])

  const handleImageProcess = useCallback(async () => {
    if (!currentImage) {
      setAlert({ type: 'warning', message: '请先上传图片' })
      return
    }

    setIsProcessing(true)
    setAlert(null)

    try {
      // 模拟进度更新
      await simulateProgress()

      const response = await fetch('/api/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: currentImage,
        }),
      })

      if (!response.ok) {
        throw new Error('处理失败，请重试')
      }

      const blob = await response.blob()
      const imageUrl = URL.createObjectURL(blob)

      setProcessedImage({
        original: currentImage,
        processed: imageUrl,
      })

      setAlert({ type: 'success', message: '图片处理成功！' })

    } catch (error) {
      console.error('处理错误:', error)
      setAlert({ 
        type: 'error', 
        message: '处理失败: ' + (error instanceof Error ? error.message : '未知错误') 
      })
    } finally {
      setIsProcessing(false)
    }
  }, [currentImage])

  const simulateProgress = async () => {
    // 模拟进度更新，实际应用中可以移除
    return new Promise(resolve => setTimeout(resolve, 2000))
  }

  const handleDownload = useCallback(() => {
    if (!processedImage) return

    const link = document.createElement('a')
    link.download = 'removed-bg.png'
    link.href = processedImage.processed
    link.click()

    setAlert({ type: 'success', message: '图片下载成功！' })
  }, [processedImage])

  const handleReset = useCallback(() => {
    setCurrentImage(null)
    setProcessedImage(null)
    setAlert(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }, [])

  return (
    <main className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            <span className="inline-block mr-2">✨</span>
            图片背景移除工具
          </h1>
          <p className="text-white/80 text-lg">简单快速，一键去除图片背景</p>
        </div>

        {/* Alert */}
        {alert && (
          <div className="mb-6">
            <Alert 
              type={alert.type} 
              message={alert.message}
              onClose={() => setAlert(null)}
            />
          </div>
        )}

        {/* Upload Area */}
        {!currentImage && (
          <ImageUpload onImageUpload={handleImageUpload} />
        )}

        {/* Processing Indicator */}
        {isProcessing && (
          <ProcessingIndicator />
        )}

        {/* Preview Area */}
        {currentImage && !isProcessing && (
          <ImagePreview
            originalImage={currentImage}
            processedImage={processedImage?.processed}
            onProcess={handleImageProcess}
            onDownload={handleDownload}
            onReset={handleReset}
          />
        )}
      </div>
    </main>
  )
}