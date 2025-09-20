'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { 
  Building2, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  ArrowRight,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import toast from 'react-hot-toast'

// Romanian business validation schema
const registrationSchema = z.object({
  // Personal Information
  firstName: z.string().min(2, 'Prenumele trebuie să aibă cel puțin 2 caractere'),
  lastName: z.string().min(2, 'Numele trebuie să aibă cel puțin 2 caractere'),
  email: z.string().email('Adresa de email nu este validă'),
  phone: z.string().min(10, 'Numărul de telefon trebuie să aibă cel puțin 10 cifre'),
  
  // Business Information
  businessName: z.string().min(3, 'Numele companiei trebuie să aibă cel puțin 3 caractere'),
  cui: z.string()
    .min(2, 'CUI-ul trebuie să aibă cel puțin 2 cifre')
    .max(10, 'CUI-ul nu poate avea mai mult de 10 cifre')
    .regex(/^[0-9]+$/, 'CUI-ul poate conține doar cifre'),
  vatNumber: z.string().optional(),
  
  // Address Information
  address: z.string().min(5, 'Adresa trebuie să aibă cel puțin 5 caractere'),
  city: z.string().min(2, 'Orașul trebuie să aibă cel puțin 2 caractere'),
  county: z.string().min(2, 'Județul trebuie să aibă cel puțin 2 caractere'),
  postalCode: z.string()
    .length(6, 'Codul poștal trebuie să aibă exact 6 cifre')
    .regex(/^[0-9]{6}$/, 'Codul poștal poate conține doar cifre'),
  
  // Additional Information
  website: z.string().url('Website-ul nu este valid').optional().or(z.literal('')),
  description: z.string().max(500, 'Descrierea nu poate avea mai mult de 500 caractere').optional(),
  
  // Terms and Conditions
  acceptTerms: z.boolean().refine(val => val === true, 'Trebuie să accepți termenii și condițiile'),
  acceptPrivacy: z.boolean().refine(val => val === true, 'Trebuie să accepți politica de confidențialitate'),
})

type RegistrationFormData = z.infer<typeof registrationSchema>

// Romanian counties
const ROMANIAN_COUNTIES = [
  'Alba', 'Arad', 'Argeș', 'Bacău', 'Bihor', 'Bistrița-Năsăud', 'Botoșani',
  'Brăila', 'Brașov', 'București', 'Buzău', 'Călărași', 'Caraș-Severin',
  'Cluj', 'Constanța', 'Covasna', 'Dâmbovița', 'Dolj', 'Galați', 'Giurgiu',
  'Gorj', 'Harghita', 'Hunedoara', 'Ialomița', 'Iași', 'Ilfov', 'Maramureș',
  'Mehedinți', 'Mureș', 'Neamț', 'Olt', 'Prahova', 'Sălaj', 'Satu Mare',
  'Sibiu', 'Suceava', 'Teleorman', 'Timiș', 'Tulcea', 'Vâlcea', 'Vaslui', 'Vrancea'
]

export default function MerchantRegistrationPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      acceptTerms: false,
      acceptPrivacy: false,
    }
  })

  const onSubmit = async (data: RegistrationFormData) => {
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/merchants/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (result.success) {
        toast.success('Înregistrarea a fost trimisă cu succes!')
        router.push('/merchant/onboarding')
      } else {
        toast.error(result.message || 'A apărut o eroare la înregistrare')
      }
    } catch (error) {
      console.error('Registration error:', error)
      toast.error('A apărut o eroare la înregistrare')
    } finally {
      setIsLoading(false)
    }
  }

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Building2 className="h-12 w-12 text-primary-600 mr-4" />
            <h1 className="text-4xl font-bold text-gray-900">Deschide magazinul tău</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Alătură-te primului mall digital din România și începe să vinzi online
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  currentStep >= step 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                <div className="ml-3 text-sm">
                  <div className={`font-medium ${
                    currentStep >= step ? 'text-primary-600' : 'text-gray-500'
                  }`}>
                    {step === 1 && 'Informații personale'}
                    {step === 2 && 'Informații companie'}
                    {step === 3 && 'Confirmare'}
                  </div>
                </div>
                {step < 3 && (
                  <div className={`w-16 h-0.5 ml-4 ${
                    currentStep > step ? 'bg-primary-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="flex items-center mb-6">
                  <User className="h-6 w-6 text-primary-600 mr-3" />
                  <h2 className="text-2xl font-semibold text-gray-900">Informații personale</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prenume *
                    </label>
                    <input
                      {...register('firstName')}
                      type="text"
                      className="input"
                      placeholder="Introdu prenumele tău"
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nume *
                    </label>
                    <input
                      {...register('lastName')}
                      type="text"
                      className="input"
                      placeholder="Introdu numele tău"
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="h-4 w-4 inline mr-2" />
                    Adresa de email *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="input"
                    placeholder="nume@exemplu.ro"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="h-4 w-4 inline mr-2" />
                    Numărul de telefon *
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className="input"
                    placeholder="+40 721 123 456"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Business Information */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="flex items-center mb-6">
                  <Building2 className="h-6 w-6 text-primary-600 mr-3" />
                  <h2 className="text-2xl font-semibold text-gray-900">Informații companie</h2>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Numele companiei *
                  </label>
                  <input
                    {...register('businessName')}
                    type="text"
                    className="input"
                    placeholder="Ex: Fashion Store SRL"
                  />
                  {errors.businessName && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.businessName.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CUI (Cod Unic de Identificare) *
                    </label>
                    <input
                      {...register('cui')}
                      type="text"
                      className="input"
                      placeholder="12345678"
                    />
                    {errors.cui && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.cui.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CIF (Cod de Identificare Fiscală)
                    </label>
                    <input
                      {...register('vatNumber')}
                      type="text"
                      className="input"
                      placeholder="RO12345678"
                    />
                    {errors.vatNumber && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.vatNumber.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="h-4 w-4 inline mr-2" />
                    Adresa companiei *
                  </label>
                  <input
                    {...register('address')}
                    type="text"
                    className="input"
                    placeholder="Strada Exemplu 123"
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Orașul *
                    </label>
                    <input
                      {...register('city')}
                      type="text"
                      className="input"
                      placeholder="București"
                    />
                    {errors.city && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.city.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Județul *
                    </label>
                    <select
                      {...register('county')}
                      className="input"
                    >
                      <option value="">Selectează județul</option>
                      {ROMANIAN_COUNTIES.map((county) => (
                        <option key={county} value={county}>
                          {county}
                        </option>
                      ))}
                    </select>
                    {errors.county && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.county.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Codul poștal *
                    </label>
                    <input
                      {...register('postalCode')}
                      type="text"
                      className="input"
                      placeholder="010061"
                      maxLength={6}
                    />
                    {errors.postalCode && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.postalCode.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website (opțional)
                  </label>
                  <input
                    {...register('website')}
                    type="url"
                    className="input"
                    placeholder="https://www.exemplu.ro"
                  />
                  {errors.website && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.website.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descrierea companiei (opțional)
                  </label>
                  <textarea
                    {...register('description')}
                    rows={4}
                    className="input"
                    placeholder="Descrie activitatea companiei tale..."
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.description.message}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="flex items-center mb-6">
                  <CheckCircle className="h-6 w-6 text-primary-600 mr-3" />
                  <h2 className="text-2xl font-semibold text-gray-900">Confirmare și termeni</h2>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Rezumat înregistrare</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Nume complet:</span>
                      <p className="text-gray-600">{watch('firstName')} {watch('lastName')}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Email:</span>
                      <p className="text-gray-600">{watch('email')}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Companie:</span>
                      <p className="text-gray-600">{watch('businessName')}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">CUI:</span>
                      <p className="text-gray-600">{watch('cui')}</p>
                    </div>
                    <div className="md:col-span-2">
                      <span className="font-medium text-gray-700">Adresă:</span>
                      <p className="text-gray-600">
                        {watch('address')}, {watch('city')}, {watch('county')} {watch('postalCode')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <input
                      {...register('acceptTerms')}
                      type="checkbox"
                      className="mt-1 h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <label className="ml-3 text-sm text-gray-700">
                      Accept{' '}
                      <a href="/terms" className="text-primary-600 hover:underline">
                        termenii și condițiile
                      </a>{' '}
                      de utilizare a platformei Mall Online România
                    </label>
                  </div>
                  {errors.acceptTerms && (
                    <p className="text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.acceptTerms.message}
                    </p>
                  )}

                  <div className="flex items-start">
                    <input
                      {...register('acceptPrivacy')}
                      type="checkbox"
                      className="mt-1 h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <label className="ml-3 text-sm text-gray-700">
                      Accept{' '}
                      <a href="/privacy" className="text-primary-600 hover:underline">
                        politica de confidențialitate
                      </a>{' '}
                      și prelucrarea datelor personale conform GDPR
                    </label>
                  </div>
                  {errors.acceptPrivacy && (
                    <p className="text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.acceptPrivacy.message}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 border-t">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Înapoi
              </button>

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary"
                >
                  Următorul pas
                  <ArrowRight className="h-4 w-4 ml-2" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary disabled:opacity-50"
                >
                  {isLoading ? 'Se trimite...' : 'Finalizează înregistrarea'}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Benefits Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Magazin instant</h3>
            <p className="text-gray-600">
              Magazinul tău va fi activ imediat după aprobare
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Verificare rapidă</h3>
            <p className="text-gray-600">
              Procesul de verificare durează maximum 24 ore
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Suport complet</h3>
            <p className="text-gray-600">
              Echipa noastră te va ajuta în fiecare pas
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}


