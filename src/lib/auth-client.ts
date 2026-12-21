
import { createAuthClient } from "better-auth/react";

import {
  adminClient,
  inferAdditionalFields,
  jwtClient,
} from "better-auth/client/plugins";

import {
  ac,
  admin,
  patient,
  operator,
} from "./auth/permissions";

export const authClient = createAuthClient({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:5000",

  plugins: [
    adminClient({
      ac,
      roles: {
        admin,
        patient,
        operator,
      },
    }),

    inferAdditionalFields({
      user: {
        requestedRole: {
          type: "string",
        },
      },
    }),

    jwtClient(),
  ],

  fetchOptions: {
    credentials: "include",
  },
});
