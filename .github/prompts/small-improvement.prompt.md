---
description: Implement and verify a small, safe improvement in this repository
agent: agent
---

Implement one small enhancement or bug fix suitable for a development lab.
If a branch or improvement was supplied, use it; otherwise ask for the branch
and select a low-risk improvement after inspecting the project.

1. Read the repository instructions and inspect Git status and relevant code.
   Preserve unrelated changes; do not include them in the task commit.
2. Explain the selected improvement and acceptance criteria. Keep existing API
   contracts, authentication, dependencies, and unrelated behavior unchanged.
3. Implement the smallest complete change using existing components and helpers.
   Check accessibility when changing UI controls.
4. Add focused regression coverage where an existing test suite applies and
   document behavior and manual checks in the relevant README.
5. Run targeted lint/type checks, applicable tests, and the application build.
   Verify the actual behavior, not just compilation. Clearly report blockers
   and whether runtime checks used mocks or real services.
6. Review all task files and explain their purpose. If a commit was requested,
   stage only those files and commit on the requested branch.
7. Summarize changes, files, checks, commit message, and manual steps. Show the
   push command, but do not push unless explicitly requested.
