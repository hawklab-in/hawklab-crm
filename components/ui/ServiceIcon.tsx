import {
  Monitor,
  Wrench,
  Headphones,
  Code2,
  Bot,
  Cloud,
  Camera,
  Server,
  HardDrive,
  AppWindow,
  ShoppingCart,
  Database,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface ServiceEntry {
  icon: LucideIcon
  gradient: string
}

const serviceMap: Record<string, ServiceEntry> = {
  'hardware-sales':       { icon: Monitor,       gradient: 'thumb-blue'   },
  'laptop-repair':        { icon: Wrench,        gradient: 'thumb-teal'   },
  'it-support-amc':       { icon: Headphones,    gradient: 'thumb-purple' },
  'software-development': { icon: Code2,         gradient: 'thumb-blue'   },
  'website-development':  { icon: AppWindow,     gradient: 'thumb-blue'   },
  'crm-ecommerce-development': { icon: ShoppingCart, gradient: 'thumb-green' },
  'automation-ai':        { icon: Bot,           gradient: 'thumb-amber'  },
  'cloud-networking':     { icon: Cloud,         gradient: 'thumb-teal'   },
  'cctv-intercom':        { icon: Camera,        gradient: 'thumb-red'    },
  'server-setup':         { icon: Server,        gradient: 'thumb-green'  },
  'data-recovery':        { icon: HardDrive,     gradient: 'thumb-amber'  },
  'application-services': { icon: AppWindow,     gradient: 'thumb-purple' },
}

interface Props {
  slug: string
  iconSize?: number
  showBox?: boolean
  className?: string
}

export default function ServiceIcon({ slug, iconSize = 24, showBox = false, className = '' }: Props) {
  const entry = serviceMap[slug] ?? { icon: Monitor, gradient: 'thumb-blue' }
  const { icon: Icon, gradient } = entry

  if (showBox) {
    return (
      <div className={`icon-wrap ${gradient} p-3 text-white ${className}`}>
        <Icon size={iconSize} />
      </div>
    )
  }

  return <Icon size={iconSize} className={className} />
}
