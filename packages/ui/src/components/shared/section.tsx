import {
  CardFrame,
  CardFrameFooter,
  Card,
  CardHeader,
  CardAction,
  CardContent,
  CardTitle,
  CardDescription,
} from "@figtree/ui/components/card"
import { cn } from "@figtree/ui/lib/utils"

type SectionProps = {
  framed?: boolean
  title: string
  description?: string
  footer?: React.ReactNode
  children: React.ReactNode
  action?: React.ReactNode
  className?: string
}

function Section({
  className,
  framed = false,
  footer,
  ...props
}: SectionProps) {
  if (footer) {
    framed = true
  }

  return (
    <>
      {framed ? (
        <CardFrame>
          <Card className={cn("gap-y-2", className)}>
            <Main {...props} />
          </Card>
          <CardFrameFooter>{footer}</CardFrameFooter>
        </CardFrame>
      ) : (
        <Card className={cn("gap-y-2", className)}>
          <Main {...props} />
        </Card>
      )}
    </>
  )
}

function Main({ title, description, children, action }: SectionProps) {
  return (
    <>
      <CardHeader>
        <div>
          <CardTitle className="text-super">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent className="flex flex-col items-start gap-y-3">
        {children}
      </CardContent>
    </>
  )
}

export { Section }
