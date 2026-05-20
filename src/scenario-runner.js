import {expect, test} from "@microsoft/tui-test";
import {sleep} from "./assertions.js";
import {
	clearFiles,
	getInitTestResults,
	getRunCmd,
	getTestName,
	writeTestResult,
	writeToFile
} from "./utils.js";


export function testScenario(executable, scenarioName, config) {
	const testName = getTestName(scenarioName, config);
	//console.log(`CHECK CONFIG: ${JSON.stringify(config, null, 2)}`);
	test(testName, async ({terminal}) => {
		if (config.files) {
			Object.keys(config.files).forEach(file => {
				const fileContent = config.files[file];
				let content;
				if (typeof fileContent === "function") {
					console.log(`Generating file ${file} with generator function`);
					content = fileContent(file, config);
				} else {
					console.log(`Writing file ${file} with literal content`);
					content = fileContent;
				}
				console.log(`Writing file ${file} with content: ${content}`);
				writeToFile(file, content);
			});
		}
		await executeTest(
			scenarioName,
			config,
			executable,
			terminal,
			async (terminal, result) => {
				await sleep(100);

				if (config.test) {
					try {
						if (config.test.async) {
							await config.test.run(terminal, config, result);
						} else {
							config.test.run(terminal, config, result);
						}
					} catch (e) {
						console.error(`error in test function for scenario '${scenarioName}':`, e);
					}
				} else {
					result.asserts.required = true;
				}

				if (Object.values(result.asserts).some(v => !v)) {
					const failedAsserts = Object.keys(result.asserts).filter(k => !result.asserts[k]);
					const errorMessage = `some asserts failed: [${failedAsserts.join(", ")}]`;
					console.info(errorMessage);
					if (config.clear) {
						if (config.files) {
							clearFiles(Object.keys(config.files));
						} else if (typeof config.clear !== "boolean") {
							clearFiles(config.clear);
						}
					}
					throw new Error(errorMessage);
				}
				if (config.clear) {
					if (config.files) {
						clearFiles(Object.keys(config.files));
					}
					if (typeof config.clear !== "boolean") {
						clearFiles(config.clear);
					}
				}
			}
		);
	});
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
