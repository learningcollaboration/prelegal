'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { type NdaFormData } from '@/lib/validation'
import { fillNdaTemplate } from '@/lib/nda-template'
import { useMemo } from 'react'

interface NdaPreviewProps {
  data: NdaFormData | null
}

export function NdaPreview({ data }: NdaPreviewProps) {
  const previewContent = useMemo(() => {
    if (!data) return null
    return fillNdaTemplate(data)
  }, [data])

  if (!data) {
    return (
      <Card className="lg:sticky lg:top-4">
        <CardHeader>
          <CardTitle>Document Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-12">
            <p>Fill out the form to see a preview of your NDA</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="lg:sticky lg:top-4 max-h-[calc(100vh-2rem)] overflow-auto">
      <CardHeader>
        <CardTitle>Document Preview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm max-w-none">
          <div className="whitespace-pre-wrap font-serif text-sm leading-relaxed">
            {previewContent?.split('\n').map((line, index) => {
              // Handle markdown-style headers
              if (line.startsWith('# ')) {
                return (
                  <h1 key={index} className="text-2xl font-bold mt-6 mb-4">
                    {line.replace('# ', '')}
                  </h1>
                )
              }
              if (line.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-xl font-bold mt-4 mb-3">
                    {line.replace('## ', '')}
                  </h2>
                )
              }
              if (line.startsWith('**') && line.endsWith('**')) {
                return (
                  <p key={index} className="font-bold mt-2">
                    {line.replace(/\*\*/g, '')}
                  </p>
                )
              }
              if (line.startsWith('---')) {
                return <hr key={index} className="my-4" />
              }
              if (line.trim() === '') {
                return <br key={index} />
              }
              // Regular text
              return (
                <p key={index} className="mb-2">
                  {line}
                </p>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
