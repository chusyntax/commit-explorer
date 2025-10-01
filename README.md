# GitHub Repositories & Commits Viewer

A Vue 3 + TypeScript application to explore GitHub repositories and commits, manage favorite commits, and view detailed commit information. Built with **Pinia** for state management and **Vue Router** for navigation.

## Features ✅

### Home Page

- ✅ Input field for a GitHub username with form validation.
- ✅ Button to fetch user repositories.
- ✅ Navigates to `/repos/:username` upon submission.

### Repo Page

- ✅ Displays a list of public repositories (name & description).
- ✅ "More details" button opens a modal with repository info.
- ✅ Fetches commits for the selected repository (message, author, date).
- ✅ Sort commits by newest/oldest.
- ✅ Mark commits as favorites.
- ✅ Remove commits from favorites.
- ✅ View commit details (files changed, additions, deletions).
- ✅ Pagination for repositories and commits.
- ✅ Favorite commits are persisted in Pinia/localStorage.
- ✅ Handles invalid usernames, empty repository/commit lists.
- ✅ Displays error on API rate limits (403).

### Commit Details Modal

- ✅ Shows commit message, author, date.
- ✅ Lists files changed with `+additions` / `-deletions`.
- ✅ Closes on clicking close button or backdrop.

### State Management (Pinia)

- ✅ Manages repository list, commits, favorite commits.
- ✅ Actions to fetch repositories, commits, commit details.
- ✅ Add/remove favorite commits.
- ✅ Persists favorites using localStorage.

### Routing (Vue Router)

- ✅ `/` - Home page
- ✅ `/repos/:username` - Repo page
- ✅ Programmatic navigation using `router.push`.

### TypeScript & Composition API

- ✅ Fully typed repositories, commits, and favorite commits.
- ✅ Uses Composition API with `ref`, `computed`, `onMounted`.
- ✅ Modular, reusable code.

### Error Handling & Edge Cases

- ✅ Invalid username → displays error.
- ✅ Empty repository or commit list → displays warning.
- ✅ API rate limits → displays error if 403 returned.

## Setup Instructions

### Prerequisites

- Node.js v18+ recommended
- npm or yarn
- GitHub public API access (no token required for public repos)

### Install Dependencies

```bash
npm install
# or
yarn install
```

### Run Dev Server

```bash
npm run dev
# or
yarn dev
```

Open browser at `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
yarn build
```

### Run Tests (Vitest)

```bash
npm run test
# or
yarn test
```

## Usage

1. Go to the Home Page (`/`).
2. Enter a valid GitHub username.
3. Click _Fetch Repositories_ → navigates to `/repos/:username`.
4. Browse repositories with pagination (10 repos per page).
5. Click _More details_ to view commits.
6. Sort commits by newest or oldest.
7. Mark commits as _Favorite_ → appears in the favorites list.
8. Remove favorite commits using the _Remove_ button.
9. View _Commit Details_ to see files changed, additions, and deletions.

## Technical Details

- Vue 3 + TypeScript
- Pinia for state management
- Vue Router for navigation
- Composition API
- Fetch API for GitHub calls
- LocalStorage for persisting favorites
- Pagination implemented for both repos and commits
- Sorting by date implemented
- Error handling for invalid username, empty results, API limits

## GitHub API Endpoints Used

- ✅ Repositories: `https://api.github.com/users/:username/repos`
- ✅ Commits: `https://api.github.com/repos/:username/:repo/commits`
- ✅ Commit details: `https://api.github.com/repos/:username/:repo/commits/:sha`

## Project Checklist

- ✅ Vue 3 + TypeScript setup
- ✅ Pinia store with repositories, commits, favorites
- ✅ Vue Router dynamic routes
- ✅ Home Page username input & validation
- ✅ Repo Page with repository list & pagination
- ✅ Commit listing with sorting & pagination
- ✅ Favorite commits management & persistence
- ✅ Commit details modal with files changed
- ✅ Error handling for invalid username, empty data, rate limiting
- ✅ Fully typed components & store
- ✅ Clean, modular, reusable code
- ✅ Unit tests using Vitest
