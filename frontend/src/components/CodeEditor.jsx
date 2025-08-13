import { Editor } from "@monaco-editor/react";

const CodeEditor = ({ code, setCode }) => {
	return (
		<div className="h-[400px] w-full rounded-lg overflow-hidden shadow-md">
			<Editor
				height="100%"
				defaultLanguage="cpp"
				value={code}
				onChange={(value) => setCode(value)}
				theme="vs-dark"
				options={{
					fontSize: 16,
					minimap: { enabled: false },
					wordWrap: "on",
					scrollbar: { verticalScrollbarSize: 10 },
				}}
			/>
		</div>
	);
};

export default CodeEditor;
