<template>
  <div class="container mt-3">
    <h2>Repositories for {{ username }}</h2>

    <!-- Loading / Error -->
    <div v-if="loading" class="alert alert-info mt-2">
      Loading repositories...
    </div>
    <div v-if="error" class="alert alert-danger mt-2">{{ error }}</div>

    <!-- Repo Pagination -->
    <div class="d-flex justify-content-between mt-2" v-if="repos.length">
      <button
        class="btn btn-secondary"
        :disabled="repoStore.repoPage === 1"
        @click="prevRepoPage"
      >
        Previous
      </button>
      <span>Page {{ repoStore.repoPage }}</span>
      <button
        class="btn btn-secondary"
        :disabled="repos.length < repoStore.repoPerPage"
        @click="nextRepoPage"
      >
        Next
      </button>
    </div>

    <!-- Repo List -->
    <ul class="list-group mt-2" v-if="repos.length">
      <li
        v-for="repo in repos"
        :key="repo.id"
        class="list-group-item d-flex justify-content-between align-items-center"
      >
        <div>
          <strong>{{ repo.name }}</strong>
          <p class="mb-0 text-muted">
            {{ repo.description || "No description" }}
          </p>
        </div>
        <button class="btn btn-primary btn-sm" @click="openRepoModal(repo)">
          More details
        </button>
      </li>
    </ul>

    <div v-else-if="!loading" class="alert alert-warning mt-2">
      No repositories found.
    </div>

    <!-- Repo Modal -->
    <div v-if="modalVisible">
      <div class="modal-backdrop fade show" @click="closeModal"></div>
      <div class="modal fade show" style="display: block; z-index: 1050">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">{{ selectedRepo?.name }}</h5>
              <button
                type="button"
                class="btn-close"
                @click="closeModal"
              ></button>
            </div>
            <div class="modal-body scrollable-modal-body">
              <!-- Repo Info -->
              <p>{{ selectedRepo?.description || "No description" }}</p>
              <p>⭐ Stars: {{ selectedRepo?.stargazers_count || 0 }}</p>
              <p>🍴 Forks: {{ selectedRepo?.forks_count || 0 }}</p>
              <p>🐛 Issues: {{ selectedRepo?.open_issues_count || 0 }}</p>
              <a
                :href="selectedRepo?.html_url"
                target="_blank"
                class="btn btn-primary mb-3"
              >
                View on GitHub
              </a>

              <!-- Sort commits -->
              <div class="mb-2">
                <label for="sortSelect">Sort commits:</label>
                <select
                  id="sortSelect"
                  v-model="sortOrder"
                  class="form-select w-auto d-inline-block ms-2"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </div>

              <!-- Commits List -->
              <h6>Commits</h6>
              <ul class="list-group mb-2" v-if="commits.length">
                <li
                  v-for="commit in sortedCommits"
                  :key="commit.sha"
                  class="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <strong>{{ commit.message }}</strong>
                    <p class="mb-1 text-muted">
                      {{ commit.author }} - {{ commit.date }}
                    </p>
                  </div>
                  <div>
                    <button
                      class="btn btn-sm btn-info me-1"
                      @click="viewCommitDetails(commit)"
                    >
                      Details
                    </button>
                    <button
                      v-if="!isFavorite(commit)"
                      class="btn btn-sm btn-success"
                      @click="addFavorite(commit)"
                    >
                      Favourite
                    </button>
                  </div>
                </li>
              </ul>
              <div v-else-if="!loading" class="alert alert-warning">
                No commits found for this repo.
              </div>

              <!-- Commit Pagination -->
              <div
                class="d-flex justify-content-between mt-2"
                v-if="commits.length"
              >
                <button
                  class="btn btn-secondary"
                  :disabled="repoStore.commitPage === 1"
                  @click="prevCommitPage"
                >
                  Previous
                </button>
                <span>Page {{ repoStore.commitPage }}</span>
                <button
                  class="btn btn-secondary"
                  :disabled="commits.length < repoStore.commitPerPage"
                  @click="nextCommitPage"
                >
                  Next
                </button>
              </div>

              <!-- Favourite Commits -->
              <h6 class="mt-3">Favourite Commits</h6>
              <ul class="list-group" v-if="favorites.length">
                <li
                  v-for="commit in favorites"
                  :key="commit.sha"
                  class="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <strong>{{ commit.message }}</strong>
                    <p class="mb-0 text-muted">
                      {{ commit.author }} - {{ commit.date }}
                    </p>
                  </div>
                  <button
                    class="btn btn-sm btn-danger"
                    @click="removeFavorite(commit.sha)"
                  >
                    Remove
                  </button>
                </li>
              </ul>
              <div v-else class="text-muted">No favourites yet.</div>

              <!-- Commit Details Modal -->
              <div v-if="detailsVisible">
                <div
                  class="modal-backdrop fade show"
                  @click="closeDetails"
                ></div>
                <div
                  class="modal fade show"
                  style="display: block; z-index: 1060"
                >
                  <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                      <div class="modal-header">
                        <h5 class="modal-title">Commit Details</h5>
                        <button
                          type="button"
                          class="btn-close"
                          @click="closeDetails"
                        ></button>
                      </div>
                      <div class="modal-body scrollable-modal-body">
                        <p>
                          <strong>Message:</strong> {{ commitDetails?.message }}
                        </p>
                        <p>
                          <strong>Author:</strong> {{ commitDetails?.author }}
                        </p>
                        <p><strong>Date:</strong> {{ commitDetails?.date }}</p>
                        <div v-if="commitDetails?.files?.length">
                          <h6>Files Changed:</h6>
                          <ul>
                            <li
                              v-for="file in commitDetails.files"
                              :key="file.filename"
                            >
                              {{ file.filename }} - +{{ file.additions }} / -{{
                                file.deletions
                              }}
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div class="modal-footer">
                        <button class="btn btn-secondary" @click="closeDetails">
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="modal-footer">
              <button class="btn btn-secondary" @click="closeModal">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useRepoStore } from "../stores/useRepoStore";
import { storeToRefs } from "pinia";

const route = useRoute();
const username = route.params.username as string;

const repoStore = useRepoStore();
const { repos, commits, favorites, loading, error } = storeToRefs(repoStore);

const selectedRepo = ref<any>(null);
const modalVisible = ref(false);
const sortOrder = ref("newest");
const detailsVisible = ref(false);
const commitDetails = ref<any>(null);

// Sorted commits
const sortedCommits = computed(() =>
  [...commits.value].sort((a, b) =>
    sortOrder.value === "newest"
      ? new Date(b.date).getTime() - new Date(a.date).getTime()
      : new Date(a.date).getTime() - new Date(b.date).getTime()
  )
);

// Open repo modal and fetch commits
const openRepoModal = async (repo: any) => {
  selectedRepo.value = repo;
  modalVisible.value = true;
  await repoStore.loadCommits(username, repo.name, 1);
};

// Close modal
const closeModal = () => {
  modalVisible.value = false;
  selectedRepo.value = null;
  commits.value = [];
};

// Favourites
const addFavorite = (commit: any) => repoStore.addFavorite(commit);
const removeFavorite = (sha: string) => repoStore.removeFavorite(sha);
const isFavorite = (commit: any) =>
  favorites.value.some((f) => f.sha === commit.sha);

// Commit details
const viewCommitDetails = async (commit: any) => {
  commitDetails.value = await repoStore.loadCommitDetails(
    username,
    selectedRepo.value.name,
    commit.sha
  );
  detailsVisible.value = true;
};
const closeDetails = () => {
  detailsVisible.value = false;
  commitDetails.value = null;
};

// Commit pagination
const nextCommitPage = async () => {
  if (!selectedRepo.value) return;
  await repoStore.loadCommits(
    username,
    selectedRepo.value.name,
    repoStore.commitPage + 1
  );
};
const prevCommitPage = async () => {
  if (!selectedRepo.value || repoStore.commitPage === 1) return;
  await repoStore.loadCommits(
    username,
    selectedRepo.value.name,
    repoStore.commitPage - 1
  );
};

// Repo pagination
const nextRepoPage = async () =>
  repoStore.loadRepos(username, repoStore.repoPage + 1);
const prevRepoPage = async () => {
  if (repoStore.repoPage > 1)
    repoStore.loadRepos(username, repoStore.repoPage - 1);
};

// Initial load
onMounted(() => repoStore.loadRepos(username, 1));
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1040;
}
.scrollable-modal-body {
  max-height: 70vh;
  overflow-y: auto;
}
</style>
