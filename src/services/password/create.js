import handle from "./handle.js";
import prompt from "prompt";
import passwordPrompt from "../../prompts-schema/prompt-schema-password.js";

async function createPassword() {
  prompt.start();
  prompt.get(passwordPrompt, handle);
}

export default createPassword;
