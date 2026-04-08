# Change: add-initial-security-examples

## Overview

Create an initial, runnable security examples repository structure that maps directly to the Security article series and provides practical demos for backend security topics.

## ADDED Requirements

### Requirement: Repository baseline structure

The repository SHALL provide a clear top-level structure for runnable examples and documentation mapping.

#### Scenario: Initial scaffold exists
- Given a fresh repository
- When setup completes
- Then folders `examples/`, `docs/`, and root-level developer docs exist

### Requirement: Initial runnable examples

The repository SHALL include at least 5 runnable backend security examples with README instructions.

#### Scenario: Example modules are executable
- Given a developer with Node.js installed
- When they follow each example README
- Then they can run the demo and observe expected security behavior

### Requirement: Article-to-example mapping

The repository SHALL include a mapping document from Security articles to example directories.

#### Scenario: Mapping is traceable
- Given a reader from the article series
- When they open `docs/article-mapping.md`
- Then they can find which example corresponds to which article topic

### Requirement: Consistent documentation quality

Each example SHALL include objective, threat model, run steps, expected output, and extension tasks.

#### Scenario: Example README completeness
- Given any example folder
- When reviewing its README
- Then all required sections are present and understandable

## Acceptance Criteria

- [ ] Top-level scaffold created (`examples/`, `docs/`)
- [ ] 5 runnable examples added
- [ ] `docs/article-mapping.md` created
- [ ] Each example has complete README
- [ ] Root README updated with quick start
