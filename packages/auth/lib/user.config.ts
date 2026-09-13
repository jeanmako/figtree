export const userConfig = {
  user: {
    additionalFields: {
      role: {
        type: ["user", "client", "admin"],
        required: false,
        defaultValue: "user",
        input: false,
      },
    },
  },
}
