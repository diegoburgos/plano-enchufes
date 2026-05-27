<!--
  Sync Impact Report
  ==================
  Version change: 1.0.0 → 1.1.0 (principle IV scope amendment)

  Modified principles:
    - IV. Responsive & Accessible → IV. Accessible & Desktop-First
      (removed mobile/tablet viewport requirement; desktop-only 1024px+)

  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ compatible
    - .specify/templates/spec-template.md ✅ compatible
    - .specify/templates/tasks-template.md ✅ compatible
    - .specify/templates/checklist-template.md ✅ compatible
    - .specify/templates/agent-file-template.md ✅ compatible

  Follow-up TODOs: none
-->

# Enchufes Constitution

## Core Principles

### I. User-First Design

Every feature MUST be designed from the user's perspective before
implementation begins. The application exists to help users plan
electrical outlet layouts quickly and intuitively.

- All UI decisions MUST prioritize clarity and ease of use.
- Interactive elements MUST provide immediate visual feedback.
- Navigation MUST be intuitive; users MUST NOT need documentation
  to perform core tasks.
- Error states MUST communicate clearly what went wrong and how to
  recover.

### II. Simplicity & YAGNI

Start with the simplest implementation that delivers value. Do not
build for hypothetical future requirements.

- New features MUST solve a concrete, present need.
- Abstractions MUST NOT be introduced until at least two concrete
  use cases exist.
- Dependencies MUST be justified; prefer built-in platform APIs
  over third-party libraries when feasible.
- Code complexity MUST be justified in the implementation plan if
  it exceeds the straightforward approach.

### III. Browser-Validated (No Unit Tests)

All features are validated through manual browser testing. Unit
tests are explicitly excluded from the development workflow.

- Every user story MUST include browser-based acceptance criteria
  that can be verified manually.
- Features MUST be tested in the browser before being marked as
  complete.
- Validation MUST cover the golden path and documented edge cases.
- Regressions in existing features MUST be checked when modifying
  shared code paths.

### IV. Accessible & Desktop-First

The application MUST target desktop viewports and meet baseline
accessibility standards. Mobile and tablet support is out of scope.

- Layouts MUST target desktop viewports (1024px+ width).
- Interactive elements MUST be keyboard-navigable.
- Color MUST NOT be the sole means of conveying information.
- Text MUST maintain sufficient contrast ratios (WCAG AA minimum).
- Images and icons MUST have descriptive alt text or aria labels.

### V. Clean Separation of Concerns

Frontend presentation and backend logic MUST remain clearly
separated to enable independent development and maintenance.

- UI components MUST NOT contain business logic or direct data
  access.
- Data fetching and state management MUST be isolated from
  rendering logic.
- API contracts MUST be defined before implementation begins.
- Shared types and interfaces MUST live in a dedicated location,
  not duplicated across layers.

## Technology & Development Standards

- The technology stack MUST be chosen during the implementation
  plan phase and documented in `plan.md`.
- All source code MUST follow a consistent formatting standard
  enforced by automated tooling (linter/formatter).
- Environment configuration MUST be externalized; secrets MUST
  NOT appear in source code or version control.
- Dependencies MUST be pinned to specific versions in lock files.

## Quality Assurance Process

- Every feature MUST be verified through manual browser testing
  before completion (per Principle III).
- Code reviews MUST verify compliance with all constitution
  principles before merge.
- Each user story MUST be independently demonstrable in the
  browser.
- Bug fixes MUST include a description of how the fix was
  verified in the browser.

## Governance

This constitution is the highest-authority document for the
Enchufes project. All development decisions, code reviews, and
feature plans MUST comply with its principles.

- **Amendments**: Any change to this constitution MUST be
  documented with a version bump, rationale, and migration plan
  for affected artifacts.
- **Versioning**: This constitution follows semantic versioning.
  MAJOR for principle removals or redefinitions, MINOR for new
  principles or material expansions, PATCH for clarifications
  and wording fixes.
- **Compliance**: All pull requests and code reviews MUST verify
  adherence to these principles. Violations MUST be resolved
  before merge.
- **Runtime Guidance**: Use the generated agent guidance file for
  day-to-day development conventions derived from active feature
  plans.

**Version**: 1.1.0 | **Ratified**: 2026-04-14 | **Last Amended**: 2026-04-14
