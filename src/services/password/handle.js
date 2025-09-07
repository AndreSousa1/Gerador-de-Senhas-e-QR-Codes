import chalk from "chalk";
import charactersAuto from "./utils/charactersAuto.js";
import charactersChoose from "./utils/charactersChoose.js";

async function handle(err, result) {
  if (err) {
    console.log(chalk.red("Erro ao ler entradas."));
    return;
  }
  if (!result) {
    console.log(chalk.red("O resultado do prompt veio vazio/undefined."));
    return;
  }

  const choose = Number(result.choose);

  try {
    const password =
      choose === 1
        ? await charactersAuto() // automática
        : await charactersChoose(result); // personalizada (passa o result)

    console.log(chalk.green("Senha Gerada:"));
    console.log(password);
  } catch (e) {
    console.log(chalk.red(e.message || "Falha ao gerar a senha."));
  }
}

export default handle;
