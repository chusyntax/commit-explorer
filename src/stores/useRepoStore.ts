import { defineStore } from "pinia";
import type { Repo, Commit } from "../types";
import { fetchRepos, fetchCommits } from "../api";

interface RepoState {
  repos: Repo[];
  commits: Commit[];
  favorites: Commit[];
  loading: boolean;
  error: string | null;
  commitPage: number;
  commitPerPage: number;
  repoPage: number;
  repoPerPage: number;
  totalRepos: number; // optional, for disabling next button
}

export const useRepoStore = defineStore("repo", {
  state: (): RepoState => ({
    repos: [],
    commits: [],
    favorites: JSON.parse(localStorage.getItem("favorites") || "[]"),
    loading: false,
    error: null,
    commitPage: 1,
    commitPerPage: 10,
    repoPage: 1,
    repoPerPage: 10,
    totalRepos: 0,
  }),
  actions: {
    async loadRepos(username: string, page = 1) {
      this.loading = true;
      this.error = null;
      this.repoPage = page;
      try {
        const repos = await fetchRepos(username, this.repoPerPage, page);
        this.repos = repos;
        // optional: GitHub API sends 'link' headers for total pages, or just rely on fetched count
        this.totalRepos = repos.length;
      } catch (err: any) {
        this.error = err.message || "Failed to fetch repositories.";
        this.repos = [];
      } finally {
        this.loading = false;
      }
    },

    async loadCommits(username: string, repoName: string, page = 1) {
      this.loading = true;
      this.error = null;
      this.commitPage = page;
      try {
        const commits = await fetchCommits(
          username,
          repoName,
          this.commitPerPage,
          page
        );
        this.commits = commits;
      } catch (err: any) {
        this.error = err.message || "Failed to fetch commits.";
        this.commits = [];
      } finally {
        this.loading = false;
      }
    },

    addFavorite(commit: Commit) {
      if (!this.favorites.find((f) => f.sha === commit.sha)) {
        this.favorites.push(commit);
        localStorage.setItem("favorites", JSON.stringify(this.favorites));
      }
    },

    removeFavorite(sha: string) {
      this.favorites = this.favorites.filter((f) => f.sha !== sha);
      localStorage.setItem("favorites", JSON.stringify(this.favorites));
    },

    async loadCommitDetails(username: string, repoName: string, sha: string) {
      this.loading = true;
      this.error = null;
      try {
        const res = await fetch(
          `https://api.github.com/repos/${username}/${repoName}/commits/${sha}`
        );
        if (!res.ok)
          throw new Error(`Failed to fetch commit details: ${res.status}`);
        const data = await res.json();
        return {
          sha: data.sha,
          message: data.commit.message,
          author: data.commit.author.name,
          date: data.commit.author.date,
          files:
            data.files?.map((f: any) => ({
              filename: f.filename,
              additions: f.additions,
              deletions: f.deletions,
            })) || [],
        } as Commit & {
          files?: { filename: string; additions: number; deletions: number }[];
        };
      } catch (err: any) {
        this.error = err.message || "Failed to fetch commit details.";
        return null;
      } finally {
        this.loading = false;
      }
    },
  },
});
