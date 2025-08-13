import { exec } from "child_process";
import fs from "fs";
import path from "path";

const outputPath = path.join(process.cwd(), "output");

if (!fs.existsSync(outputPath)) {
	fs.mkdirSync(outputPath, { recursive: true });
}

const executeCpp = async (filePath, inputFilePath) => {
	const jobId = path.basename(filePath, ".cpp");
	const outPath = path.join(outputPath, `${jobId}.out`);
	console.log(outPath);

	// Here we did not use ./ because we are giving the absolute path to the file not the relative path
	const command = `g++ ${filePath} -o ${outPath} && ${outPath} < ${inputFilePath}`;

	return new Promise((resolve, reject) => {
		exec(command, (error, stdout, stderr) => {
			if (error) {
				return reject({
					type: "execution_error",
					message: stderr || error.message,
				});
			}

			resolve({
				stdout: stdout.trim(),
				stderr: stderr.trim(),
			});
		});
	});
};

export { executeCpp };
