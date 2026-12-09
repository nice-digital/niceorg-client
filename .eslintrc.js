module.exports = {
	root: true,
	parser: "@babel/eslint-parser",
	plugins: ["react", "prettier", "jest"],
	extends: [
		"eslint:recommended",
		"plugin:react/recommended",
		"plugin:prettier/recommended",
		"plugin:jest/recommended",
		"prettier"
	],
	settings: {
		react: {
			version: "17.0" // react is aliased to preact/compat in webpack.common.js; the installed react 18 is only a peer dependency, so "detect" would lint against the wrong API
		}
	},
	globals: {
		__webpack_public_path__: true
	},
	env: {
		browser: true,
		node: true,
		"jest/globals": true
	},
	parserOptions: {
		ecmaVersion: 2018,
		sourceType: "module",
		babelOptions: {
			configFile: "./babel.config.json"
		}
	}
};
