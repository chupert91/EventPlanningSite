// src/app/(onboarding)/onboarding/page.tsx
'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Building2, Users, MapPin, Globe, Loader2, ChevronRight, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'
import axios from 'axios'

const onboardingSchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  contractorType: z.enum(['hvac', 'electrical', 'plumbing', 'mep', 'general']),
  companySize: z.enum(['1-10', '11-50', '51-200', '200+']),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  website: z.string().url('Invalid URL').optional().or(z.literal('')),
})

type OnboardingData = z.infer<typeof onboardingSchema>

const CONTRACTOR_TYPES = [
  { value: 'hvac', label: 'HVAC Contractor', icon: '🔧' },
  { value: 'electrical', label: 'Electrical Contractor', icon: '⚡' },
  { value: 'plumbing', label: 'Plumbing Contractor', icon: '🔧' },
  { value: 'mep', label: 'MEP Contractor', icon: '🏗️' },
  { value: 'general', label: 'General Contractor', icon: '🏢' },
]

const COMPANY_SIZES = [
  { value: '1-10', label: '1-10 employees', description: 'Small team' },
  { value: '11-50', label: '11-50 employees', description: 'Growing company' },
  { value: '51-200', label: '51-200 employees', description: 'Medium enterprise' },
  { value: '200+', label: '200+ employees', description: 'Large enterprise' },
]

export default function OnboardingPage() {
  const { data: session, update } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState(1)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<OnboardingData>({
    resolver: zodResolver(onboardingSchema),
  })

  const selectedContractorType = watch('contractorType')
  const selectedCompanySize = watch('companySize')

  const onSubmit = async (data: OnboardingData) => {
    try {
      setIsLoading(true)

      const response = await axios.post('/api/company/create', {
        ...data,
        website: data.website || null,
      })

      if (response.data.success) {
        // Update the session to reflect company creation
        await update()

        toast.success('Company profile created successfully!')
        router.push('/dashboard')
        router.refresh()
      }
    } catch (error: any) {
      console.error('Onboarding error:', error)
      toast.error(error.response?.data?.error || 'Failed to create company profile')
    } finally {
      setIsLoading(false)
    }
  }

  if (!session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    )
  }

  // If user already has a company, redirect to dashboard
  if (session.user.hasCompany) {
    router.push('/dashboard')
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome to HVAC Takeoff Pro, {session.user.name}!
          </h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            Let's set up your company profile to get started
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            <Step number={1} label="Company Info" active={step === 1} completed={step > 1} />
            <Connector active={step > 1} />
            <Step number={2} label="Location" active={step === 2} completed={step > 2} />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-lg p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {step === 1 && (
              <>
                {/* Company Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Company Name
                  </label>
                  <div className="relative">
                    <input
                      {...register('companyName')}
                      type="text"
                      className={`appearance-none block w-full px-3 py-2 pl-10 border ${
                        errors.companyName
                          ? 'border-red-300 dark:border-red-600'
                          : 'border-gray-300 dark:border-gray-600'
                      } rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                      dark:bg-gray-700 dark:text-white`}
                      placeholder="ACME Contractors Inc."
                      disabled={isLoading}
                    />
                    <Building2 className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  </div>
                  {errors.companyName && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.companyName.message}
                    </p>
                  )}
                </div>

                {/* Contractor Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    What type of contractor are you?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CONTRACTOR_TYPES.map((type) => (
                      <label
                        key={type.value}
                        className={`relative flex items-center px-4 py-3 border rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                          selectedContractorType === type.value
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-300 dark:border-gray-600'
                        }`}
                      >
                        <input
                          {...register('contractorType')}
                          type="radio"
                          value={type.value}
                          className="sr-only"
                        />
                        <span className="text-2xl mr-3">{type.icon}</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {type.label}
                        </span>
                        {selectedContractorType === type.value && (
                          <CheckCircle className="absolute right-3 h-5 w-5 text-blue-500" />
                        )}
                      </label>
                    ))}
                  </div>
                  {errors.contractorType && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      Please select your contractor type
                    </p>
                  )}
                </div>

                {/* Company Size */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Company Size
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {COMPANY_SIZES.map((size) => (
                      <label
                        key={size.value}
                        className={`relative flex flex-col px-4 py-3 border rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                          selectedCompanySize === size.value
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-300 dark:border-gray-600'
                        }`}
                      >
                        <input
                          {...register('companySize')}
                          type="radio"
                          value={size.value}
                          className="sr-only"
                        />
                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {size.label}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {size.description}
                        </span>
                        {selectedCompanySize === size.value && (
                          <CheckCircle className="absolute right-3 top-3 h-5 w-5 text-blue-500" />
                        )}
                      </label>
                    ))}
                  </div>
                  {errors.companySize && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      Please select your company size
                    </p>
                  )}
                </div>

                {/* Next Button */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!selectedContractorType || !selectedCompanySize}
                    className="inline-flex items-center px-6 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Continue
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                {/* Location Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      City
                    </label>
                    <div className="relative">
                      <input
                        {...register('city')}
                        type="text"
                        className={`appearance-none block w-full px-3 py-2 pl-10 border ${
                          errors.city
                            ? 'border-red-300 dark:border-red-600'
                            : 'border-gray-300 dark:border-gray-600'
                        } rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500
                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                        dark:bg-gray-700 dark:text-white`}
                        placeholder="New York"
                        disabled={isLoading}
                      />
                      <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    </div>
                    {errors.city && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.city.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      State
                    </label>
                    <input
                      {...register('state')}
                      type="text"
                      className={`appearance-none block w-full px-3 py-2 border ${
                        errors.state
                          ? 'border-red-300 dark:border-red-600'
                          : 'border-gray-300 dark:border-gray-600'
                      } rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                      dark:bg-gray-700 dark:text-white`}
                      placeholder="NY"
                      disabled={isLoading}
                    />
                    {errors.state && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.state.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Website (Optional) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Company Website (Optional)
                  </label>
                  <div className="relative">
                    <input
                      {...register('website')}
                      type="url"
                      className="appearance-none block w-full px-3 py-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="https://www.example.com"
                      disabled={isLoading}
                    />
                    <Globe className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  </div>
                  {errors.website && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.website.message}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    disabled={isLoading}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Back
                  </button>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center px-6 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                        Creating Profile...
                      </>
                    ) : (
                      'Complete Setup'
                    )}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>

        {/* Skip Option */}
        {step === 1 && (
          <div className="text-center mt-6">
            <button
              onClick={() => router.push('/dashboard')}
              className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              Skip for now →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// Helper Components
function Step({ number, label, active, completed }: any) {
  return (
    <div className="flex items-center">
      <div
        className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold ${
          completed
            ? 'bg-green-500 text-white'
            : active
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
        }`}
      >
        {completed ? <CheckCircle className="h-6 w-6" /> : number}
      </div>
      <span className={`ml-2 text-sm ${active ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-500'}`}>
        {label}
      </span>
    </div>
  )
}

function Connector({ active }: any) {
  return (
    <div className={`h-0.5 w-12 ${active ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`} />
  )
}