import * as yup from "yup"
import { IDL } from "@icp-sdk/core/candid"

export const textToBytes = (value: string): number[] => Array.from(new TextEncoder().encode(value))

export const tokenIdsValidation = () =>
  yup
    .string()
    .required("field is required")
    .test("token_ids", "must be one or more whole numbers, e.g. 1 or 1, 2", (value) => {
      if (!value) return false
      try {
        const ids = value.split(",").map((s) => s.trim())
        if (ids.length === 0) return false
        return ids.every((id) => {
          if (!/^\d+$/.test(id)) return false
          const n = BigInt(id)
          IDL.encode([IDL.Nat64], [n])
          return true
        })
      } catch {
        return false
      }
    })
