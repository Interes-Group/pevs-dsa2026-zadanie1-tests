import {assertAnyText, assertFile, assertFileExists} from "../src/assertions.js";
import {testScenario} from "../src/scenario-runner.js";
import {insertDevice} from "../src/sentinel-helpers.js";
import {DEVICES_FILE, getExecutable, INCIDENTS_FILE} from "../src/utils.js";


const sentinel = getExecutable();

testScenario(sentinel, "3-1 insert incident for known device", {
	inputs: [
		{
			cmd: "add",
			args: {
				ip: "192.168.10.1",
				type: "ddos"
			}
		}
	],
	files: {
		[DEVICES_FILE]: (file) => insertDevice("PC", "192.168.10.1", true)
	},
	clear: [INCIDENTS_FILE, DEVICES_FILE],
	test: {
		async: false,
		run: (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(INCIDENTS_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(INCIDENTS_FILE);
			result.asserts.deviceIp = file.has(config.inputs[0].args.ip);
			result.asserts.incidentType = file.has(config.inputs[0].args.type);
			result.asserts.required = result.asserts.deviceIp && result.asserts.incidentType;
		}
	}
});

testScenario(sentinel, "3-2 insert incident without type", {
	inputs: [
		{
			cmd: "add",
			args: {
				ip: "192.168.10.1",
			}
		}
	],
	files: {
		[DEVICES_FILE]: (file) => insertDevice("PC", "192.168.10.1", true)
	},
	clear: [INCIDENTS_FILE],
	test: {
		async: false,
		run: (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(INCIDENTS_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(INCIDENTS_FILE);
			result.asserts.deviceIp = file.has(config.inputs[0].args.ip);
			result.asserts.incidentType = file.has("unknown");
			result.asserts.required = result.asserts.deviceIp && result.asserts.incidentType;
		}
	}
});


["ddos", "sql_injection", "xss", "brute_force", "broken_auth"].forEach((type, index) => {
	testScenario(sentinel, `3-3-${index + 1} insert incident of type:${type}`, {
		inputs: [
			{
				cmd: "add",
				args: {
					ip: "192.168.10.1",
					type: type
				}
			}
		],
		files: {
			[DEVICES_FILE]: (file) => insertDevice("PC", "192.168.10.1", true)
		},
		clear: [INCIDENTS_FILE],
		test: {
			async: false,
			run: (terminal, config, result) => {
				result.asserts.fileExists = assertFileExists(INCIDENTS_FILE);
				if (!result.asserts.fileExists) {
					result.asserts.required = false;
					return;
				}
				const file = assertFile(INCIDENTS_FILE);
				result.asserts.deviceIp = file.has(config.inputs[0].args.ip);
				result.asserts.incidentType = file.has(config.inputs[0].args.type);
				result.asserts.required = result.asserts.deviceIp && result.asserts.incidentType;
			}
		}
	});
});

testScenario(sentinel, "3-4 insert incident for unknown device", {
	inputs: [
		{
			cmd: "add",
			args: {
				ip: "99.99.99.99",
				type: "ddos"
			}
		}
	],
	clear: [INCIDENTS_FILE],
	test: {
		async: false,
		run: (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(INCIDENTS_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(DEVICES_FILE);
			result.asserts.emptyFile = file.empty();
			result.asserts.required = result.asserts.emptyFile;
		}
	}
});

testScenario(sentinel, "3-5 insert incident without ip", {
	inputs: [
		{
			cmd: "add",
			args: {
				type: "ddos"
			}
		}
	],
	clear: [INCIDENTS_FILE],
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(INCIDENTS_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(DEVICES_FILE);
			result.asserts.emptyFile = file.empty();
			result.asserts.printMissingIp = await assertAnyText(terminal, ["ip", "Ip", "IP"]);
			result.asserts.required = result.asserts.emptyFile && result.asserts.printMissingIp;
		}
	}
});

testScenario(sentinel, `3-6 check incident increment`, {
	inputs: [
		{
			cmd: "add",
			args: {
				ip: "192.168.10.1",
				type: "ddos"
			}
		},
		{
			cmd: "list"
		}
	],
	files: {
		[DEVICES_FILE]: (file) => insertDevice("PC", "192.168.10.1", true)
	},
	clear: [INCIDENTS_FILE],
	test: {
		async: false,
		run: (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(INCIDENTS_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(DEVICES_FILE);
			result.asserts.incidentCount = file.has("1");
			result.asserts.required = result.asserts.incidentCount;
		}
	}
});