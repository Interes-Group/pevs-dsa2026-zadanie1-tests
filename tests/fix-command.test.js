import fs from "node:fs";
import {assertAnyText, assertFile, assertFileExists, assertRegex} from "../src/assertions.js";
import {testScenario} from "../src/scenario-runner.js";
import {insertDevice, insertIncident} from "../src/sentinel-helpers.js";
import {DEVICES_FILE, getExecutable, INCIDENTS_FILE} from "../src/utils.js";

const sentinel = getExecutable();

testScenario(sentinel, "4-1 empty queue", {
	inputs: [
		{
			cmd: "fix"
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
			const file = assertFile(INCIDENTS_FILE);
			result.asserts.emptyFile = file.empty();
			result.asserts.printMessage = await assertRegex(terminal, /\w+/g);
			result.asserts.required = result.asserts.emptyFile && result.asserts.printMessage;
		}
	}
});

testScenario(sentinel, "4-2 fix incident queue", {
	inputs: [
		{
			cmd: "fix"
		},
		{
			prompt: "y"
		}
	],
	files: {
		[DEVICES_FILE]: (file) => insertDevice("PC", "192.168.10.1", true),
		[INCIDENTS_FILE]: (file) => insertIncident("192.168.10.1", "ddos", true)
	},
	clear: true,
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(INCIDENTS_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(INCIDENTS_FILE);
			result.asserts.emptyFile = !file.empty();
			result.asserts.incidentInFile = file.has("192.168.10.1");
			result.asserts.printIp = await assertAnyText(terminal, ["192.168.10.1"]);
			result.asserts.printType = await assertAnyText(terminal, ["ddos"]);
			result.asserts.required = result.asserts.emptyFile && result.asserts.incidentInFile && result.asserts.printIp && result.asserts.printType;
		}
	}
});

testScenario(sentinel, "4-3 no fix incident queue", {
	inputs: [
		{
			cmd: "fix"
		},
		{
			prompt: "n"
		}
	],
	files: {
		[DEVICES_FILE]: (file) => insertDevice("PC", "192.168.10.1", true),
		[INCIDENTS_FILE]: (file) => insertIncident("192.168.10.1", "ddos", true)
	},
	clear: true,
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(INCIDENTS_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(INCIDENTS_FILE);
			result.asserts.emptyFile = !file.empty();
			result.asserts.incidentInFile = file.has("192.168.10.1");
			result.asserts.printIp = await assertAnyText(terminal, ["192.168.10.1"]);
			result.asserts.printType = await assertAnyText(terminal, ["ddos"]);
			result.asserts.required = result.asserts.emptyFile && result.asserts.printIp && result.asserts.printType && result.asserts.incidentInFile;
		}
	}
});

testScenario(sentinel, "4-4 wrong prompt to incident queue", {
	inputs: [
		{
			cmd: "fix"
		},
		{
			prompt: "X"
		}
	],
	files: {
		[DEVICES_FILE]: (file) => insertDevice("PC", "192.168.10.1", true),
		[INCIDENTS_FILE]: (file) => insertIncident("192.168.10.1", "ddos", true)
	},
	clear: true,
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.fileExists = assertFileExists(INCIDENTS_FILE);
			if (!result.asserts.fileExists) {
				result.asserts.required = false;
				return;
			}
			const file = assertFile(INCIDENTS_FILE);
			result.asserts.emptyFile = !file.empty();
			result.asserts.incidentInFile = file.has("192.168.10.1");
			result.asserts.printIp = await assertAnyText(terminal, ["192.168.10.1"]);
			result.asserts.printType = await assertAnyText(terminal, ["ddos"]);
			result.asserts.required = result.asserts.emptyFile && result.asserts.printIp && result.asserts.printType && result.asserts.incidentInFile;
		}
	}
});