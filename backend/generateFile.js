import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

const filePath = path.join(process.cwd(), "codes");
const inputFilePath = path.join(process.cwd(), "inputs");

// Ensure the directory exists or create it if it doesn't
if (!fs.existsSync(filePath)) {
	fs.mkdirSync(filePath, { recursive: true });
}

if (!fs.existsSync(inputFilePath)) {
	fs.mkdirSync(inputFilePath, { recursive: true });
}

const generateFile = (format, content) => {
	const jobId = uuidv4();
	const fileName = `${jobId}.${format}`;
	const fullPath = path.join(filePath, fileName);
	fs.writeFileSync(fullPath, content);
	return fullPath;
};

const generateInputFile = (format = "txt", content) => {
	const jobId = uuidv4();
	const fileName = `${jobId}.input.${format}`;
	const fullInputPath = path.join(inputFilePath, fileName);
	fs.writeFileSync(fullInputPath, content);
	return fullInputPath;
};

export { generateFile, generateInputFile };
