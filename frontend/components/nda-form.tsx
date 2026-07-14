'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ndaFormSchema, type NdaFormData } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { generateNdaPdf } from '@/lib/pdf-generator'
import { useEffect } from 'react'

interface NdaFormProps {
  onFormChange: (data: NdaFormData | null) => void
}

export function NdaForm({ onFormChange }: NdaFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid }
  } = useForm<NdaFormData>({
    resolver: zodResolver(ndaFormSchema),
    mode: 'onChange',
    defaultValues: {
      effectiveDate: new Date().toISOString().split('T')[0],
      mndaTerm: '1 year',
      confidentialityTerm: '3 years',
      governingLaw: 'Delaware',
      jurisdiction: 'courts located in New Castle County, Delaware',
    }
  })

  // Watch for changes and notify parent
  const formData = watch()
  useEffect(() => {
    if (isValid) {
      onFormChange(formData as NdaFormData)
    } else {
      onFormChange(null)
    }
  }, [formData, isValid, onFormChange])

  const onSubmit = async (data: NdaFormData) => {
    try {
      generateNdaPdf(data)
    } catch (error) {
      console.error('Failed to generate PDF:', error)
      alert('Failed to generate PDF. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Party 1 Section */}
      <Card>
        <CardHeader>
          <CardTitle>Party 1 Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="party1.name">Name *</Label>
            <Input
              id="party1.name"
              {...register('party1.name')}
              placeholder="John Doe"
            />
            {errors.party1?.name && (
              <p className="text-sm text-red-500 mt-1">{errors.party1.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="party1.title">Title *</Label>
            <Input
              id="party1.title"
              {...register('party1.title')}
              placeholder="CEO"
            />
            {errors.party1?.title && (
              <p className="text-sm text-red-500 mt-1">{errors.party1.title.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="party1.company">Company *</Label>
            <Input
              id="party1.company"
              {...register('party1.company')}
              placeholder="Acme Corporation"
            />
            {errors.party1?.company && (
              <p className="text-sm text-red-500 mt-1">{errors.party1.company.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="party1.email">Email *</Label>
            <Input
              id="party1.email"
              type="email"
              {...register('party1.email')}
              placeholder="john@acme.com"
            />
            {errors.party1?.email && (
              <p className="text-sm text-red-500 mt-1">{errors.party1.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="party1.address">Address *</Label>
            <Textarea
              id="party1.address"
              {...register('party1.address')}
              placeholder="123 Business St, Suite 100, San Francisco, CA 94105"
              rows={2}
            />
            {errors.party1?.address && (
              <p className="text-sm text-red-500 mt-1">{errors.party1.address.message}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Party 2 Section */}
      <Card>
        <CardHeader>
          <CardTitle>Party 2 Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="party2.name">Name *</Label>
            <Input
              id="party2.name"
              {...register('party2.name')}
              placeholder="Jane Smith"
            />
            {errors.party2?.name && (
              <p className="text-sm text-red-500 mt-1">{errors.party2.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="party2.title">Title *</Label>
            <Input
              id="party2.title"
              {...register('party2.title')}
              placeholder="CTO"
            />
            {errors.party2?.title && (
              <p className="text-sm text-red-500 mt-1">{errors.party2.title.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="party2.company">Company *</Label>
            <Input
              id="party2.company"
              {...register('party2.company')}
              placeholder="Tech Solutions Inc"
            />
            {errors.party2?.company && (
              <p className="text-sm text-red-500 mt-1">{errors.party2.company.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="party2.email">Email *</Label>
            <Input
              id="party2.email"
              type="email"
              {...register('party2.email')}
              placeholder="jane@techsolutions.com"
            />
            {errors.party2?.email && (
              <p className="text-sm text-red-500 mt-1">{errors.party2.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="party2.address">Address *</Label>
            <Textarea
              id="party2.address"
              {...register('party2.address')}
              placeholder="456 Tech Park, Building 2, Austin, TX 78701"
              rows={2}
            />
            {errors.party2?.address && (
              <p className="text-sm text-red-500 mt-1">{errors.party2.address.message}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Agreement Details Section */}
      <Card>
        <CardHeader>
          <CardTitle>Agreement Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="purpose">Purpose *</Label>
            <Textarea
              id="purpose"
              {...register('purpose')}
              placeholder="Discussing potential business partnership and sharing technical specifications..."
              rows={3}
            />
            {errors.purpose && (
              <p className="text-sm text-red-500 mt-1">{errors.purpose.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="effectiveDate">Effective Date *</Label>
            <Input
              id="effectiveDate"
              type="date"
              {...register('effectiveDate')}
            />
            {errors.effectiveDate && (
              <p className="text-sm text-red-500 mt-1">{errors.effectiveDate.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="mndaTerm">MNDA Term *</Label>
            <Select
              defaultValue="1 year"
              onValueChange={(value) => setValue('mndaTerm', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select term" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1 year">1 year</SelectItem>
                <SelectItem value="2 years">2 years</SelectItem>
                <SelectItem value="3 years">3 years</SelectItem>
                <SelectItem value="5 years">5 years</SelectItem>
                <SelectItem value="Continuous">Continuous (until terminated)</SelectItem>
              </SelectContent>
            </Select>
            {errors.mndaTerm && (
              <p className="text-sm text-red-500 mt-1">{errors.mndaTerm.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="confidentialityTerm">Term of Confidentiality *</Label>
            <Select
              defaultValue="3 years"
              onValueChange={(value) => setValue('confidentialityTerm', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select term" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1 year">1 year</SelectItem>
                <SelectItem value="2 years">2 years</SelectItem>
                <SelectItem value="3 years">3 years</SelectItem>
                <SelectItem value="5 years">5 years</SelectItem>
                <SelectItem value="Perpetual">Perpetual</SelectItem>
              </SelectContent>
            </Select>
            {errors.confidentialityTerm && (
              <p className="text-sm text-red-500 mt-1">{errors.confidentialityTerm.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="governingLaw">Governing Law (State) *</Label>
            <Input
              id="governingLaw"
              {...register('governingLaw')}
              placeholder="Delaware"
            />
            {errors.governingLaw && (
              <p className="text-sm text-red-500 mt-1">{errors.governingLaw.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="jurisdiction">Jurisdiction *</Label>
            <Input
              id="jurisdiction"
              {...register('jurisdiction')}
              placeholder="courts located in New Castle County, Delaware"
            />
            {errors.jurisdiction && (
              <p className="text-sm text-red-500 mt-1">{errors.jurisdiction.message}</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={!isValid}
      >
        Download PDF
      </Button>
    </form>
  )
}
