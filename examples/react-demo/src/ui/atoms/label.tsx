import clsx from "clsx"
import { useFormGroupId } from "./form-group-id"

export function Label({
  className,
  required,
  children,
  htmlFor,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement> & { required?: boolean }) {
  const groupId = useFormGroupId()
  return (
    <label
      {...props}
      htmlFor={htmlFor ?? groupId}
      className={clsx(
        "text-xs tracking-[0.16px] leading-4 mb-1 text-black dark:text-white",
        className
      )}
    >
      {children}
      {required && (
        <span aria-hidden="true" className="text-red-500">
          {" "}
          *
        </span>
      )}
    </label>
  )
}
