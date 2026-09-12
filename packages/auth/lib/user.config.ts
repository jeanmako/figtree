export const userConfig = {
  user: {
    additionalFields: {
      role: {
        type: ["internal", "client", "admin"],
        required: false,
        defaultValue: "internal",
        input: false,
      },
    },
  },
}
