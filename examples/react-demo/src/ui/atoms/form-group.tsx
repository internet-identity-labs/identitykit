import clsx from "clsx"
import { useId } from "react"
import { FormGroupIdContext } from "./form-group-id"

export function FormGroup({
  className,
  error,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { error?: string }) {
  const id = useId()
  return (
    <FormGroupIdContext.Provider value={id}>
      <div {...props} className={clsx("w-full mb-[10px]", className)}>
        {children}
        {error && <div className="w-full text-red-500 text-xs">{error}</div>}
      </div>
    </FormGroupIdContext.Provider>
  )
}
