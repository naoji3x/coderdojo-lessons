#!/usr/bin/env node
/// <reference types="node" />
import { promises as fs } from "fs";
import * as path from "path";
import { spawn } from "child_process";

type Options = {
  inputDir: string;
  outputDir: string;
  recursive: boolean;
  overwrite: boolean;
  extraVtracerArgs: string[];
};

function printUsage(): void {
  console.log(
    [
      "Usage:",
      "  npm run vtracer:batch -- --input <png_dir> --output <svg_dir> [options] [-- <vtracer args>]",
      "",
      "Required:",
      "  --input, -i     Input directory that contains PNG files",
      "  --output, -o    Output directory for SVG files",
      "",
      "Options:",
      "  --recursive, -r Include PNG files in subdirectories",
      "  --overwrite     Overwrite existing SVG files",
      "  --help, -h      Show this help",
      "",
      "Example:",
      "  npm run vtracer:batch -- --input assets/png-dog-frames-v2 --output assets/svg-dog-frames-v2 -- --colormode color --mode polygon",
    ].join("\n"),
  );
}

function parseArgs(argv: string[]): Options | null {
  let inputDir = "";
  let outputDir = "";
  let recursive = false;
  let overwrite = false;
  const extraVtracerArgs: string[] = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === "--help" || arg === "-h") {
      printUsage();
      return null;
    }

    if (arg === "--") {
      extraVtracerArgs.push(...argv.slice(i + 1));
      break;
    }

    if (arg === "--input" || arg === "-i") {
      inputDir = argv[i + 1] ?? "";
      i += 1;
      continue;
    }

    if (arg === "--output" || arg === "-o") {
      outputDir = argv[i + 1] ?? "";
      i += 1;
      continue;
    }

    if (arg === "--recursive" || arg === "-r") {
      recursive = true;
      continue;
    }

    if (arg === "--overwrite") {
      overwrite = true;
      continue;
    }

    extraVtracerArgs.push(arg);
  }

  if (!inputDir || !outputDir) {
    printUsage();
    throw new Error("--input and --output are required.");
  }

  return { inputDir, outputDir, recursive, overwrite, extraVtracerArgs };
}

async function collectPngFiles(dir: string, recursive: boolean): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (recursive) {
        files.push(...(await collectPngFiles(fullPath, recursive)));
      }
      continue;
    }

    if (entry.isFile() && entry.name.toLowerCase().endsWith(".png")) {
      files.push(fullPath);
    }
  }

  return files;
}

function runVtracer(inputFile: string, outputFile: string, extraArgs: string[]): Promise<void> {
  const args = ["--input", inputFile, "--output", outputFile, ...extraArgs];

  return new Promise((resolve, reject) => {
    const child = spawn("vtracer", args, { stdio: "inherit" });

    child.on("error", (error) => {
      reject(new Error(`Failed to start vtracer: ${error.message}`));
    });

    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`vtracer failed for ${inputFile} (exit code: ${code ?? "unknown"}).`));
      }
    });
  });
}

async function ensureDirExists(dir: string): Promise<void> {
  await fs.mkdir(dir, { recursive: true });
}

async function pathExists(targetPath: string): Promise<boolean> {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

function toPosixRelative(baseDir: string, fullPath: string): string {
  return path.relative(baseDir, fullPath).split(path.sep).join("/");
}

async function main(): Promise<void> {
  const parsed = parseArgs(process.argv.slice(2));
  if (!parsed) {
    return;
  }

  const cwd = process.cwd();
  const inputDir = path.resolve(cwd, parsed.inputDir);
  const outputDir = path.resolve(cwd, parsed.outputDir);

  const inputExists = await pathExists(inputDir);
  if (!inputExists) {
    throw new Error(`Input directory does not exist: ${inputDir}`);
  }

  await ensureDirExists(outputDir);

  const pngFiles = await collectPngFiles(inputDir, parsed.recursive);
  pngFiles.sort((a, b) => a.localeCompare(b, "en"));

  if (pngFiles.length === 0) {
    console.log(`No PNG files found in ${inputDir}`);
    return;
  }

  let converted = 0;
  let skipped = 0;

  for (const inputFile of pngFiles) {
    const relative = toPosixRelative(inputDir, inputFile);
    const outputRelative = relative.replace(/\.png$/i, ".svg");
    const outputFile = path.join(outputDir, outputRelative);

    await ensureDirExists(path.dirname(outputFile));

    const alreadyExists = await pathExists(outputFile);
    if (alreadyExists && !parsed.overwrite) {
      console.log(`skip  ${relative} -> ${toPosixRelative(outputDir, outputFile)} (exists)`);
      skipped += 1;
      continue;
    }

    console.log(`run   ${relative} -> ${toPosixRelative(outputDir, outputFile)}`);
    await runVtracer(inputFile, outputFile, parsed.extraVtracerArgs);
    converted += 1;
  }

  console.log(`done  converted=${converted} skipped=${skipped} total=${pngFiles.length}`);
}

main().catch((error: unknown) => {
  if (error instanceof Error) {
    console.error(`error ${error.message}`);
  } else {
    console.error("error Unexpected failure.");
  }
  process.exit(1);
});
