import {assertAnyText, assertFile, assertFileExists} from "../src/assertions.js";
import {testScenario} from "../src/scenario-runner.js";
import {DEVICES_FILE, getExecutable} from "../src/utils.js";

const sentinel = getExecutable();

testScenario(sentinel, "1-1 create valid device", {
	inputs: [
		{
			cmd: "new",
			args: {
				"name": "iPhone",
				"ip": "192.168.1.10",
			},
		}
	],
	clear: [DEVICES_FILE],
	test: {
		async: false,
		run: (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(DEVICES_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(DEVICES_FILE);
			result.asserts.deviceIp = file.has(config.inputs[0].args.ip);
			result.asserts.deviceName = file.has(config.inputs[0].args.name);
			result.asserts.required = result.asserts.deviceIp && result.asserts.deviceName;
		}
	}
});

testScenario(sentinel, "1-2 create two valid devices", {
	inputs: [
		{
			cmd: "new",
			args: {
				"name": "iPhone",
				"ip": "192.168.1.10",
			},
		},
		{
			cmd: "new",
			args: {
				"name": "PC",
				"ip": "192.168.1.11",
			},
		}
	],
	clear: [DEVICES_FILE],
	test: {
		async: false,
		run: (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(DEVICES_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(DEVICES_FILE);
			result.asserts.deviceIp1 = file.has(config.inputs[0].args.ip);
			result.asserts.deviceName1 = file.has(config.inputs[0].args.name);
			result.asserts.deviceIp2 = file.has(config.inputs[1].args.ip);
			result.asserts.deviceName2 = file.has(config.inputs[1].args.name);

			result.asserts.required = result.asserts.deviceIp1 && result.asserts.deviceName1 &&
				result.asserts.deviceIp2 && result.asserts.deviceName2;
		}
	}
});

testScenario(sentinel, "1-3 create duplicit ip of device", {
	inputs: [
		{
			cmd: "new",
			args: {
				"name": "iPhone",
				"ip": "192.168.1.10",
			},
		},
		{
			cmd: "new",
			args: {
				"name": "PC",
				"ip": "192.168.1.10",
			},
		}
	],
	clear: [DEVICES_FILE],
	test: {
		async: false,
		run: (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(DEVICES_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(DEVICES_FILE);
			result.asserts.deviceIp = file.has(config.inputs[0].args.ip);
			result.asserts.deviceName = !file.has(config.inputs[0].args.name);
			result.asserts.duplicitDevice = file.has(config.inputs[1].args.name);
			result.asserts.required = result.asserts.deviceIp && result.asserts.deviceName && result.asserts.duplicitDevice;
		}
	}
});

testScenario(sentinel, "1-4 missing name", {
	inputs: [
		{
			cmd: "new",
			args: {
				"ip": "192.168.1.10",
			},
		}
	],
	clear: [DEVICES_FILE],
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(DEVICES_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(DEVICES_FILE);
			result.asserts.emptyFile = file.empty();
			result.asserts.printMissingName = await assertAnyText(terminal, ["name", "Name", "meno", "Meno", "nazov", "Nazov"]);
			result.asserts.required = result.asserts.emptyFile && result.asserts.printMissingName;
		}
	}
});

testScenario(sentinel, "1-5 missing ip", {
	inputs: [
		{
			cmd: "new",
			args: {
				"name": "iPhone",
			},
		}
	],
	clear: [DEVICES_FILE],
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(DEVICES_FILE);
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

testScenario(sentinel, "1-6 missing both name and ip", {
	inputs: [
		{
			cmd: "new",
			args: {},
		}
	],
	clear: [DEVICES_FILE],
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(DEVICES_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(DEVICES_FILE);
			result.asserts.emptyFile = file.empty();
			result.asserts.printMissingName = await assertAnyText(terminal, ["name", "Name", "meno", "Meno", "nazov", "Nazov"]);
			result.asserts.printMissingIp = await assertAnyText(terminal, ["ip", "Ip", "IP"]);
			result.asserts.required = result.asserts.emptyFile && result.asserts.printMissingName && result.asserts.printMissingIp;
		}
	}
});