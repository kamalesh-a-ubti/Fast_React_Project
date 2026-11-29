# Repository development guidelines

## Project layout

- `Frontend` contains the Next.js App Router application, TypeScript components,
  shared UI primitives, and API routes that proxy requests to FastAPI.
- `Backend/app` contains FastAPI endpoints, Pydantic schemas, SQLAlchemy models,
  and CRUD helpers. `Backend/tests` contains database-independent schema tests.

## Coding standards

- Keep changes small and focused. Preserve unrelated work and avoid dependency
  upgrades or API contract changes unless the task requires them.
- Match the surrounding formatting and naming. Use typed props and existing
  helpers; do not introduce `any` or duplicate shared UI components.
- Use existing React Hook Form, Zod, Radix UI, and Sonner patterns in the
  frontend. Keep browser-only APIs in client components.
- Give interactive controls accessible names, preserve keyboard operation, and
  expose state using appropriate native or ARIA attributes.
- Validate API input with Pydantic and keep validation consistent with database
  constraints. Preserve user-scoped authorization and partial-update semantics.
- Surface failures through existing logging and user notifications. Never
  silently report success after a failed request.
- Never commit credentials, tokens, environment files, or local build output.

## Development and verification

- Inspect Git status before starting; work on the requested branch and stage
  only files belonging to the task.
- Use the existing dependency setup. Keep the chosen package manager's lockfile
  consistent when intentionally changing dependencies.
- From `Frontend`, run `npx tsc --noEmit`, targeted `npx eslint <changed-files>`,
  and `npm run build` for frontend changes. The current `npm run lint` script
  uses `next lint`; invoke ESLint directly for this Next.js application.
- From `Backend`, run `python -m unittest discover -s tests -v` for backend
  schema changes. Add focused regression cases for new or fixed behavior.
- For UI changes, verify the relevant controls in a browser, including keyboard
  use and accessible names/state. Report mocked services and any untested paths.
- Update the relevant README with behavior and manual verification steps.
- Review the complete task diff before committing. Report checks, limitations,
  the commit message, and push commands; do not push without a request.
