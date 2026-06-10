import chalk from 'chalk';

const logger = {
  info: (message) => {
    console.log(chalk.cyanBright('[INFO]'), message);
  },

  success: (message) => {
    console.log(chalk.green('[SUCCESS]'), message);
  },

  warn: (message) => {
    console.log(chalk.yellow('[WARN]'), message);
  },

  error: (message, error = null) => {
    console.error(chalk.red('[ERROR]'), message);
    if (error) console.error(chalk.red(error));
  },

  order: (message) => {
    console.log(chalk.magenta('[ORDER]'), message);
  }
};

export default logger;
