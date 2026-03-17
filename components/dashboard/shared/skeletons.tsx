import { Skeleton } from '@/components/ui/skeleton'

export function KPICardsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton key={index} className="h-36 rounded-2xl bg-elevated" />
      ))}
    </div>
  )
}

export function TicketTableSkeleton() {
  return <Skeleton className="h-72 rounded-2xl bg-elevated" />
}

export function ClientListSkeleton() {
  return <Skeleton className="h-72 rounded-2xl bg-elevated" />
}

export function InvoiceListSkeleton() {
  return <Skeleton className="h-72 rounded-2xl bg-elevated" />
}

export function AssetListSkeleton() {
  return <Skeleton className="h-72 rounded-2xl bg-elevated" />
}

export function ReportChartsSkeleton() {
  return <Skeleton className="h-80 rounded-2xl bg-elevated" />
}
