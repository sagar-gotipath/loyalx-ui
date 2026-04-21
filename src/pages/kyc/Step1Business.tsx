import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FormSection, FormField } from '@/components/prototype/forms/FormSection'
import { RadioCards } from '@/components/prototype/forms/RadioCards'
import { FileUpload } from '@/components/prototype/forms/FileUpload'
import { useKycWizard, BUSINESS_TYPE_OPTIONS } from '@/stores/kyc-wizard-store'

export function Step1Business() {
  const s = useKycWizard()

  return (
    <FormSection>
      <FormField
        label="Legal business name"
        htmlFor="legalName"
        required
        helper="As it appears on your trade license"
      >
        <Input
          id="legalName"
          value={s.legalName}
          onChange={(e) => s.setBusinessField('legalName', e.target.value)}
          placeholder="e.g. Rakib er Company Ltd."
        />
      </FormField>

      <FormField label="Business type" required>
        <RadioCards
          value={s.businessType}
          onChange={(v) => s.setBusinessField('businessType', v)}
          options={BUSINESS_TYPE_OPTIONS}
          columns={3}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Trade license number"
          htmlFor="tradeLicenseNumber"
          required
          helper="From your RJSC or city corporation trade license"
        >
          <Input
            id="tradeLicenseNumber"
            value={s.tradeLicenseNumber}
            onChange={(e) => s.setBusinessField('tradeLicenseNumber', e.target.value)}
            placeholder="TRAD/DSCC/012345"
          />
        </FormField>
        <FormField label="Year established" htmlFor="yearEstablished" required>
          <Input
            id="yearEstablished"
            type="number"
            min={1900}
            max={new Date().getFullYear()}
            value={s.yearEstablished}
            onChange={(e) =>
              s.setBusinessField('yearEstablished', parseInt(e.target.value) || 0)
            }
          />
        </FormField>
      </div>

      <FormField
        label="Registered business address"
        htmlFor="registeredAddress"
        required
        helper="Full address as on trade license"
      >
        <Textarea
          id="registeredAddress"
          rows={2}
          value={s.registeredAddress}
          onChange={(e) => s.setBusinessField('registeredAddress', e.target.value)}
          placeholder="House, Road, Area, Thana, District, Postcode"
        />
      </FormField>

      <FormField
        label="Principal business activity"
        htmlFor="principalActivity"
        required
        helper="Briefly describe what your business does"
      >
        <Input
          id="principalActivity"
          value={s.principalActivity}
          onChange={(e) => s.setBusinessField('principalActivity', e.target.value)}
          placeholder="e.g. Retail footwear distribution"
        />
      </FormField>

      <FileUpload
        label="Trade license (upload)"
        required
        hint="PDF, JPG, PNG · Max 5MB"
        mockFileName="trade-license.pdf"
        mockFileType="application/pdf"
        value={s.tradeLicenseFile}
        onChange={(file) => s.setBusinessField('tradeLicenseFile', file)}
      />
    </FormSection>
  )
}
