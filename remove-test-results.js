import fs from "node:fs";
import path from "node:path";

let targetDir = process.argv[2] ? process.argv[2] : '.';

if (!fs.existsSync(targetDir)) {
	console.error(`Directory ${targetDir} does not exist`);
	process.exit(1);
}

const entries = fs.readdirSync(targetDir, {withFileTypes: true});

for (const entry of entries) {
	if (entry.isFile() && entry.name.endsWith(".csv")) {
		fs.rmSync(path.join(targetDir, entry.name));
		console.log(`Removed: ${entry.name}`);
		continue;
	}

	if (!entry.isDirectory()) continue;

	const testResultsPath = path.join(targetDir, entry.name, 'test-results');

	if (fs.existsSync(testResultsPath)) {
		fs.rmSync(testResultsPath, {recursive: true, force: true});
		console.log(`Removed: ${testResultsPath}`);
	}
}