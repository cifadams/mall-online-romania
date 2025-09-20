'use client'

import { Check } from 'lucide-react'

interface ProgressStepsProps {
  currentStep: number
  totalSteps: number
  steps: {
    id: number
    title: string
    completed: boolean
  }[]
}

export function ProgressSteps({ currentStep, totalSteps, steps }: ProgressStepsProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step.completed
                  ? 'bg-green-500 text-white'
                  : currentStep === step.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {step.completed ? (
                  <Check className="h-5 w-5" />
                ) : (
                  step.id
                )}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                step.completed
                  ? 'text-green-600'
                  : currentStep === step.id
                  ? 'text-primary-600'
                  : 'text-gray-500'
              }`}>
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-4 ${
                step.completed ? 'bg-green-500' : 'bg-gray-200'
              }`}></div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
