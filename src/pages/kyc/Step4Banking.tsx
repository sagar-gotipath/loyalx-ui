import { Input } from '@/components/ui/input'
import { FormSection, FormField } from '@/components/prototype/forms/FormSection'
import { RadioCards } from '@/components/prototype/forms/RadioCards'
import { FileUpload } from '@/components/prototype/forms/FileUpload'
import { useKycWizard, PAYOUT_METHOD_OPTIONS } from '@/stores/kyc-wizard-store'

export function Step4Banking() {
  const s = useKycWizard()
  const isBank = s.payoutMethod === 'bank'
  const isMfs = s.payoutMethod === 'bkash' || s.payoutMethod === 'nagad'

  return (
    <FormSection>
      <FormField label="Payout method" required>
        <RadioCards
          value={s.payoutMethod}
          onChange={(v) => s.setBankingField('payoutMethod', v)}
          options={PAYOUT_METHOD_OPTIONS}
          columns={3}
        />
      </FormField>

      {isBank && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Bank name" htmlFor="bankName" required>
              <Input
                id="bankName"
                value={s.bankName ?? ''}
                onChange={(e) => s.setBankingField('bankName', e.target.value)}
                placeholder="e.g. Dutch-Bangla Bank"
              />
            </FormField>
            <FormField label="Branch" htmlFor="branchName" required>
              <Input
                id="branchName"
                value={s.branchName ?? ''}
                onChange={(e) => s.setBankingField('branchName', e.target.value)}
                placeholder="e.g. Gulshan Branch"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              label="Account number"
              htmlFor="accountNumber"
              required
              helper="No spaces or dashes"
            >
              <Input
                id="accountNumber"
                inputMode="numeric"
                value={s.accountNumber ?? ''}
                onChange={(e) => s.setBankingField('accountNumber', e.target.value)}
                placeholder="1234567890123"
              />
            </FormField>
            <FormField
              label="Account title"
              htmlFor="accountTitle"
              required
              helper="Must match business legal name"
            >
              <Input
                id="accountTitle"
                value={s.accountTitle ?? ''}
                onChange={(e) => s.setBankingField('accountTitle', e.target.value)}
                placeholder="e.g. Rakib er Company Ltd."
              />
            </FormField>
          </div>

          <FormField
            label="Routing number"
            htmlFor="routingNumber"
            optional
            helper="9-digit routing, if you have it"
          >
            <Input
              id="routingNumber"
              inputMode="numeric"
              value={s.routingNumber ?? ''}
              onChange={(e) => s.setBankingField('routingNumber', e.target.value)}
              placeholder="090262345"
              maxLength={9}
            />
          </FormField>

          <FileUpload
            label="Bank statement or cheque leaf"
            required
            hint="Recent statement or cancelled cheque image · PDF/JPG/PNG"
            mockFileName="bank-statement.pdf"
            mockFileType="application/pdf"
            value={s.bankProofFile}
            onChange={(file) => s.setBankingField('bankProofFile', file)}
          />
        </>
      )}

      {isMfs && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              label={`${s.payoutMethod === 'bkash' ? 'bKash' : 'Nagad'} merchant number`}
              htmlFor="mfsNumber"
              required
              helper="Merchant (not personal) account number"
            >
              <Input
                id="mfsNumber"
                inputMode="tel"
                value={s.mfsNumber ?? ''}
                onChange={(e) => s.setBankingField('mfsNumber', e.target.value)}
                placeholder="01XXXXXXXXX"
                maxLength={11}
              />
            </FormField>
            <FormField
              label="Account title"
              htmlFor="mfsAccountTitle"
              required
              helper="Registered name on the merchant account"
            >
              <Input
                id="mfsAccountTitle"
                value={s.mfsAccountTitle ?? ''}
                onChange={(e) => s.setBankingField('mfsAccountTitle', e.target.value)}
                placeholder="e.g. Rakib er Company Ltd."
              />
            </FormField>
          </div>

          <FileUpload
            label="Merchant account confirmation"
            required
            hint="Screenshot or letter confirming merchant status · JPG/PNG/PDF"
            mockFileName={`${s.payoutMethod}-merchant-confirmation.pdf`}
            mockFileType="application/pdf"
            value={s.bankProofFile}
            onChange={(file) => s.setBankingField('bankProofFile', file)}
          />
        </>
      )}
    </FormSection>
  )
}
