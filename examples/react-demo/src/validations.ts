import * as yup from "yup"
import { Principal } from "@icp-sdk/core/principal"
import { SubAccount } from "@icp-sdk/canisters/ledger/icp"
import { IDL } from "@icp-sdk/core/candid"
import { textToBytes } from "./utils"

export const subAccountValidation = () =>
  yup
    .string()
    .test("subaccount", "should be array of 32 8bit unsigned integers ([1,0,255...])", (value) => {
      if (!value) return true
      try {
        if (
          !/^\[(?:([0-9]{1,2}|1[0-9]{2}|2[0-4][0-9]|25[0-5]),\s*){31}([0-9]{1,2}|1[0-9]{2}|2[0-4][0-9]|25[0-5])\]$/.test(
            value
          )
        )
          return false

        const subAccountOrError = SubAccount.fromBytes(new Uint8Array(JSON.parse(value)))

        if (typeof subAccountOrError === typeof Error) {
          throw subAccountOrError
        }

        return true
      } catch (e) {
        return false
      }
    })

export const principalValidation = () =>
  yup.string().test("principal", "not a valid principal", (value) => {
    if (!value) return true
    try {
      return !!Principal.fromText(value)
    } catch (e) {
      return false
    }
  })

export const numberValidation = () =>
  yup.string().test("number", "must be a whole number greater than 0", (value) => {
    if (!value) return true
    try {
      const number = BigInt(value)
      if (number <= 0) return false

      IDL.encode([IDL.Nat], [number])
      return true
    } catch (e) {
      return false
    }
  })

const MAX_NAT64 = BigInt("18446744073709551615")

// ICP ledger memo is a Nat64, so unlike amounts and fees it can be 0
export const nat64MemoValidation = () =>
  yup.string().test("nat64-memo", `must be a whole number from 0 to ${MAX_NAT64}`, (value) => {
    if (!value) return true
    if (!/^\d+$/.test(value)) return false
    return BigInt(value) <= MAX_NAT64
  })

export const memoValidation = () =>
  yup.string().test("memo", "must be at most 32 bytes when UTF-8 encoded", (value) => {
    if (!value) return true
    return textToBytes(value).length <= 32
  })
