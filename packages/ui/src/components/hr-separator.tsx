import { cn } from "@figtree/ui/lib/utils"

type Props = {
  className?: string
}

export const HrSeparator = ({ className }: Props) => {
  return (
    <div
      className={cn(
        "mx-auto my-4 flex w-full max-w-[90%] items-center justify-center text-xs leading-tight font-semibold text-quiet before:mr-4 before:ml-2.5 before:w-full before:border-b before:border-border before:content-[''] after:mr-2.5 after:ml-4 after:w-full after:border-b after:border-border after:content-['']",
        className
      )}
    >
      <span>OR</span>
    </div>
  )
}
