import { generateFile, generateInputFile } from "./generateFile.js";
import { executeCpp } from "./executeCpp.js";
import express from "express";
import cors from "cors";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.post("/generate", async (req, res) => {
	const { language = "cpp", code, input } = req.body;
	if (code === undefined) {
		return res.status(400).json({ error: "Code is required" });
	}

	if (input === undefined) {
		return res.status(400).json({ error: "Input is required" });
	}

	try {
		const filePath = await generateFile(language, code);
		const inputFilePath = await generateInputFile("txt", input);
		const result = await executeCpp(filePath, inputFilePath);
		return res.json(result);
	} catch (error) {
		if (error.type === "execution_error") {
			return res.status(500).json({ error: error.message });
		}
		return res.status(500).json({ error: "An unexpected error occurred" });
	}
});

app.listen(5000, () => {
	console.log("Server is running on http://localhost:5000");
});
