import {test} from "@microsoft/tui-test";
import {sleep} from "./assertions.js";
import {clearFiles, executeTest, getTestName, writeToFile} from "./utils.js";


export function testScenario(executable, scenarioName, config) {
	const testName = getTestName(scenarioName, config);
	//console.log(`CHECK CONFIG: ${JSON.stringify(config, null, 2)}`);
	test(testName, async ({terminal}) => {
		if (config.files) {
			Object.keys(config.files).forEach(file => writeToFile(file, config.files[file]));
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
