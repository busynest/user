import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import resolve      from '@rollup/plugin-node-resolve';
import commonjs     from '@rollup/plugin-commonjs';
import terser       from '@rollup/plugin-terser';
import replace      from '@rollup/plugin-replace';
import alias        from '@rollup/plugin-alias';

const input = { 'pwa-auth' : './base/export/pwa-auth.js' };

const outputs = [
  {
    dir:              './website/javascript',
    entryFileNames:   '[name].js',
    chunkFileNames:   '[name]-[hash].js',
    format:           'es',                   // Format Specification: system // umd // cjs // amd // iife // es fallback.
    globals:          { lodash: '_' },        // Lodash: Global _ for tree-shaking. //  jquery: 'jQuery',       // jQuery: Global $ assumed loaded externally.
    interop:          'compat'                // Interop: Handles mixed exports; safe for legacy.
  },{
    dir:              './source',
    entryFileNames:   '[name].js',
    chunkFileNames:   '[name]-[hash].js',
    format:           'es',
    globals:          { lodash: '_' },
    interop:          'compat'
  }
];

const licenseBanner = `/**
 * pwa-auth
 * Copyright (c) 2025 Jacek Markiewicz
 * Licensed under MIT
 */

`;

const licenseFileNames = [
  'LICENSE',
  'LICENSE.md',
  'LICENSE.txt',
  'LICENCE',
  'LICENCE.md',
  'LICENCE.txt',
  'license',
  'license.md',
  'license.txt'
];

function packageDirectory(moduleId) {
  const normalized = moduleId.replaceAll('\\', '/');
  const marker = '/node_modules/';
  const index = normalized.lastIndexOf(marker);
  if (index === -1) return null;

  const rest = normalized.slice(index + marker.length);
  const parts = rest.split('/');
  if (parts.length === 0 || parts[0] === '') return null;

  const name = parts[0].startsWith('@') ? `${parts[0]}/${parts[1] ?? ''}` : parts[0];
  if (!name || name.endsWith('/')) return null;
  return `${normalized.slice(0, index + marker.length)}${name}`;
}

function readLicenseText(directory) {
  for (const fileName of licenseFileNames) {
    const filePath = join(directory, fileName);
    if (!existsSync(filePath)) continue;
    try {
      if (!statSync(filePath).isFile()) continue;
      return readFileSync(filePath, 'utf8');
    } catch {
      continue;
    }
  }
  return 'No license text provided';
}


function formatBytes(bytes) {
  if (bytes < 1000) return `${bytes} B`;
  return `${(bytes / 1000).toFixed(2)} kB`;
}

function thirdPartyLicenses() {
  const packages = new Map();

  return {
    name: 'third-party-licenses',
    generateBundle(_options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type !== 'chunk') continue;
        file.code = `${licenseBanner}${file.code}`;

        for (const moduleId of Object.keys(file.modules)) {
          const directory = packageDirectory(moduleId);
          if (!directory || packages.has(directory)) continue;

          const manifestPath = join(directory, 'package.json');
          if (!existsSync(manifestPath)) continue;

          const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
          if (!manifest.license) continue;

          packages.set(directory, {
            name: manifest.name,
            version: manifest.version,
            license: manifest.license,
            licenseText: readLicenseText(directory)
          });
        }
      }
    },
    writeBundle() {
      const uniqueLicenses = new Map();
      for (const dependency of packages.values()) {
        uniqueLicenses.set(dependency.name, dependency);
      }

      const contents = Array.from(uniqueLicenses.values())
        .map(dependency => `${dependency.name}@${dependency.version}\n${dependency.license}\n${dependency.licenseText}\n`)
        .join('\n---\n');

      writeFileSync('./LICENSES.txt', contents.replace(/\n$/, ''));
    }
  };
}

function bundleSummary() {
  return {
    name: 'bundle-summary',
    writeBundle(outputOptions, bundle) {
      const directory = outputOptions.dir ?? dirname(outputOptions.file ?? '.');
      const files = Object.values(bundle)
        .filter(file => file.type === 'chunk' || file.type === 'asset')
        .map(file => {
          const source = file.type === 'chunk' ? file.code : file.source;
          const bytes = typeof source === 'string' ? Buffer.byteLength(source) : source.byteLength;
          return { name: file.fileName, bytes };
        });

      const total = files.reduce((sum, file) => sum + file.bytes, 0);
      console.log(`Build summary for ${directory} - ${outputOptions.format ?? 'es'}`);
      for (const file of files) {
        console.log(`${file.name} ${formatBytes(file.bytes)}`);
      }
      console.log(`Totals ${formatBytes(total)}`);
    }
  };
}

// Plugins array: Sequential chain; resolve first for dep discovery, then transforms, then optimize last.
const plugins = [

  alias({
      entries: [
        {
          find:           './lit-html/lib/shady-render.js',
          replacement:    './node_modules/lit-html/lit-html.js',
        },
      ],
    }),

  replace({
    'process.env.NODE_ENV': JSON.stringify('production'), // Fixes Redux/Firebase env issues, optimizes for prod
    'import.meta.env.MODE': JSON.stringify('production'), // Fallback for Lit’s env checks
    preventAssignment: true,
    delimiters: ['', ''] // Replaces raw strings for Lit's dev mode check
  }),

  resolve({                                     // Resolve config: browser: true prioritizes web fields; extensions include .ts for TS support.
    browser: true,                              // Use 'browser' in package.json for conditional exports.
    extensions: ['.js', '.ts', '.json']         // Explicit extensions: Ensures TS/JS resolution.
  }),

  commonjs({                                    // CommonJS config: Dynamic requires handled; extensions align with resolve.
    include: /node_modules/,                    // Scope: Only transform node_modules to avoid double-work on src.
    extensions: ['.js', '.ts']                  // Match resolve for consistency.
  }),

  terser({                                      // Terser config: Uglify options; format for readability in dev (disabled).
    compress: {                                 // Compression: Dead-code removal, etc.; defaults aggressive.
      drop_console: true                        // Drop console.*: Reduces size; customize for warnings.
    },
    format: {                                   // Formatting: Comments preserved if needed.
      comments: false                           // No comments: Full minification.
    },
    mangle: {                                   // Mangling: Shorten vars; toplevel for global scope.
      toplevel: true
    },
    sourceMap: true                             // Maps for minified: Essential for prod debugging.
  }),

  thirdPartyLicenses(),
  bundleSummary()

];

export default {
  input,
  output: outputs,
  plugins
};
