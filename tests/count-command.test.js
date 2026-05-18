import {assertText} from "../src/assertions.js";
import {testScenario} from "../src/scenario-runner.js";
import {insertDevice, insertIncident} from "../src/sentinel-helpers.js";
import {getExecutable, INCIDENTS_FILE} from "../src/utils.js";

const sentinel = getExecutable();

testScenario(sentinel, "5-1 count 0 incidents", {
	inputs: [
		{
			cmd: "count",
		}
	],
	clear: [INCIDENTS_FILE],
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.required = await assertText(terminal, "0");
		}
	}
});

const device = insertDevice("server", "192.168.1.10");
const incident = insertIncident("192.168.1.10", "ddos", true);
const incidentFile = {};
incidentFile[INCIDENTS_FILE] = incident.trim() + "\n" + incident.trim();
testScenario(sentinel, "5-2 count 2 incident", {
	inputs: [
		{
			cmd: "count",
		}
	],
	files: incidentFile,
	clear: true,
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.required = await assertText(terminal, "2");
		}
	}
})