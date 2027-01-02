import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname, basename } from 'node:path';

const COMPONENTS_DIR = 'src/app/features/components';

async function findDefinitions(directory) {
    const entries = await readdir(directory, { withFileTypes: true });

    for (const entry of entries) {
        const path = join(directory, entry.name);

        if (entry.isDirectory()) {
            await findDefinitions(path);
            continue;
        }

        if (entry.name.endsWith('.definition.ts')) {
            await generateCode(path);
        }
    }
}

async function generateCode(definitionPath) {
    const directory = dirname(definitionPath);
    const componentName = basename(definitionPath, '.definition.ts');

    const code = {
        typescript: await readFile(join(directory, `${componentName}.ts`), 'utf8'),
        usage: await readFile(join(directory, `${componentName}.html`), 'utf8'),
        scss: await readFile(join(directory, `${componentName}.scss`), 'utf8')
    };

    const outputPath = join(directory, `${componentName}.code.generated.ts`);

    await writeFile(
        outputPath,
        `export default ${JSON.stringify(code)};\n`
    );

    console.log(`Generated: ${outputPath}`);
}

await findDefinitions(COMPONENTS_DIR);