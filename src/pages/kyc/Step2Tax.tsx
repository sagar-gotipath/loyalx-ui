import { Input } from '@/components/ui/input'
import { FormSection, FormField } from '@/components/prototype/forms/FormSection'
import { FileUpload } from '@/components/prototype/forms/FileUpload'
import { useKycWizard } from '@/stores/kyc-wizard-store'

export function Step2Tax() {
  const s = useKycWizard()

  return (
    <FormSection>
      <FormField
        label="TIN (Tax Identification Number)"
        htmlFor="tin"
        required
        helper="12-digit number from NBR"
      >
        <Input
          id="tin"
          inputMode="numeric"
          value={s.tin}
          onChange={(e) => s.setTaxField('tin', e.target.value)}
          placeholder="123456789012"
          maxLength={12}
        />
      </FormField>

      <FormField
        label="VAT / BIN (Business Identification Number)"
        htmlFor="vatBin"
        optional
        helper="9-digit BIN if you're VAT-registered. Leave blank otherwise."
      >
        <Input
          id="vatBin"
          inputMode="numeric"
          value={s.vatBin ?? ''}
          onChange={(e) => s.setTaxField('vatBin', e.target.value)}
          placeholder="123456789"
          maxLength={13}
        />
      </FormField>

      <FileUpload
        label="TIN certificate"
        required
        hint="PDF, JPG, PNG · Max 5MB"
        mockFileName="tin-certificate.pdf"
        mockFileType="application/pdf"
        value={s.tinCertificateFile}
        onChange={(file) => s.setTaxField('tinCertificateFile', file)}
      />

      <FileUpload
        label="VAT certificate (optional)"
        hint="Only if VAT-registered"
        mockFileName="vat-certificate.pdf"
        mockFileType="application/pdf"
        value={s.vatCertificateFile}
        onChange={(file) => s.setTaxField('vatCertificateFile', file)}
      />
    </FormSection>
  )
}
