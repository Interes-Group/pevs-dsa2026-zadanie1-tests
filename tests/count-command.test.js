import {assertText} from "../src/assertions.js";
import {testScenario} from "../src/scenario-runner.js";
import {insertDevice, insertIncident} from "../src/sentinel-helpers.js";
import {DEVICES_FILE, getExecutable, INCIDENTS_FILE} from "../src/utils.js";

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

testScenario(sentinel, "5-2 count 2 incident", {
	inputs: [
		{
			cmd: "count",
		}
	],
	files: {
		[INCIDENTS_FILE]: (file) => {
			const device = insertDevice("server", "192.168.1.10");
			const incident = insertIncident("192.168.1.10", "ddos", true);
			return incident.trim() + "\n" + incident.trim();
		}
	},
	clear: [DEVICES_FILE],
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.required = await assertText(terminal, "2");
		}
	}
})