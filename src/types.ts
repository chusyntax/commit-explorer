// Repository type
export interface Repo {
  id: number;
  name: string;
  description: string | null;
}

// Commit
export interface Commit {
  sha: string;
  message: string;
  author: string;
  date: string;
}

// Favourite commit type
export interface FavouriteCommit extends Commit {
  repoName: string;
}
