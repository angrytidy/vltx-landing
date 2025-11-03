
import tokenAbi from "../abis/Token.json";
import vaultAbi from "../abis/VestingVault.json";
import kycAbi from "../abis/KYCRegistry.json";
export const addresses = {
  token: process.env.NEXT_PUBLIC_TOKEN_ADDRESS!,
  vault: process.env.NEXT_PUBLIC_VAULT_ADDRESS!,
  kyc: process.env.NEXT_PUBLIC_KYC_ADDRESS!
};
export const abis = { token: tokenAbi as const, vault: vaultAbi as const, kyc: kycAbi as const };
