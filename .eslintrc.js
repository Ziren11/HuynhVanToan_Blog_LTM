module.exports = {
    "env": {
        "browser": true,
        "es2021": true,
        "node": true
    },
    "extends": "eslint:recommended",
    "parserOptions": {
        "ecmaVersion": 12,
        "sourceType": "module"
    },
    "rules": {
        // Disable JSX parsing for this project
        "no-unused-vars": "warn",
        "no-undef": "warn"
    },
    "overrides": [
        {
            "files": ["js/blog.js"],
            "rules": {
                // Disable all rules for blog.js since it contains HTML in template strings
                "no-unused-vars": "off",
                "no-undef": "off",
                "no-unreachable": "off",
                "no-redeclare": "off"
            }
        }
    ]
};
