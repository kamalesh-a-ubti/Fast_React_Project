# 🎨 Next.js Frontend: The Perfect Match for Your [FastAPI Backend](https://github.com/Bradd3rs/full-stack-starter-backend)!

Hey there, awesome developer! 👋 Welcome to this super slick Next.js frontend that pairs perfectly with the FastAPI + PostgreSQL backend. No complicated setup, no headaches - just a beautiful UI that connects to your API in minutes!

## ✨ What's in the Box?

- 🚀 **Next.js 15** - The React framework that makes frontend development a breeze!
- ⚛️ **React 19** - The latest and greatest React goodness
- 🔷 **TypeScript** - Because types are your friends, not enemies
- 🎭 **Tailwind + Radix UI** - Beautiful components without the styling headaches
- 🌗 **Dark Mode** - Because your eyes deserve some love too
- 🔄 **SWR** - Magical data fetching that just works
- 🔌 **API Integration** - Pre-configured to talk to your FastAPI backend

## 🏁 Getting Started in 3... 2... 1...

### 1. Grab the Code & Install Dependencies

```bash
# Clone this beauty
git clone https://github.com/Bradd3rs/full-stack-starter-frontend
cd full-stack-starter-frontend

# Install the goodies
npm install
# or use yarn/pnpm if that's your jam!
```

### 2. Connect to Your Backend (Just One File!)

Create a `.env.local` file with this single line:

```
API_URL=http://localhost:8000/api/v1
```

That's it! This points to your FastAPI backend running on the default port. 🔌

### 3. Fire It Up!

```bash
npm run dev
```

Now open [http://localhost:3000](http://localhost:3000) and marvel at your creation! ✨

## 🤝 Playing Nice with Your FastAPI Backend

This frontend is designed to work seamlessly with the [full-stack-starter-backend](https://github.com/Bradd3rs/full-stack-starter-backend).

For setup instructions and more details, please visit the backend repository. Once you have the backend running, your API will be available at http://localhost:8000.

## 🔄 How the Magic Happens

### Todo API - Ready to Use!

The frontend already knows how to talk to these endpoints:

- `GET /api/v1/todos` - Fetch all your todos
- `POST /api/v1/todos` - Create a new todo
- `GET /api/v1/todos/{todo_id}` - Get a specific todo
- `PUT /api/v1/todos/{todo_id}` - Update a todo
- `DELETE /api/v1/todos/{todo_id}` - Make a todo disappear!
- `POST /api/v1/auth/login` - Validate credentials and return an access token
- `POST /api/v1/auth/register` - Create credentials and return an access token

The app stores the access token in an HTTP-only cookie and scopes tasks per signed-in user.

### Accessible task controls

Task completion checkboxes use the visible task title as their accessible name.
Icon-only delete buttons announce `Delete task: <title>`. The task filters form
a named `Filter tasks` group, and `aria-pressed` identifies the selected filter.
These changes do not alter task requests, filtering, or visible button labels.

Manual verification with at least one active and one completed task:

- Inspect the accessibility tree or use a screen reader: each task checkbox
  announces its title and checked state, and each delete button names its task.
- Tab to a task checkbox and press Space; confirm its checked state changes.
- Tab to All, Active, and Completed and activate each with Enter or Space.
  Confirm only the selected filter is pressed and the visible tasks match it.
- Delete a disposable task and confirm the existing deletion behavior remains.
- Check empty lists and duplicate titles: controls still reference the correct
  task through unique IDs, and filters remain keyboard accessible.

Run `npx eslint components/todo-list.tsx`, `npx tsc --noEmit`, and
`npm run build` from `Frontend` before submitting a UI change.

### Remember Me (branch `gt-dev-1`)

The login page offers a keyboard-accessible **Remember Me** checkbox. It is
unchecked on a first visit. After a successful login with it checked, only the
trimmed username is saved under `rememberedUsername` in this browser's
`localStorage`. On the next login-page visit, the username is filled and the
checkbox is checked. Passwords and tokens are never saved by this feature.

Unchecking immediately removes the stored username without clearing the current
input. A successful login with the option unchecked also removes it. Failed
logins do not save or replace a username. Registration does not display the
option or update the preference. Logout does not remove it.

This is a browser-local convenience, not persistent authentication: the existing
HTTP-only token cookie, expiration, Next.js API routes, and FastAPI backend are
unchanged. Use it only on a trusted device; it does not synchronize across
browsers/devices. Clearing site data removes the preference.

#### Design and validation

- Keep the implementation in `app/login/page.tsx`, using the existing Radix
  checkbox, React Hook Form, Zod, and Sonner notifications.
- Read storage in a client-side effect to avoid server-rendering/hydration
  differences. Disable username entry, submission, and mode changes until that
  initial read finishes.
- Trim usernames and reject blank/whitespace-only values using the existing
  schema. Validate saved values before autofill and discard blank saved values.
- Keep dependencies unchanged and validate login form values inside
  `app/login/page.tsx` using the existing Zod schema before submitting.
- Keep password requirements and login/register request payloads unchanged.
- Catch storage read/write/removal failures locally, log a warning, and show a
  notification. Storage failures never prevent login or registration. If removal
  fails, warn the user to clear site data, particularly on shared devices.
- Show initial storage warnings inline with `role="status"` so they survive
  client mounting. Keep one Sonner toaster in `app/layout.tsx`, rather than
  separate login/todo-list toasters, so write/removal warnings survive client
  navigation after authentication.
- Disable preference and mode changes during submission so a pending login
  cannot save a username after the user opts out.

#### Acceptance criteria and manual verification

Use a test account and disable browser-managed credential autofill when checking
that this feature leaves the password blank.

| Scenario | Expected result |
| --- | --- |
| First visit with no stored preference | Username and password blank; Remember Me unchecked. |
| Valid login with Remember Me checked, then logout/revisit/reload | Username restored, checkbox checked, password not restored by the application. |
| Close and reopen the browser on the same origin | Username restored if site data has not been cleared. |
| Uncheck a restored preference before submitting | Stored username removed immediately; current input stays unchanged; reload does not restore it. |
| Successful login with Remember Me unchecked | No remembered username remains. |
| Successful login with a different username and Remember Me checked | Previous saved username replaced by the new authenticated username. |
| Failed login with a new username and Remember Me checked | Existing stored username unchanged; normal login error shown. |
| Blank or whitespace-only username / blank password | Existing validation messages shown; no login request or saved username. |
| Saved username is blank or whitespace | Value discarded, option unchecked; warning displayed. |
| Storage read blocked | Warning displayed; form remains usable with manual username entry. |
| Storage write/removal blocked | Warning displayed; successful authentication still redirects; removal failure advises clearing site data. |
| Switch to registration and submit | Checkbox hidden; existing registration/confirmation behavior preserved; stored preference unchanged. |
| Keyboard Tab/Space and checkbox label click | Checkbox focusable and toggleable with an accessible Remember Me label. |
| Clear browser site data or use another browser/device | No username supplied by this feature. |
| Inspect login request and storage | Request still contains only username/password; feature stores only username, never password/token. |

Validation commands (from the frontend directory): `npx tsc --noEmit` and
`npx eslint app/login/page.tsx`. Use `npm run build` for a production build.

### 🧙‍♂️ The Code Does the Heavy Lifting

We've already set up the API integration for you! Check out how clean this is:

```typescript
// This is already implemented in the app!
const fetchTodos = async () => {
  const response = await fetch('/api/todos')
  return response.json()
}
```

## 📁 Project Structure - Simple & Clean

```
full-stack-starter-frontend/
├── app/                    # Next.js app directory
│   ├── api/                # API routes (talks to your backend)
│   │   └── todos/          # Todo API endpoints
│   ├── page.tsx            # Main application page
│   └── layout.tsx          # Root layout component
├── components/             # React components
│   ├── ui/                 # UI components
│   └── todo-list.tsx       # Todo list component
├── lib/                    # Utility functions
├── types/                  # TypeScript type definitions
├── .env.local              # Just one environment variable!
└── package.json            # Project dependencies
```

## 🚀 Deployment - As Easy as Development

### Deploy on Vercel in 4 Clicks

1. Push to GitHub/GitLab/BitBucket
2. Import to [Vercel](https://vercel.com/new)
3. Set the `API_URL` environment variable
4. Click "Deploy" 🚀

That's literally it! No complex configuration, no server setup.

## 🎯 Ready to Build Something Amazing?

This frontend is designed to get out of your way so you can focus on building features that matter. The connection to your FastAPI backend just works, letting you focus on creating an awesome user experience.

Happy coding! 🎉

## 🔗 Learn More (If You Really Want To)

- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
