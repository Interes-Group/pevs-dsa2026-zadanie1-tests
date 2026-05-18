import {assertAnyText, assertText} from "../src/assertions.js";
import {testScenario} from "../src/scenario-runner.js";
import {insertDevice} from "../src/sentinel-helpers.js";
import {DEVICES_FILE, getExecutable} from "../src/utils.js";

const sentinel = getExecutable();
console.log("Preparing example file");
const fileContent = insertDevice("PC", "192.168.1.10", true);

testScenario(sentinel, "2-1 list no devices", {
	inputs: [
		{
			cmd: "list",
		}
	],
	clear: [DEVICES_FILE],
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.required = await assertAnyText(terminal, [" "]);
		}
	}
});

const oneDeviceFile = {};
oneDeviceFile[DEVICES_FILE] = fileContent;
testScenario(sentinel, "2-2 list devices with one device", {
	inputs: [
		{
			cmd: "list",
		}
	],
	files: oneDeviceFile,
	clear: true,
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.listDeviceName = await assertText(terminal, "PC");
			result.asserts.listDeviceIp = await assertText(terminal, "192.168.1.10");
			result.asserts.required = result.asserts.listDeviceName && result.asserts.listDeviceIp;
		}
	}
});

const moreDeviceFile = {};
moreDeviceFile[DEVICES_FILE] = fileContent.trim() + "\n" + fileContent.replace("192.168.1.10", "192.168.1.11").trim();
testScenario(sentinel, "2-3 list devices with more devices", {
	inputs: [
		{
			cmd: "list",
		}
	],
	files: moreDeviceFile,
	clear: true,
	test: {
		async: true,
		run: async (terminal, config, result) => {
			result.asserts.listDeviceName1 = await assertText(terminal, "PC");
			result.asserts.listDeviceIp1 = await assertText(terminal, "192.168.1.10");
			result.asserts.listDeviceName2 = await assertText(terminal, "PC");
			result.asserts.listDeviceIp2 = await assertText(terminal, "192.168.1.11");
			result.asserts.required = result.asserts.listDeviceName1 && result.asserts.listDeviceIp1 && result.asserts.listDeviceName2 && result.asserts.listDeviceIp2;
		}
	}
})

