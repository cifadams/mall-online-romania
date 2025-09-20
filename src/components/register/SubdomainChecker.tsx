'use client'

import { useState, useEffect } from 'react'
import { Check, X, Loader } from 'lucide-react'

interface SubdomainCheckerProps {
  subdomain: string
  onStatusChange: (status: 'idle' | 'available' | 'taken' | 'invalid') => void
  error?: string
}

export function SubdomainChecker({ subdomain, onStatusChange, error }: SubdomainCheckerProps) {
  const [isChecking, setIsChecking] = useState(false)
  const [status, setStatus] = useState<'idle' | 'available' | 'taken' | 'invalid'>('idle')

  useEffect(() => {
    if (!subdomain || subdomain.length < 3) {
      setStatus('invalid')
      onStatusChange('invalid')
      return
    }

    // Debounce the check
    const timeoutId = setTimeout(() => {
      checkSubdomainAvailability(subdomain)
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [subdomain, onStatusChange])

  const checkSubdomainAvailability = async (subdomain: string) => {
    setIsChecking(true)
    try {
      const response = await fetch('/api/register/store/check-subdomain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subdomain }),
      })

      const data = await response.json()
      const newStatus = data.available ? 'available' : 'taken'
      setStatus(newStatus)
      onStatusChange(newStatus)
    } catch (error) {
      setStatus('invalid')
      onStatusChange('invalid')
    } finally {
      setIsChecking(false)
    }
  }

  const getStatusIcon = () => {
    if (isChecking) {
      return <Loader className="h-4 w-4 animate-spin text-primary-600" />
    }
    
    switch (status) {
      case 'available':
        return <Check className="h-4 w-4 text-green-500" />
      case 'taken':
        return <X className="h-4 w-4 text-red-500" />
      case 'invalid':
        return <X className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusText = () => {
    if (isChecking) return 'Verificare...'
    
    switch (status) {
      case 'available':
        return 'Disponibil'
      case 'taken':
        return 'Deja folosit'
      case 'invalid':
        return 'Invalid'
      default:
        return 'Verifică disponibilitatea'
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case 'available':
        return 'text-green-600'
      case 'taken':
        return 'text-red-600'
      case 'invalid':
        return 'text-red-600'
      default:
        return 'text-gray-500'
    }
  }

  return (
    <div>
      {subdomain && (
        <div className="mt-2 flex items-center space-x-2">
          {getStatusIcon()}
          <span className={`text-sm ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>
      )}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}
