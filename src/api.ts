import type { Repo, Commit } from "./types";

// Fetch repositories for a username
export async function fetchRepos(username: string): Promise<Repo[]> {
  const res = await fetch(`https://api.github.com/users/${username}/repos`);
  if (!res.ok) {
    throw new Error(`Failed to fetch repos for ${username}: ${res.status}`);
  }
  const data = await res.json();
  return data.map((r: any) => ({
    id: r.id,
    name: r.name,
    description: r.description,
  })) as Repo[];
}

// Fetch commits for a repository (paginated)
export async function fetchCommits(
  username: string,
  repoName: string,
  perPage = 10,
  page = 1
): Promise<Commit[]> {
  const res = await fetch(
    `https://api.github.com/repos/${username}/${repoName}/commits?per_page=${perPage}&page=${page}`
  );
  if (!res.ok) {
    throw new Error(`Failed to fetch commits for ${repoName}: ${res.status}`);
  }
  const data = await res.json();
  return data.map((c: any) => ({
    sha: c.sha,
    message: c.commit.message,
    author: c.commit.author.name,
    date: c.commit.author.date,
  })) as Commit[];
}
