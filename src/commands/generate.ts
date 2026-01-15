/**
 * Generate command
 * Creates a new React component with associated files
 */

import { Command } from 'commander';

export interface GenerateOptions {
  directory: string;
  typescript: boolean;
  style: 'css' | 'scss' | 'module' | 'tailwind' | 'styled' | 'none';
  test: boolean;
  flat: boolean;
  index: boolean;
}

export const generateCommand = new Command('generate')
  .alias('g')
  .description('Generate a new React component')
  .argument('<name>', 'Component name (PascalCase recommended)')
  .option('-d, --directory <path>', 'Target directory', './src/components')
  .option('-t, --typescript', 'Use TypeScript', true)
  .option('--no-typescript', 'Use JavaScript instead')
  .option(
    '-s, --style <type>',
    'Style type: css | scss | module | tailwind | styled | none',
    'module'
  )
  .option('--test', 'Generate test file', false)
  .option('--flat', 'No component folder, files in directory directly', false)
  .option('--index', 'Generate index.ts barrel export', true)
  .option('--no-index', 'Skip index.ts barrel export')
  .action((name: string, options: GenerateOptions) => {
    console.log('\n🚀 Generating component:', name);
    console.log('\n📋 Options:');
    console.log('   Directory:', options.directory);
    console.log('   TypeScript:', options.typescript);
    console.log('   Style:', options.style);
    console.log('   Test file:', options.test);
    console.log('   Flat structure:', options.flat);
    console.log('   Index barrel:', options.index);
    console.log('\n✨ Component generation coming in Step 3!\n');
  });
