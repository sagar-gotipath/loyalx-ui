import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { ProgramForm, type ProgramFormValues } from './ProgramForm'
import { useEntities } from '@/stores/entity-store'
import type { ProgramRecord } from '@/fixtures'

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function genId() {
  return `prog-${Math.random().toString(36).slice(2, 10)}`
}

export function NewProgramPage() {
  const navigate = useNavigate()
  const addProgram = useEntities((s) => s.addProgram)

  function buildProgram(values: ProgramFormValues, status: 'Draft' | 'Active'): ProgramRecord {
    const now = new Date().toISOString()
    return {
      id: genId(),
      name: values.name.trim(),
      type: values.type,
      status,
      createdAt: now,
      updatedAt: now,
      slug: slugify(values.name),
      description: values.description.trim() || undefined,
      pointsLabel: values.pointsLabel.trim() || 'Points',
      currencySymbol: values.currencySymbol.trim() || undefined,
      startDate: values.startDate || undefined,
      endDate: values.endDate || undefined,
      createdBy: { name: 'Rakib Uddin', email: 'rakib@loyalx.com' },
    }
  }

  function handleSubmit(values: ProgramFormValues) {
    const program = buildProgram(values, 'Draft')
    addProgram(program)
    toast.success(`Program '${program.name}' created as Draft`, {
      action: { label: 'View', onClick: () => navigate(`/programs/${program.id}`) },
    })
    navigate('/programs')
  }

  function handleCreateAndActivate(values: ProgramFormValues) {
    const program = buildProgram(values, 'Active')
    addProgram(program)
    toast.success(`Program '${program.name}' is now active`)
    navigate(`/programs/${program.id}`)
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/programs">
            <ArrowLeft />
            Back to programs
          </Link>
        </Button>
      </div>
      <PageHeader
        title="New program"
        description="Create a new loyalty program. You can fine-tune rules, tiers, and rewards after creation."
      />
      <div className="max-w-2xl">
        <ProgramForm
          submitLabel="Create as Draft"
          secondaryAction={{
            label: 'Create & Activate',
            onClick: handleCreateAndActivate,
          }}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/programs')}
        />
      </div>
    </PageContainer>
  )
}
