import CodeEditor from "./components/CodeEditor";
import { useState } from "react";
import axios from "axios";
import { Play, Loader2 } from "lucide-react"; // Loader2 = spinner icon

function App() {
	const [code, setCode] = useState(`// Write your code here
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!";
    return 0;
}`);
	const [input, setInput] = useState("");
	const [response, setResponse] = useState("");
	const [loading, setLoading] = useState(false);

	const runCode = async () => {
		setLoading(true);
		setResponse(""); // clear old output
		try {
			const { data } = await axios.post(
				"http://localhost:5000/generate",
				{
					language: "cpp",
					code,
					input,
				}
			);
			setResponse(
				data.error ||
					data.stdout ||
					data.stderr ||
					"No output generated."
			);
		} catch {
			setResponse("An error occurred while running the code.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-slate-950 text-white font-sans p-6">
			<h1 className="text-4xl font-extrabold text-center mb-8 tracking-tight">
				<span className="text-blue-400">C++</span> Online Code Runner
			</h1>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
				{/* Code Editor */}
				<div className="flex flex-col bg-slate-900 rounded-2xl shadow-lg overflow-hidden border border-slate-700">
					<div className="bg-slate-800 px-4 py-2 border-b border-slate-700 text-sm font-semibold">
						Editor
					</div>
					<div className="flex-1 p-4">
						<CodeEditor code={code} setCode={setCode} />
					</div>
					<button
						onClick={runCode}
						disabled={loading}
						className={`flex items-center justify-center gap-2 px-5 py-3 m-4 rounded-lg font-semibold transition transform shadow-md ${
							loading
								? "bg-gray-600 cursor-not-allowed"
								: "bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95"
						}`}
					>
						{loading ? (
							<>
								<Loader2 size={18} className="animate-spin" />
								Running...
							</>
						) : (
							<>
								<Play size={18} />
								Run Code
							</>
						)}
					</button>
				</div>

				{/* Input & Output */}
				<div className="flex flex-col gap-6">
					<div className="bg-slate-900 rounded-2xl shadow-lg border border-slate-700 p-4">
						<h2 className="text-lg font-semibold mb-3">Output</h2>
						<pre className="bg-black/60 p-4 rounded-lg min-h-[8rem] overflow-x-auto font-mono text-sm text-green-400">
							{loading
								? "Compiling & running..."
								: response ||
								  "Run your code to see output here..."}
						</pre>
					</div>

					<div className="bg-slate-900 rounded-2xl shadow-lg border border-slate-700 p-4">
						<h2 className="text-lg font-semibold mb-3">Input</h2>
						<textarea
							value={input}
							onChange={(e) => setInput(e.target.value)}
							className="w-full h-28 p-3 bg-black/60 text-white rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none font-mono text-sm"
							placeholder="Enter input for your code here..."
						/>
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;
