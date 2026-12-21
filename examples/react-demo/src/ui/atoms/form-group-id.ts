import { createContext, useContext } from "react"

export const FormGroupIdContext = createContext<string | undefined>(undefined)

export const useFormGroupId = () => useContext(FormGroupIdContext)
