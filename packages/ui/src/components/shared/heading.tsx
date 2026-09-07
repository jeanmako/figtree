import { cn } from "@figtree/ui/lib/utils";
import { Text } from "../text";

type Props = {
  title?: string;
  description?: React.ReactNode;
  className?: string;
  variant?: "sm" | "lg";
  addOn?: React.ReactNode;
};

function Heading({
  title,
  description,
  className,
  variant = "sm",
  addOn,
  withGap = false,
}: Props & { withGap?: boolean }) {
  return (
    <div>
      <div
        data-slot="heading"
        className={cn(
          "flex flex-row items-center justify-between gap-4 flex-initial w-full",
          withGap && "mb-6",
          className,
        )}
      >
        <div data-slot="heading-header" className="grow flex flex-col gap-0.5">
          <div
            data-slot="heading-title"
            className="flex flex-row items-center gap-1"
          >
            <Text
              as="h3"
              variant={variant == "sm" ? "bodyLg" : "headingXl"}
              className={cn(
                variant == "sm" ? "leading-5.75" : "tracking-snug text-balance",
              )}
            >
              {title}
            </Text>
          </div>
          {description &&
            (description instanceof String ||
            typeof description === "string" ? (
              <Text
                data-slot="heading-description"
                as="p"
                variant={variant == "sm" ? "bodyMd" : "bodyLg"}
                alignment={"start"}
                tone={"quiet"}
                fontWeight={variant == "sm" ? "regular" : "medium"}
                className={cn(
                  variant == "sm" ? "leading-5.5" : "tracking-snug",
                )}
              >
                {description}
              </Text>
            ) : (
              description
            ))}
        </div>
        {addOn && <div data-slot="heading-add-on">{addOn}</div>}
      </div>
    </div>
  );
}

export { Heading };
