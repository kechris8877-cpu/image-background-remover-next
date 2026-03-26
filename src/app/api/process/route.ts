import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { image } = await request.json()

    if (!image) {
      return NextResponse.json(
        { error: '缺少图片数据' },
        { status: 400 }
      )
    }

    // 从 base64 数据中提取图片内容
    const base64Data = image.replace(/^data:image\/[a-z]+;base64,/, '')
    const imageBuffer = Buffer.from(base64Data, 'base64')

    // 创建 FormData 用于 Remove.bg API
    const formData = new FormData()
    const blob = new Blob([imageBuffer], { type: 'image/png' })
    formData.append('image_file', blob, 'image.png')
    formData.append('size', 'auto')

    // 调用 Remove.bg API
    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-Api-Key': process.env.REMOVE_BG_API_KEY || 'YOUR_REMOVE_BG_API_KEY'
      },
      body: formData
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Remove.bg API 错误:', errorText)
      return NextResponse.json(
        { error: '处理失败: ' + errorText },
        { status: response.status }
      )
    }

    const resultImage = await response.arrayBuffer()

    // 返回处理后的图片
    return new NextResponse(resultImage, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': 'attachment; filename="removed-bg.png"',
      }
    })

  } catch (error) {
    console.error('处理错误:', error)
    return NextResponse.json(
      { error: '处理失败: ' + (error instanceof Error ? error.message : '未知错误') },
      { status: 500 }
    )
  }
}