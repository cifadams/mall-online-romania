import { User, Subscription } from '@prisma/client'

interface InvoiceData {
  seller: {
    name: string
    taxId: string
    address: string
    city: string
    county: string
    postalCode: string
  }
  buyer: {
    name: string
    taxId: string
    address: string
    city: string
    county: string
    postalCode: string
  }
  amount: number
  vat: number
  currency: string
  description: string
  invoiceNumber: string
  issueDate: Date
}

export function generateInvoiceNumber(): string {
  const year = new Date().getFullYear()
  const month = String(new Date().getMonth() + 1).padStart(2, '0')
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `INV-${year}${month}-${random}`
}

export function generateANAFXML(invoiceData: InvoiceData): string {
  const {
    seller,
    buyer,
    amount,
    vat,
    currency,
    description,
    invoiceNumber,
    issueDate
  } = invoiceData

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  
  <!-- Invoice Information -->
  <cbc:ID>${invoiceNumber}</cbc:ID>
  <cbc:IssueDate>${issueDate.toISOString().split('T')[0]}</cbc:IssueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>${currency}</cbc:DocumentCurrencyCode>
  <cbc:LineCountNumeric>1</cbc:LineCountNumeric>
  
  <!-- Seller Information -->
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyName>
        <cbc:Name>${seller.name}</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>${seller.address}</cbc:StreetName>
        <cbc:CityName>${seller.city}</cbc:CityName>
        <cbc:PostalZone>${seller.postalCode}</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>RO</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>${seller.taxId}</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
    </cac:Party>
  </cac:AccountingSupplierParty>
  
  <!-- Buyer Information -->
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyName>
        <cbc:Name>${buyer.name}</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>${buyer.address}</cbc:StreetName>
        <cbc:CityName>${buyer.city}</cbc:CityName>
        <cbc:PostalZone>${buyer.postalCode}</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>RO</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>${buyer.taxId}</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
    </cac:Party>
  </cac:AccountingCustomerParty>
  
  <!-- Invoice Line -->
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="${currency}">${amount.toFixed(2)}</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Description>${description}</cbc:Description>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>19.00</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="${currency}">${amount.toFixed(2)}</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  
  <!-- Tax Total -->
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="${currency}">${vat.toFixed(2)}</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="${currency}">${amount.toFixed(2)}</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="${currency}">${vat.toFixed(2)}</cbc:TaxAmount>
      <cbc:Percent>19.00</cbc:Percent>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  
  <!-- Legal Monetary Total -->
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="${currency}">${amount.toFixed(2)}</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="${currency}">${amount.toFixed(2)}</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="${currency}">${(amount + vat).toFixed(2)}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="${currency}">${(amount + vat).toFixed(2)}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  
</Invoice>`

  return xml
}

export async function generateInvoiceForSubscription(
  subscription: Subscription,
  user: User
): Promise<{
  invoiceId: string
  xml: string
  amount: number
  taxAmount: number
}> {
  const invoiceId = generateInvoiceNumber()
  const amount = subscription.plan === 'BASIC' ? 99 : subscription.plan === 'PREMIUM' ? 199 : 399
  const taxAmount = amount * 0.19 // 19% Romanian VAT
  const totalAmount = amount + taxAmount

  const invoiceData: InvoiceData = {
    seller: {
      name: 'Mall Online România SRL',
      taxId: process.env.COMPANY_TAX_ID || 'RO12345678',
      address: 'Strada Calea Victoriei 12',
      city: 'București',
      county: 'București',
      postalCode: '010061'
    },
    buyer: {
      name: user.companyName,
      taxId: user.taxId,
      address: user.address,
      city: user.city,
      county: user.county,
      postalCode: user.postalCode
    },
    amount,
    vat: taxAmount,
    currency: 'RON',
    description: `Abonament ${subscription.plan} - Mall Online România`,
    invoiceNumber: invoiceId,
    issueDate: new Date()
  }

  const xml = generateANAFXML(invoiceData)

  return {
    invoiceId,
    xml,
    amount: totalAmount,
    taxAmount
  }
}

export async function submitToANAF(xml: string): Promise<{
  success: boolean
  message: string
  anafId?: string
}> {
  try {
    // In a real implementation, you would submit to ANAF API
    // For now, we'll simulate the submission
    
    const response = await fetch(process.env.ANAF_API_URL + '/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/xml',
        'Authorization': `Bearer ${process.env.ANAF_API_KEY}`
      },
      body: xml
    })

    if (response.ok) {
      const result = await response.json()
      return {
        success: true,
        message: 'Factura a fost trimisă cu succes către ANAF',
        anafId: result.anafId
      }
    } else {
      return {
        success: false,
        message: 'Eroare la trimiterea facturii către ANAF'
      }
    }
  } catch (error) {
    console.error('ANAF submission error:', error)
    return {
      success: false,
      message: 'Eroare de conexiune la ANAF'
    }
  }
}


