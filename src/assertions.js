import {expect} from "@microsoft/tui-test";
import fs from "node:fs";

export async function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

export async function assertText(terminal, text = "") {
	try {
		await expect(terminal.getByText(text, {full: true, strict: false})).toBeVisible({timeout: 500});
		return true;
	} catch (e) {
		//console.error("assertion for: ", text, " has failed");
		return false;
	}
}

export async function assertAnyText(terminal, texts = []) {
	for (const text of texts) {
		const assertValue = await assertText(terminal, text);
		if (assertValue) return true;
	}
	return false;
}

export async function assertRegex(terminal, regex) {
	try {
		if (!regex) {
			regex = /.*/g;
		}
		await expect(terminal.getByText(regex, {full: true, strict: false})).toBeVisible({timeout: 500});
		return true;
	} catch (e) {
		console.error("assertion for: ", regex, " has failed");
		return false;
	}
}

export async function assertNameAndValue(terminal, name, values = []) {
	const assertName = await assertText(terminal, name);
	if (!assertName) return false;
	return await assertAnyText(terminal, values);
}

export function assertFileExists(filePath) {
	try {
		return fs.existsSync(filePath);
	} catch (e) {
		return false;
	}
}

export function assertTextInFile(filePath, text) {
	try {
		if (!assertFileExists(filePath)) return false;
		const fileContent = fs.readFileSync(filePath, {encoding: "utf-8"});
		console.log("file content: ", fileContent);
		return fileContent.includes(text);
	} catch (e) {
		console.error("error reading file: ", filePath);
		return false;
	}
}

export function assertFile(filePath) {
	return {
		exists: () => assertFileExists(filePath),
		has: (text) => assertTextInFile(filePath, text),
		content: () => {
			try {
				return fs.readFileSync(filePath, {encoding: "utf-8"});
			} catch (e) {
				console.error("error reading file: ", filePath);
				// file does not exist
			}
		},
		empty: () => {
			try {
				const content = fs.readFileSync(filePath, {encoding: "utf-8"});
				//console.log(`DEBUG EMPTY CHECK ${filePath} : ${content} : ${content.length}`);
				return content.trim().replace(/\s+/g, "").length === 0;
			} catch (e) {
				console.error("error reading file: ", filePath);
			}
		}
	}
}