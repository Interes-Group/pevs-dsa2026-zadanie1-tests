# PEVŠ DSA 2026 – Automated Tests for Assignment 1 (SENTINEL)

This repository contains an automated test suite for the first assignment of the DSA (Data Structures and Algorithms)
course at PEVŠ. The tests verify the functionality of the `sentinel` console application — a network threat processing
system — using the [`@microsoft/tui-test`](https://github.com/microsoft/tui-test) framework.

## 📋 Prerequisites

- **Node.js**: Version `24.x` is required.
- **npm**: Node Package Manager (used to install dependencies).
- **G++ compiler**: Required to compile the student's C++17 source code.
- **Project Binary**: The tests expect the compiled `sentinel` executable to be located in the `bin/` directory.

## 🚀 Getting Started

1. **Compile the `sentinel` program** (if not already done):

   ```bash
   mkdir -p bin
   g++ -std=c++17 -o bin/sentinel -Wall -Wextra src/main.cpp
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run the tests**:

   ```bash
   npm test
   ```

## 🛠️ Available Scripts

All scripts are defined in `package.json`:

| Script                | Command                             | Description                                                  |
|-----------------------|-------------------------------------|--------------------------------------------------------------|
| `tui:test`            | `npx @microsoft/tui-test`           | Run the full TUI test suite                                  |
| `dir:test`            | `node index.js`                     | Batch-test all student submissions in a directory            |
| `project:test`        | `node src/test-project.js`          | Compile and test a single student project                    |
| `run:test:submission` | `node index.js ../test-submissions` | Test submissions from a specific folder                      |
| `sim:test:submission` | *(with env vars)*                   | Simulate full evaluation with file logging and ZIP archiving |
| `evaluate:students`   | *(with env vars)*                   | Full evaluation run for all student submissions              |

## 📂 Project Structure

```text

├── src/                        # Core testing infrastructure
│   ├── assertions.js           # Custom assertion helpers (text, file, regex)
│   ├── scenario-runner.js      # Test scenario execution engine
│   ├── sentinel-helpers.js     # SENTINEL-specific test helpers
│   ├── test-project.js         # Single-project compile & test runner
│   └── utils.js                # Shared utilities (file I/O, command building, etc.)
├── tests/                      # Individual test files per command
│   ├── print-help.test.js      # Tests for --help output
│   ├── new-command.test.js     # Tests for the `new` command (device creation)
│   ├── list-command.test.js    # Tests for the `list` command (device listing)
│   ├── add-command.test.js     # Tests for the `add` command (incident creation)
│   ├── fix-command.test.js     # Tests for the `fix` command (incident resolution)
│   └── count-command.test.js   # Tests for the `count` command (incident count)
├── index.js                    # Batch runner for multiple student submissions
├── remove-test-results.js      # Utility to clean up generated test result files
├── tui-test.config.js          # TUI test framework configuration
├── ASSIGNMENT.md               # Full assignment specification (in Slovak)
├── TESTS.md                    # Human-readable description of all test scenarios
├── package.json
└── README.md
```

## ✅ What the Tests Cover

The test suite covers all commands of the `sentinel` application as defined in the assignment:

- **`--help`** — Verifies the help output contains the word "Help".
- **`new`** — Device creation: valid input, duplicate IP rejection, missing arguments.
- **`list`** — Device listing: empty list, single device, multiple devices with visible separation.
- **`add`** — Incident creation: valid types, default type (`unknown`), unknown IP rejection, incident counter
  increment.
- **`fix`** — Incident resolution: empty queue, confirming with `Y`, declining with `N`, invalid input re-prompting,
  display of incident and device details.
- **`count`** — Incident queue size: empty queue (`0`), multiple incidents.
- **File persistence** — Verifies that `zariadenia.txt` and `incidenty.txt` are created and correctly updated.

For a full list of scenarios, see [`TESTS.md`](TESTS.md).

## 🔧 Environment Variables

The following environment variables can be used to customize test behaviour:

| Variable              | Default          | Description                                              |
|-----------------------|------------------|----------------------------------------------------------|
| `BIN_OUTPUT`          | `./bin/sentinel` | Path where the compiled binary will be placed            |
| `BIN_DIR`             | `./bin`          | Directory containing the compiled binary                 |
| `TEST_PROJECT_SOURCE` | `src/main.cpp`   | Relative path to the student's source file               |
| `LOG_TO_FILE`         | `false`          | If `true`, test output is also written to a log file     |
| `ZIP_RESULTS`         | `false`          | If `true`, test results are archived into a `.zip` file  |
| `RESULT_DIR`          | `results`        | Directory where per-scenario JSON result files are saved |

## 🔍 Troubleshooting

- **Permission Denied**: If the tests fail to execute the binary, grant execution permissions:
  ```bash
  chmod +x bin/sentinel
  ```
- **Node Version**: Verify your Node.js version with `node -v`. Version `24.x` is required.
- **Snapshots outdated**: If the output format of the program changes intentionally, delete the `tests/__snapshots__/`
  directory and re-run the tests to regenerate snapshots.
- **Compilation errors**: Make sure the student's source file is located at `src/main.cpp` inside the project
  directory and is compilable with `g++ -std=c++17`.

## 📄 License

This project is licensed under the **Apache-2.0** License. See [`LICENSE.txt`](LICENSE.txt) for details.