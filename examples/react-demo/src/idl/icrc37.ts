// @ts-nocheck
// ICRC-37 token approval extension for ICRC-7.
export const idlFactory = ({ IDL }) => {
  const Account = IDL.Record({
    owner: IDL.Principal,
    subaccount: IDL.Opt(IDL.Vec(IDL.Nat8)),
  })
  const ApprovalInfo = IDL.Record({
    memo: IDL.Opt(IDL.Vec(IDL.Nat8)),
    from_subaccount: IDL.Opt(IDL.Vec(IDL.Nat8)),
    created_at_time: IDL.Nat64,
    expires_at: IDL.Opt(IDL.Nat64),
    spender: Account,
  })
  const ApproveTokenArg = IDL.Record({
    token_id: IDL.Nat,
    approval_info: ApprovalInfo,
  })
  const ApproveTokenError = IDL.Variant({
    InvalidSpender: IDL.Null,
    Unauthorized: IDL.Null,
    NonExistingTokenId: IDL.Null,
    TooOld: IDL.Null,
    CreatedInFuture: IDL.Record({ ledger_time: IDL.Nat64 }),
    GenericError: IDL.Record({ error_code: IDL.Nat, message: IDL.Text }),
    GenericBatchError: IDL.Record({ error_code: IDL.Nat, message: IDL.Text }),
  })
  const PerTokenResult = IDL.Variant({ Ok: IDL.Nat, Err: ApproveTokenError })
  const ApproveTokenResult = IDL.Variant({
    Ok: IDL.Vec(IDL.Opt(PerTokenResult)),
    Err: ApproveTokenError,
  })
  return IDL.Service({
    icrc37_approve_tokens: IDL.Func([IDL.Vec(ApproveTokenArg)], [ApproveTokenResult], []),
  })
}
