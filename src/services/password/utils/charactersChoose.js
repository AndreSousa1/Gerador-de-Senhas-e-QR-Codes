import { randomInt } from "crypto";

export default function charactersChoose(result) {
  // No seu prompt: 1 = sim, 2 = não
  const useUpper = String(result.uppercase) === "1";
  const useLower = String(result.lowercase) === "1";
  const useNumbers = String(result.numbers) === "1";
  const useSpecial = String(result.specials) === "1";

  let pool = "";
  if (useUpper) pool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (useLower) pool += "abcdefghijklmnopqrstuvwxyz";
  if (useNumbers) pool += "0123456789";
  if (useSpecial) pool += "!@#$%&*+=()_-";

  if (!pool) {
    throw new Error(
      "Nenhum conjunto de caracteres selecionado (todas opções = não)."
    );
  }

  const len = Math.max(1, Math.min(20, Number(result.length) || 0)); // 1..20
  let password = "";

  for (let i = 0; i < len; i++) {
    const idx = randomInt(0, pool.length); // índice seguro
    password += pool[idx];
  }

  return password;
}
