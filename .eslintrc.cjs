module.exports = {
	// ...neue Datei...
	env: {
		browser: true,
		node: true,
		es2021: true
	},
	parserOptions: {
		ecmaVersion: "latest",
		sourceType: "module",
		ecmaFeatures: {
			jsx: true
		}
	},
	settings: {
		react: {
			version: "detect"
		}
	},
	extends: ["eslint:recommended", "plugin:react/recommended", "prettier"],
	plugins: ["react"],
	rules: {
		// React 17+ mit JSX-Transform benötigt kein React in scope
		"react/react-in-jsx-scope": "off",
		// unbenutzte Variablen als Warnung (Argumente mit _ ignorieren)
		"no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
		// console-Aufrufe als Warnung
		"no-console": "warn"
	},
	overrides: [
		{
			files: ["**/*.ts", "**/*.tsx"],
			parserOptions: { ecmaFeatures: { jsx: true } }
			// TypeScript-spezifische Konfiguration kann hier ergänzt werden, falls TS hinzugefügt wird.
		}
	]
};
