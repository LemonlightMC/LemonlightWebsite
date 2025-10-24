export default [
	{
		ignores: ["node_modules/**", "dist/**", "build/**", ".vite/**", ".cache/**", "public/**", "*.min.js"]
	},
	{
		files: ["**/*.js", "**/*.jsx", "**/*.ts", "**/*.tsx"],
		languageOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
			parserOptions: {
				ecmaFeatures: { jsx: true }
			}
		},
		settings: { react: { version: "detect" } },
		plugins: { react: {} },
		rules: {
			"react/react-in-jsx-scope": "off",
			"no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
			"no-console": "warn"
		}
	}
];
