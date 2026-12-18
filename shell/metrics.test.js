// SPDX-FileCopyrightText: Olympus Association
// SPDX-License-Identifier: Unlicense

const assert = require("node:assert/strict");
const {execFileSync, spawnSync} = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const {test} = require("node:test");

const script = path.join(__dirname, "metrics.js");

function project(t, files) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "olympus-metrics-test-"));
    t.after(() => fs.rmSync(root, {recursive: true, force: true}));
    for (const [name, content] of Object.entries(files)) {
        fs.mkdirSync(path.dirname(path.join(root, name)), {recursive: true});
        fs.writeFileSync(path.join(root, name), content);
    }
    return root;
}

function run(root, args, options = {}) {
    return spawnSync(process.execPath, [script, ...args], {
        cwd: root,
        encoding: "utf8",
        ...options,
    });
}

function extractHeroRule(html) {
    const pattern = /^[ \t]*header\.hero[ \t]*\{([^}]*)\}/m;
    const match = pattern.exec(html);
    assert.ok(match, "Report must contain a header.hero style rule");
    return {
        body: match[1],
        rest: html.slice(0, match.index) + "<hero-rule>" + html.slice(match.index + match[0].length),
    };
}

test("normalizes real headers without consuming interfaces, strings, or function types", (t) => {
    const source = [
        // REUSE-IgnoreStart
        "// SPDX-License-Identifier: MIT",
        // REUSE-IgnoreEnd
        "pragma solidity >=0.8.0;",
        "interface IQuote {",
        "    function quote(",
        "        uint256 amount",
        "    ) external view returns (uint256);",
        "    function rate() external view returns (uint256);",
        "}",
        "contract Example {",
        '    string constant TEXT = ".functions[?(@.name == test)]";',
        '    string constant URL = "https://example.org/*text*/";',
        "    function(uint256) external returns (uint256) callback;",
        "    function deposit(",
        "        uint256 amount",
        "    ) external /* header comment */ returns (uint256) {",
        "        // Function body remains intact.",
        "        return amount;",
        "    }",
        "    function read() external pure returns (uint256 out) {",
        "        assembly { out := 1 }",
        "    }",
        "}",
        "",
    ].join("\n");
    const root = project(t, {"src/Example.sol": source});
    const result = run(root, ["src/Example.sol"]);
    assert.equal(result.status, 0, result.stderr);
    // 22 physical lines minus 2 comments and 4 wrapped header lines = 16.
    // The trailing empty array entry terminates line 22; it adds no blank line.
    assert.match(result.stdout, /1 files, 16 nSLOC/, "Each interface header must count once");
    const html = fs.readFileSync(path.join(root, "solidity-metrics.html"), "utf8");
    assert.match(html, /src\/Example\.sol/, "Report must identify the scoped file");
    assert.match(html, /function headers normalized/, "Report must explain its counting method");
    assert.equal(
        fs.readFileSync(path.join(root, "src/Example.sol"), "utf8"),
        source,
        "Source must stay unchanged",
    );
});

test("uses only scope files, deduplicates glob overlap, and applies exclusions", (t) => {
    const source = "pragma solidity >=0.8.0;\ncontract Example {}\n";
    const root = project(t, {
        "src/One.sol": source,
        "src/Two.sol": source,
        "src/Excluded.sol": source,
        "src/Outside.sol": source,
        "scope.txt": "# Audit scope\nsrc/One.sol\nsrc/Two.sol\nsrc/One.sol\n",
    });
    const result = run(root, [
        "--scope",
        "scope.txt",
        "src/{One,Excluded}.sol",
        "--exclude=src/Excluded.sol",
        "--output",
        "audit/report.html",
    ]);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /2 files, 4 nSLOC/, "Scope must contain two unique files");
    const html = fs.readFileSync(path.join(root, "audit/report.html"), "utf8");
    assert.match(html, /src\/One\.sol/);
    assert.match(html, /src\/Two\.sol/);
    assert.doesNotMatch(
        html,
        /src\/(Outside|Excluded)\.sol/,
        "Out-of-scope files must not enter the report",
    );
    assert.match(
        html,
        /header\.hero\s*\{[^}]*background\s*:\s*#808080\s*;/,
        "Multi-file report must apply the gray background to header.hero",
    );
    assert.equal(
        (html.match(/background\s*:\s*#808080/gi) || []).length,
        1,
        "Multi-file report must declare the gray background once",
    );
});

test("styles the report hero header with a gray background", (t) => {
    const source = "pragma solidity >=0.8.0;\ncontract Example {}\n";
    const root = project(t, {"src/Example.sol": source});
    const result = run(root, ["src/Example.sol", "--output", "report.html"]);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /1 files, 2 nSLOC/, "CLI must report the scope count");

    const html = fs.readFileSync(path.join(root, "report.html"), "utf8");
    assert.equal(
        (html.match(/header\.hero\s*\{/g) || []).length,
        1,
        "Report must declare the header.hero rule exactly once",
    );
    const hero = extractHeroRule(html);
    const declarations = hero.body
        .split(";")
        .map((declaration) => declaration.trim())
        .filter(Boolean);
    const gray = declarations.filter((declaration) =>
        /^background\s*:\s*#808080$/i.test(declaration),
    );
    assert.equal(gray.length, 1, "header.hero must declare the literal gray background once");
    assert.doesNotMatch(hero.rest, /#808080/i, "Only header.hero may use the gray background");
    assert.match(
        hero.rest,
        /@media \(prefers-color-scheme: dark\)/,
        "Report must retain the automatic dark theme",
    );
    assert.match(
        hero.rest,
        /html\[data-theme="light"\]/,
        "Report must retain the explicit light theme",
    );
    assert.match(
        hero.rest,
        /html\[data-theme="dark"\]/,
        "Report must retain the explicit dark theme",
    );

    const reference = project(t, {"source/src/Example.sol": source});
    const referenceReport = path.join(reference, "report.html");
    execFileSync(
        "scc",
        [
            "--no-config",
            "--no-gitignore",
            "--no-ignore",
            "--no-scc-ignore",
            "--by-file",
            "--no-cocomo",
            "--report=" + referenceReport,
            "--report-title",
            "Scoped Solidity nSLOC - function headers normalized",
            "--report-skip",
            "cocomo,locomo,hotspots,coupling,authors,timeline,uloc,linelength,card",
            ".",
        ],
        {
            cwd: path.join(reference, "source"),
            encoding: "utf8",
            maxBuffer: 20_000_000,
        },
    );
    const referenceHtml = fs.readFileSync(referenceReport, "utf8");
    assert.equal(
        (referenceHtml.match(/header\.hero\s*\{/g) || []).length,
        1,
        "SCC reference must declare header.hero exactly once",
    );
    const referenceHero = extractHeroRule(referenceHtml);
    const referenceDeclarations = referenceHero.body
        .split(";")
        .map((declaration) => declaration.trim())
        .filter(Boolean);
    assert.deepEqual(
        declarations.filter((declaration) => !/^background\s*:\s*#808080$/i.test(declaration)),
        referenceDeclarations,
        "header.hero must retain the SCC declarations",
    );
    assert.equal(
        hero.rest,
        referenceHero.rest,
        "Report data and remaining style rules must match SCC output",
    );
});

test("rejects invalid scope or syntax without replacing an existing report", (t) => {
    const root = project(t, {
        "src/Good.sol": "pragma solidity >=0.8.0;\ncontract Good {}\n",
        "src/Bad.sol": "contract { broken",
        "solidity-metrics.html": "existing report",
    });
    for (const [args, expected] of [
        [[], /Specify Solidity files/],
        [["src/Missing*.sol"], /No Solidity files match/],
        [["../Outside.sol"], /inside the current directory/],
        [["src/Bad.sol"], /src\/Bad\.sol/],
        [["src/Good.sol", "--output", "src/Good.sol"], /HTML/],
    ]) {
        const result = run(root, args);
        assert.notEqual(result.status, 0, "Invalid input must fail: " + JSON.stringify(args));
        assert.match(result.stderr, expected, "Error must explain the failure");
        assert.equal(
            fs.readFileSync(path.join(root, "solidity-metrics.html"), "utf8"),
            "existing report",
            "Failure must preserve the existing report",
        );
    }
});

test("rejects a report without the hero header without replacing the existing report", (t) => {
    const root = project(t, {
        "src/Example.sol": "pragma solidity >=0.8.0;\ncontract Example {}\n",
        "report.html": "existing report",
    });
    const binDir = path.join(root, "bin");
    fs.mkdirSync(binDir);
    const fakeScc = path.join(binDir, "scc");
    fs.writeFileSync(
        fakeScc,
        [
            "#!" + process.execPath,
            "const fs = require(\"node:fs\");",
            "const args = process.argv.slice(2);",
            "if (args.includes(\"--version\")) {",
            "    console.log(\"scc version 4.1.0\");",
            "    process.exit(0);",
            "}",
            "const reportArg = args.find((arg) => arg.startsWith(\"--report=\"));",
            "if (reportArg) {",
            "    fs.writeFileSync(reportArg.slice(\"--report=\".length), \"<html><body>No hero rule</body></html>\");",
            "    process.exit(0);",
            "}",
            "const files = fs.globSync(\"**/*.sol\").map((file) => ({Location: \"./\" + file}));",
            "console.log(JSON.stringify([{Name: \"Solidity\", Files: files}]));",
            "",
        ].join("\n"),
    );
    fs.chmodSync(fakeScc, 0o755);
    const result = run(root, ["src/Example.sol", "--output", "report.html"], {
        env: {
            ...process.env,
            PATH: binDir + path.delimiter + (process.env.PATH || ""),
        },
    });
    assert.notEqual(result.status, 0, "Missing header.hero rule must fail");
    assert.match(result.stderr, /header\.hero/, "Error must name the missing header.hero rule");
    assert.match(
        result.stderr,
        /does not contain|expected|missing/i,
        "Error must explain that SCC output lacks the expected rule",
    );
    assert.equal(
        fs.readFileSync(path.join(root, "report.html"), "utf8"),
        "existing report",
        "Failure must preserve the existing report",
    );
});
