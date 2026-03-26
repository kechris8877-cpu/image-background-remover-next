'use client'

import { useCallback } from 'react'

interface ImagePreviewProps {
  originalImage: string
  processedImage: string | null
  onProcess: () => void
  onDownload: () => void
  onReset: () => void
}

export default function ImagePreview({
  originalImage,
  processedImage,
  onProcess,
  onDownload,
  onReset,
}: ImagePreviewProps) {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Preview Container */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Original Image */}
        <div className="preview-box">
          <div className="flex items-center mb-4">
            <span className="mr-2">📷</span>
            <h3 className="text-lg font-semibold text-white">原始图片</h3>
          </div>
          <div className="bg-white rounded-lg overflow-hidden shadow-lg">
            <img 
              src={originalImage} 
              alt="原始图片"
              className="w-full h-auto max-h-96 object-contain"
            />
          </div>
        </div>

        {/* Processed Image */}
        <div className="preview-box">
          <div className="flex items-center mb-4">
            <span className="mr-2">✂️</span>
            <h3 className="text-lg font-semibold text-white">处理后图片</h3>
          </div>
          <div className="bg-white rounded-lg overflow-hidden shadow-lg min-h-96 flex items-center justify-center">
            {processedImage ? (
              <img 
                src={processedImage} 
                alt="处理后图片"
                className="w-full h-auto max-h-96 object-contain"
              />
            ) : (
              <div className="text-gray-400 text-center">
                <div className="text-4xl mb-2">✂️</div>
                <p>等待处理...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={onProcess}
          disabled={!originalImage}
          className="btn-primary flex items-center"
        >
          <span className="mr-2">✨</span>
          处理图片
        </button>

        <button
          onClick={onDownload}
          disabled={!processedImage}
          className="btn-success flex items-center"
        >
          <span className="mr-2">⬇️</span>
          下载结果
        </button>

        <button
          onClick={onReset}
          className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg flex items-center"
        >
          <span className="mr-2">🔄</span>
          重新上传
        </button>
      </div>
    </div>
  )
}