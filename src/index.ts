#!/usr/bin/env node

/**
 * React Component Generator CLI
 * Main entry point
 */

import { Command } from 'commander';
import { generateCommand } from './commands/generate.js';

const program = new Command();

program
  .name('rcgen')
  .description('CLI tool to generate React components with best practices')
  .version('1.0.0');

// Register commands
program.addCommand(generateCommand);

// Parse command line arguments
program.parse();
