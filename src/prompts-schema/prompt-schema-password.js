import prompt from "prompt";
import chalk from "chalk";

const passwordPrompt = [
  {
    name: "choose",
    description: chalk.yellow.bold(
      "Escolha entre uma senha automatica ou personalizada (1-automatica ou (2-personalizada"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red("Escolha apenas entre 1 e 2"),
    required: true,
  },
  {
    name: "uppercase",
    description: chalk.yellow.bold(
      "Voce deseja letras maiusculas para a senha? (1-sim ou (2-nao"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red("Escolha apenas entre 1 e 2"),
    required: true,
  },
  {
    name: "lowercase",
    description: chalk.yellow.bold(
      "Voce deseja letras minusculas para a senha? (1-sim ou (2-nao"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red("Escolha apenas entre 1 e 2"),
    required: true,
  },
  {
    name: "numbers",
    description: chalk.yellow.bold(
      "Voce deseja numeros para a senha? (1-sim ou (2-nao"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red("Escolha apenas entre 1 e 2"),
    required: true,
  },
  {
    name: "specials",
    description: chalk.yellow.bold(
      "Voce deseja caracteres especiais para a senha? (1-sim ou (2-nao"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red("Escolha apenas entre 1 e 2"),
    required: true,
  },
  {
    name: "length",
    description: chalk.yellow.bold(
      "Voce deseja qual tamanho para a senha? \nNo maximo 20 caracteres"
    ),
    pattern: /^(?:[1-9]|1\d|20)$/,
    message: chalk.red("Escolha apenas entre 1 e 20"),
    required: true,
  },
];
export default passwordPrompt;
