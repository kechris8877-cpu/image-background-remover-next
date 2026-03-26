'use client'

import { useCallback } from 'react'

interface ImageUploadProps {
  onImageUpload: (imageData: string) => void
}

export default function ImageUpload({ onImageUpload }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const uploadAreaRef = useRef<HTMLDivElement>(null)

  const handleFileSelect = useCallback((file: File) => {
    if (!file) return

    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      alert('请选择有效的图片文件')
      return
    }

    // 验证文件大小 (10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('文件大小不能超过 10MB')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const imageData = e.target?.result as string
      if (imageData) {
        onImageUpload(imageData)
      }
    }
    reader.readAsDataURL(file)
  }, [onImageUpload])

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }, [handleFileSelect])

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (uploadAreaRef.current) {
      uploadAreaRef.current.classList.add('dragover')
    }
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (uploadAreaRef.current) {
      uploadAreaRef.current.classList.remove('dragover')
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (uploadAreaRef.current) {
      uploadAreaRef.current.classList.remove('dragover')
    }

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }, [handleFileSelect])

  const handleClick = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  return (
    <div className="max-w-2xl mx-auto">
      <div 
        ref={uploadAreaRef}
        className="upload-area"
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInputChange}
          className="hidden"
        />
        
        <div className="text-center">
          <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
            📁
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            拖拽图片到这里
          </h3>
          <p className="text-gray-600 mb-3">
            或者点击选择文件
          </p>
          <p className="text-sm text-gray-500">
            支持 JPG、PNG、WebP 格式，最大 10MB
          </p>
        </div>
      </div>
    </div>
  )
}