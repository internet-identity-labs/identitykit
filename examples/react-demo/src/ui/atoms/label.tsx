import clsx from "clsx"

export function Label({
  className,
  required,
  children,
  ...props
}: React.HTMLAttributes<HTMLLabelElement> & { required?: boolean }) {
  return (
    <label
      {...props}
      className={clsx(
        "text-xs tracking-[0.16px] leading-4 mb-1 text-black dark:text-white",
        className
      )}
    >
      {children}
      {required && <span className="text-red-500"> *</span>}
    </label>
  )
}
