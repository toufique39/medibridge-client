
import { createAuthClient } from "better-auth/react";

import {
  jwtClient,
  inferAdditionalFields,
} from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:5000",

  plugins: [
    inferAdditionalFields({
      user: {
        role: {
          type: "string",
        },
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
