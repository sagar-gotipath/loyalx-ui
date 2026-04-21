import { Input } from '@/components/ui/input'
import { FormSection, FormField } from '@/components/prototype/forms/FormSection'
import { FileUpload } from '@/components/prototype/forms/FileUpload'
import { useKycWizard } from '@/stores/kyc-wizard-store'

export function Step3Signatory() {
  const s = useKycWizard()

  return (
    <FormSection>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Full name"
          htmlFor="signatoryName"
          required
          helper="As it appears on the NID"
        >
          <Input
            id="signatoryName"
            value={s.signatoryName}
            onChange={(e) => s.setSignatoryField('signatoryName', e.target.value)}
            placeholder="e.g. Rakib Uddin"
          />
        </FormField>

        <FormField
          label="Designation"
          htmlFor="designation"
          required
          helper="Role in the company"
        >
          <Input
            id="designation"
            value={s.designation}
            onChange={(e) => s.setSignatoryField('designation', e.target.value)}
            placeholder="e.g. Managing Director"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="NID number"
          htmlFor="nidNumber"
          required
          helper="10 or 17 digits"
        >
          <Input
            id="nidNumber"
            inputMode="numeric"
            value={s.nidNumber}
            onChange={(e) => s.setSignatoryField('nidNumber', e.target.value)}
            placeholder="1234567890 or 19891234567890123"
            maxLength={17}
          />
        </FormField>

        <FormField
          label="Mobile number"
          htmlFor="mobileNumber"
          required
          helper="11 digits starting with 01"
        >
          <Input
            id="mobileNumber"
            inputMode="tel"
            value={s.mobileNumber}
            onChange={(e) => s.setSignatoryField('mobileNumber', e.target.value)}
            placeholder="01XXXXXXXXX"
            maxLength={11}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FileUpload
          label="NID front"
          required
          hint="JPG or PNG · Max 5MB"
          mockFileName="nid-front.jpg"
          mockFileType="image/jpeg"
          value={s.nidFrontFile}
          onChange={(file) => s.setSignatoryField('nidFrontFile', file)}
        />
        <FileUpload
          label="NID back"
          required
          hint="JPG or PNG · Max 5MB"
          mockFileName="nid-back.jpg"
          mockFileType="image/jpeg"
          value={s.nidBackFile}
          onChange={(file) => s.setSignatoryField('nidBackFile', file)}
        />
      </div>

      <FileUpload
        label="Signature specimen (optional)"
        hint="Scanned image of authorized signature on blank paper"
        mockFileName="signature.jpg"
        mockFileType="image/jpeg"
        value={s.signatureSpecimenFile}
        onChange={(file) => s.setSignatoryField('signatureSpecimenFile', file)}
      />
    </FormSection>
  )
}
