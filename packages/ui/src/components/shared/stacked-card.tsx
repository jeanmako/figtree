import { Text } from "@figtree/ui/components/text"

type CardProps = {
  title: string
  description?: string
  children: React.ReactNode
  footer?: React.ReactNode
}

const surface =
  "absolute min-h-56 h-max w-full rounded-[12px] border bg-background shadow-xl"

export const StackedCard = ({
  title,
  description,
  children,
  footer,
}: CardProps) => {
  return (
    <div className="relative mt-3 h-fit w-full">
      {/* decorative back layers */}
      <div
        aria-hidden
        className={surface}
        style={{
          top: -20,
          transform: "scale(0.88)",
          transformOrigin: "top center",
          zIndex: 1,
        }}
      />
      <div
        aria-hidden
        className={surface}
        style={{
          top: -10,
          transform: "scale(0.94)",
          transformOrigin: "top center",
          zIndex: 2,
        }}
      />

      {/* real card */}
      <div
        className={`${surface} z-3 flex flex-col justify-start px-7 pt-5 pb-4`}
      >
        <div>
          <Text as="h2" variant="bodyXl" fontWeight="bold" tone="special">
            {title}
          </Text>
          {description && (
            <Text
              as="span"
              tone="quiet"
              fontWeight="medium"
              variant="headingSm"
            >
              {description}
            </Text>
          )}
        </div>
        <div className="mt-4">{children}</div>
        {footer && <div className="mt-auto">{footer}</div>}
      </div>
    </div>
  )
}
