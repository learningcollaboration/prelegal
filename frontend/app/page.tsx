'use client'

import { useState } from 'react'
import { NdaForm } from '@/components/nda-form'
import { NdaPreview } from '@/components/nda-preview'
import { type NdaFormData } from '@/lib/validation'

export default function Home() {
  const [formData, setFormData] = useState<NdaFormData | null>(null)

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Mutual NDA Generator
          </h1>
          <p className="text-gray-600">
            Create a professional Mutual Non-Disclosure Agreement in minutes
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <NdaForm onFormChange={setFormData} />
          </div>
          <div>
            <NdaPreview data={formData} />
          </div>
        </div>

        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>
            Template from{' '}
            <a
              href="https://commonpaper.com/standards/mutual-nda/1.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-700"
            >
              Common Paper
            </a>
            {' '}• Free to use under{' '}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-700"
            >
              CC BY 4.0
            </a>
          </p>
        </footer>
      </div>
    </main>
  )
}
