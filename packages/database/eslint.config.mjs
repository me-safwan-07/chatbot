import library from "@chatbot/eslint-config/library";

// The library tier (eslint + typescript-eslint recommended) does not enable `no-console`, so the
// CLI/migration scripts here that log intentionally need no package-wide override.
export default library;
