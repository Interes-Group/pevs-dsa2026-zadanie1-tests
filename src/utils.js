import {expect} from "@microsoft/tui-test";
import * as fs from "node:fs";
import * as path from "node:path";

export const EXECUTABLE = "sentinel";
export const DEVICES_FILE = "zariadenia.txt";
export const INCIDENTS_FILE = "incidenty.txt";
export const PROJECT_PREFIX = "pev-dsa-2026-zadanie-1-";

export function getExecutable() {
	const binDir = process.env.BIN_DIR || path.join(".", "bin");
	return path.join(binDir, EXECUTABLE);
}

export function getRunCmd(executable, command, options) {
	let cmd = executable + " ";
	if (command) cmd += command + " ";
	if (options && Object.keys(options).length > 0) {
		Object.entries(options).forEach(([key, value]) => {
			cmd += "--" + key + " ";
			if (value) cmd += (value.includes(" ") ? `"${value}"` : value) + " ";
		});
	}
	return cmd.trim();
}

export function writeTestResult(scenarioName, results) {
	const dir = process.env.RESULT_DIR || "results";
	if (!fs.existsSync(dir)) {
		fs.mkdirSync(dir, {recursive: true});
	}
	fs.writeFileSync(path.join(dir, "test-scenario-" + scenarioName + ".json"), JSON.stringify(results, null, 2));
}

export function removeFile(filePath) {
	try {
		if (fs.existsSync(filePath)) fs.rmSync(filePath, {force: true});
	} catch (e) {
		console.error("error removing file: ", filePath);
		console.error(e);
	}
}

export function clearFiles(files) {
	files.forEach(filePath => removeFile(filePath));
}

export function writeToFile(filePath, content) {
	try {
		fs.writeFileSync(filePath, content);
		//console.log(`CHECK WRITE FILE ${filePath} : ${content}`)
	} catch (e) {
		console.error("error writing to file: ", filePath);
		console.error(e);
	}
}

export function readFile(filePath) {
	try {
		return fs.readFileSync(filePath, {encoding: "utf-8"});
	} catch (e) {
		console.error("error reading file: ", filePath);
		console.error(e);
		return null;
	}
}

export function getInitConfig() {
	return {
		inputs: [
			// {cmd: "",args: {}}
		],
		clear: false,
		test: {
			async: false,
			run: (terminal, config, result) => {
				console.warn("no test function defined for this scenario");
			}
		}
	};
}

export function getInitTestResults(scenarioName, config) {
	return {
		scenario: scenarioName,
		config: config,
		asserts: {
			required: false,
		}
	};
}

export function getTestName(scenarioName, config) {
	let testName = "scenario " + scenarioName + " :: ";
	testName += config.inputs.map(input => {
		let cmdName = "";
		if (input.cmd) {
			cmdName = input.cmd + " ";
			if (input.args) {
				cmdName += "["
				cmdName += Object.entries(input.args).map(([key, value]) => key + "=" + value).join(" ");
				cmdName += "]";
			}
		} else if (input.prompt) {
			cmdName = "prompt(" + input.prompt + ")";
		}
		return cmdName;
	}).join(" && ");
	return testName;
}

export function prepareText(content, itemsPerLine = 3) {
	return content.map(line => {
		let serialized = line.join("|");
		let times = itemsPerLine - line.length;
		while (times--) serialized += "|";
		return serialized;
	}).join("\n");
}

export function prepareTextFile(filePath, content, itemsPerLine = 3) {
	const fileContent = prepareText(content, itemsPerLine);
	console.log(`${filePath} file content to prepare:`, fileContent);
	writeToFile(filePath, fileContent);
}

export async function executeTest(scenarioName, scenarioConfig, executable, terminal, testFunction) {
	const result = getInitTestResults(scenarioName, scenarioConfig);
	try {
		scenarioConfig.inputs.forEach(input => {
			if (input.cmd) {
				const cmd = getRunCmd(executable, input.cmd, input.args);
				console.log("executing: ", cmd);
				terminal.submit(cmd);
			} else if (input.prompt) {
				console.log("submitting prompt: ", input.prompt);
				terminal.submit(input.prompt);
			}
		});
		await testFunction(terminal, result);
	} finally {
		writeTestResult(scenarioName, result);
		try {
			await expect(terminal).toMatchSnapshot();
		} catch (e) {
			console.error("error while snapshotting terminal: ", e);
			console.error(e);
		}
	}
}