import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { ProgramForm, type ProgramFormValues } from './ProgramForm'
import { useEntities } from '@/stores/entity-store'

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function EditProgramPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const program = useEntities((s) => s.programs.find((p) => p.id === id))
  const updateProgram = useEntities((s) => s.updateProgram)

  if (!program) {
    return <Navigate to="/programs" replace />
  }

  function handleSubmit(values: ProgramFormValues) {
    updateProgram(program!.id, {
      name: values.name.trim(),
      type: values.type,
      description: values.description.trim() || undefined,
      pointsLabel: values.pointsLabel.trim() || 'Points',
      currencySymbol: values.currencySymbol.trim() || undefined,
      startDate: values.startDate || undefined,
      endDate: values.endDate || undefined,
      slug: slugify(values.name),
      updatedAt: new Date().toISOString(),
    })
    toast.success(`Program updated`)
    navigate(`/programs/${program!.id}`)
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to={`/programs/${program.id}`}>
            <ArrowLeft />
            Back to program
          </Link>
        </Button>
      </div>
      <PageHeader
        title="Edit program"
        description={`Update '${program.name}'. Changes take effect immediately.`}
      />
      <div className="max-w-2xl">
        <ProgramForm
          isEdit
          submitLabel="Save changes"
          defaultValues={{
            name: program.name,
            type: program.type,
            description: program.description ?? '',
            pointsLabel: program.pointsLabel ?? 'Points',
            currencySymbol: program.currencySymbol ?? '',
            startDate: program.startDate?.slice(0, 10) ?? '',
            endDate: program.endDate?.slice(0, 10) ?? '',
          }}
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/programs/${program.id}`)}
        />
      </div>
    </PageContainer>
  )
}
