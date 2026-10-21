type Props = { children: React.ReactNode }

const layout = async ({ children }: Props) => {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-surface">
      {children}
    </div>
  )
}

export default layout
