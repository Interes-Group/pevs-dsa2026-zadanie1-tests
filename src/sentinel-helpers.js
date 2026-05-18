import {execSync} from "node:child_process";
import fs from "node:fs";
import {assertFileExists} from "./assertions.js";
import {DEVICES_FILE, getExecutable, INCIDENTS_FILE} from "./utils.js";

export function insertDevice(name, ip, remove) {
	const sentinel = getExecutable();
	const result = execSync(`${sentinel} new --name ${name} --ip ${ip}`, {stdio: 'inherit'});
	console.log(`[SENTINEL - INSERT DEVICE] Execution result : ${result}`)
	if (assertFileExists(DEVICES_FILE)) {
		console.log(`[SENTINEL - INSERT DEVICE] Example file created : ${DEVICES_FILE}`);
		const fileContent = fs.readFileSync(DEVICES_FILE, {encoding: "utf-8"});
		console.log(`[SENTINEL - INSERT DEVICE] Example file content : ${fileContent}`);
		if (remove) {
			fs.rmSync(DEVICES_FILE);
		}
		return fileContent;
	} else {
		console.error(`[SENTINEL - INSERT DEVICE] Error in creating example file : ${DEVICES_FILE} does not exist`);
		return null;
	}
}

export function insertIncident(ip, type, remove) {
	const sentinel = getExecutable();
	const result = execSync(`${sentinel} add --ip ${ip} --type ${type}`, {stdio: 'inherit'});
	console.log(`[SENTINEL - INSERT INCIDENT] Execution result : ${result}`);
	if (assertFileExists(INCIDENTS_FILE)) {
		console.log(`[SENTINEL - INSERT INCIDENT] Example file created : ${INCIDENTS_FILE}`);
		const fileContent = fs.readFileSync(INCIDENTS_FILE, {encoding: "utf-8"});
		console.log(`[SENTINEL - INSERT INCIDENT] Example file content : ${fileContent}`);
		if (remove) {
			fs.rmSync(INCIDENTS_FILE);
		}
		return fileContent;
	} else {
		console.error(`[SENTINEL - INSERT INCIDENT] Error in creating example file : ${INCIDENTS_FILE} does not exist`);
		return null;
	}
}