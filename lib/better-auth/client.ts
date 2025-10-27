import { inferAdditionalFields } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: "http://localhost:3000",
  plugins: [
    inferAdditionalFields({
      user: {
        tenantId: {
          type: "string",
        },
        branchId: {
          type: "string",
        },
      },
    }),
  ],
});
