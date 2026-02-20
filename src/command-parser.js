export function parseCommand(userInput) {
  if (!userInput || userInput.trim() === "") {
    throw new Error("ERROR: Command cannot be empty");
  }

  const parts = userInput.trim().split(" ");

  const command = parts[0];
  const subCommand = parts[1];
  const params = parts.slice(2);

  if (!command) {
    throw new Error("ERROR: Invalid command");
  }

  return {
    command,
    subCommand,
    params
  };
}