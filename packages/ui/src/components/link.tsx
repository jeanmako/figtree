"use client"

import * as React from "react"

type LinkComponent = React.ElementType

interface LinkProviderProps {
  component?: LinkComponent
  children: React.ReactNode
}

const LinkContext = React.createContext<LinkComponent>("a")

function LinkProvider({ component = "a", children }: LinkProviderProps) {
  return (
    <LinkContext.Provider value={component}>{children}</LinkContext.Provider>
  )
}

type LinkProps = {
  href: string
  external?: boolean
  children?: React.ReactNode
  className?: string
} & Omit<React.ComponentPropsWithoutRef<"a">, "href" | "children">

function Link({ href, external, children, ...props }: LinkProps) {
  const Component = React.useContext(LinkContext)

  return (
    <Component
      href={href}
      {...props}
      {...(external
        ? {
            target: "_blank",
            rel: "noopener noreferrer",
          }
        : {})}
    >
      {children}
    </Component>
  )
}

export { Link, LinkProvider }
export type { LinkProps, LinkProviderProps }
