## ADDED Requirements

### Requirement: Repository baseline structure
The repository SHALL provide a clear top-level structure for runnable examples and documentation mapping.

#### Scenario: Initial scaffold exists
- **GIVEN** a fresh repository checkout
- **WHEN** setup is completed
- **THEN** `examples/` and `docs/` exist with initial content

### Requirement: Initial runnable examples
The repository SHALL include runnable backend security examples with clear execution instructions.

#### Scenario: Example modules are executable
- **GIVEN** Node.js runtime is available
- **WHEN** a developer runs each example `demo.js`
- **THEN** expected security behavior is printed and verifiable

### Requirement: Article-to-example mapping
The repository SHALL provide a mapping from article topics to example modules.

#### Scenario: Mapping is traceable
- **GIVEN** a reader from the Security article series
- **WHEN** they open `docs/article-mapping.md`
- **THEN** they can locate related example paths for core topics

### Requirement: Consistent example documentation
Each example SHALL include objective, threat model, run steps, expected output, and extension tasks.

#### Scenario: Example README completeness
- **GIVEN** any example folder in `examples/`
- **WHEN** README content is reviewed
- **THEN** all required sections are present
