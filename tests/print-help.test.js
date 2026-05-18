import {test} from "@microsoft/tui-test";
import {assertAnyText} from "../src/assertions.js";
import {executeTest, getExecutable, getInitConfig, getTestName} from "../src/utils.js";

const journal = getExecutable();

const config = getInitConfig();
config.inputs = [{cmd: ""}];
test(getTestName("0-0 print help", config), async ({terminal}) => {
	await executeTest(
		"0-0 print help",
		config,
		journal,

		terminal,
		async (terminal, result) => {
			result.asserts.required = await assertAnyText(terminal, ["help", "Help", "HELP", "Pomoc", "pomoc", "POMOC"]);
		});
});