import { z } from 'zod'

const partyDetailsSchema = z.object({
  name: z.string().min(1, "Name is required"),
  title: z.string().min(1, "Title is required"),
  company: z.string().min(1, "Company is required"),
  email: z.string().email("Invalid email address"),
  address: z.string().min(1, "Address is required"),
})

export const ndaFormSchema = z.object({
  party1: partyDetailsSchema,
  party2: partyDetailsSchema,
  purpose: z.string().min(10, "Purpose must be at least 10 characters"),
  effectiveDate: z.string().refine((date) => !isNaN(new Date(date).getTime()), {
    message: "Invalid date format"
  }),
  mndaTerm: z.string().min(1, "MNDA term is required"),
  confidentialityTerm: z.string().min(1, "Confidentiality term is required"),
  governingLaw: z.string().min(1, "Governing law is required"),
  jurisdiction: z.string().min(1, "Jurisdiction is required"),
})

export type NdaFormData = z.infer<typeof ndaFormSchema>
