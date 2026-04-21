import { useNavigate } from 'react-router-dom'
import {
  ChevronsUpDown,
  Check,
  LogOut,
  User,
  Settings,
  RotateCcw,
  Sparkles,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Clock,
} from 'lucide-react'
import { toast } from 'sonner'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useAuth, type KycStatus } from '@/stores/auth-store'
import { useEntities } from '@/stores/entity-store'
import { ROLE_CONFIGS, type Role } from '@/lib/roles'

const ROLES: Role[] = ['tenant', 'platform', 'partner']

export function ProfileMenu() {
  const navigate = useNavigate()
  const role = useAuth((s) => s.role)
  const setRole = useAuth((s) => s.setRole)
  const kycStatus = useAuth((s) => s.kycStatus)
  const setKycStatus = useAuth((s) => s.setKycStatus)
  const setKycRejection = useAuth((s) => s.setKycRejection)
  const resetKyc = useAuth((s) => s.resetKyc)
  const resetToEmpty = useEntities((s) => s.resetToEmpty)
  const resetToSeed = useEntities((s) => s.resetToSeed)
  const config = ROLE_CONFIGS[role]

  const handleSimulateKyc = (status: KycStatus) => {
    if (status === 'rejected') {
      setKycRejection(
        'Trade license expired on 2025-12-31. Please upload a renewed copy dated within the last 12 months.'
      )
    } else if (status === 'not_started') {
      resetKyc()
    } else {
      setKycStatus(status)
    }
    toast(`KYC state: ${status.replace('_', ' ')}`)
  }

  const handleSwitchRole = (newRole: Role) => {
    if (newRole === role) return
    setRole(newRole)
    toast.success(`Switched to ${ROLE_CONFIGS[newRole].label}`, {
      description: `Now viewing as ${ROLE_CONFIGS[newRole].user.name}`,
    })
  }

  const handleRunWizard = () => {
    resetToEmpty()
    navigate('/setup')
  }

  const handleResetData = () => {
    resetToSeed()
    toast.success('Data reset to seed', { description: 'All tenant data restored to defaults.' })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="w-full flex items-center gap-2.5 p-2 rounded-md hover:bg-sidebar-active transition-colors text-left cursor-pointer">
          <Avatar className="size-8 shrink-0">
            <AvatarFallback className="text-xs font-medium bg-muted text-foreground">
              {config.user.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-active-foreground truncate leading-tight">
              {config.user.name}
            </p>
            <p className="text-xs text-muted-foreground truncate leading-tight mt-0.5">
              {config.user.email}
            </p>
          </div>
          <ChevronsUpDown className="size-4 text-muted-foreground shrink-0" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-64">
        <DropdownMenuLabel>
          <div className="flex items-center gap-2.5 py-1">
            <Avatar className="size-8 shrink-0">
              <AvatarFallback className="text-xs font-medium bg-muted text-foreground">
                {config.user.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate leading-tight">{config.user.name}</p>
              <p className="text-xs text-muted-foreground truncate leading-tight mt-0.5 font-normal">
                {config.user.email}
              </p>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <div className="flex flex-col">
              <span>Switch role</span>
              <span className="text-xs text-muted-foreground font-normal">
                Currently: {config.label}
              </span>
            </div>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-56">
            {ROLES.map((r) => {
              const roleConfig = ROLE_CONFIGS[r]
              const isActive = r === role
              return (
                <DropdownMenuItem
                  key={r}
                  onClick={() => handleSwitchRole(r)}
                  className="flex items-start gap-2 py-2"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{roleConfig.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {roleConfig.description}
                    </p>
                  </div>
                  {isActive && <Check className="size-4 shrink-0 mt-0.5" />}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings />
            Preferences
          </DropdownMenuItem>
        </DropdownMenuGroup>

        {(role === 'tenant' || role === 'partner') && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
              Verification
            </DropdownMenuLabel>
            {kycStatus === 'not_started' && (
              <DropdownMenuItem onClick={() => navigate('/kyc')}>
                <Shield />
                Start KYC verification
              </DropdownMenuItem>
            )}
            {kycStatus === 'pending' && (
              <DropdownMenuItem onClick={() => navigate('/kyc')}>
                <Clock />
                <span className="flex-1">KYC under review</span>
                <span className="text-[10px] text-muted-foreground">View</span>
              </DropdownMenuItem>
            )}
            {kycStatus === 'verified' && (
              <DropdownMenuItem onClick={() => navigate('/kyc')}>
                <ShieldCheck />
                <span className="flex-1">KYC verified</span>
                <Check className="size-3.5 text-success" />
              </DropdownMenuItem>
            )}
            {kycStatus === 'rejected' && (
              <DropdownMenuItem
                onClick={() => navigate('/kyc')}
                className="text-destructive focus:text-destructive"
              >
                <ShieldAlert />
                KYC rejected — resubmit
              </DropdownMenuItem>
            )}
          </>
        )}

        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
          Prototype
        </DropdownMenuLabel>
        <DropdownMenuItem onClick={handleRunWizard}>
          <Sparkles />
          Run setup wizard
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleResetData}>
          <RotateCcw />
          Reset data to seed
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
          Simulate KYC
        </DropdownMenuLabel>
        <DropdownMenuItem onClick={() => handleSimulateKyc('not_started')}>
          <Shield />
          <span className="flex-1">Not started</span>
          {kycStatus === 'not_started' && <Check className="size-3.5" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSimulateKyc('pending')}>
          <Clock />
          <span className="flex-1">Pending</span>
          {kycStatus === 'pending' && <Check className="size-3.5" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSimulateKyc('verified')}>
          <ShieldCheck />
          <span className="flex-1">Verified</span>
          {kycStatus === 'verified' && <Check className="size-3.5" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSimulateKyc('rejected')}>
          <ShieldAlert />
          <span className="flex-1">Rejected (with note)</span>
          {kycStatus === 'rejected' && <Check className="size-3.5" />}
        </DropdownMenuItem>

        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive focus:text-destructive">
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
