import { createGlideConfig } from "@paywithglide/glide-js";
import { base, optimism } from "@paywithglide/glide-js/chains";
 
export const config = createGlideConfig({
  projectId: "b23738ab-cfa0-4903-a1e1-c5ac0d6efc83",
  apiKey: "wkm_MYd5lQYfZfwegTsWlVcPRIBGlcxH4Alk",
  chains: [base, optimism],
});