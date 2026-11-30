import { Skeleton } from 'components/ui/Skeleton'

const PROFILE_SKELETON_FIELDS = ['fullName', 'email', 'jobTitle', 'phone', 'language', 'theme']

// Same rows and sizes as the form (photo row, then the fields), so the card keeps its height when data arrives.
export function ProfileSettingsSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Skeleton className="size-16 shrink-0 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-40" />
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {PROFILE_SKELETON_FIELDS.map((field) => (
          <div className="flex flex-col gap-2" key={field}>
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  )
}
