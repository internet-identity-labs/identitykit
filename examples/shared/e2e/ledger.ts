import { Actor, HttpAgent } from "@icp-sdk/core/agent"
import { IDL } from "@icp-sdk/core/candid"
import { Principal } from "@icp-sdk/core/principal"

export const ICP_LEDGER = { canisterId: "ryjl3-tyaaa-aaaaa-aaaba-cai", symbol: "ICP", decimals: 8 }
export type Ledger = typeof ICP_LEDGER

const IC_HOST = "https://icp-api.io"

const balanceIdl: IDL.InterfaceFactory = ({ IDL }) =>
  IDL.Service({
    icrc1_balance_of: IDL.Func(
      [IDL.Record({ owner: IDL.Principal, subaccount: IDL.Opt(IDL.Vec(IDL.Nat8)) })],
      [IDL.Nat],
      ["query"]
    ),
  })

const format = (amount: bigint, ledger: Ledger) =>
  `${Number(amount) / 10 ** ledger.decimals} ${ledger.symbol}`

/**
 * Fails the test up front with the account to top up, instead of letting it fail later
 * on a signer screen ("Insufficient ... balance") or a ledger error.
 */
export async function assertLedgerBalance(
  ledger: Ledger,
  owner: string,
  minimum: bigint
): Promise<void> {
  const agent = await HttpAgent.create({ host: IC_HOST })
  const actor = Actor.createActor<{ icrc1_balance_of: (a: unknown) => Promise<bigint> }>(
    balanceIdl,
    { agent, canisterId: ledger.canisterId }
  )
  const balance = await actor.icrc1_balance_of({ owner: Principal.fromText(owner), subaccount: [] })
  if (balance < minimum)
    throw new Error(
      `Not enough ${ledger.symbol} on test wallet ${owner}: ${format(balance, ledger)}, ` +
        `the test needs at least ${format(minimum, ledger)}. Top up this account and re-run.`
    )
}
