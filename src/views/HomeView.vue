<template>
  <div class="row justify-content-center">
    <div class="col-md-8 col-lg-6">
      <div class="card shadow-sm">
        <div class="card-body">
          <h3 class="card-title mb-3">GitHub Commit Explorer</h3>
          <p class="text-muted">
            Enter a GitHub username (e.g., <em>octocat</em>) to browse public
            repositories and commits.
          </p>

          <form @submit.prevent="onSubmit" novalidate>
            <div class="mb-3">
              <label for="username" class="form-label">GitHub Username</label>
              <input
                id="username"
                v-model="username"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': showError }"
                placeholder="e.g., octocat"
                required
              />
              <div class="invalid-feedback">
                Username is required (no spaces).
              </div>
            </div>

            <div class="d-flex gap-2">
              <button class="btn btn-primary" :disabled="!valid">
                Fetch Repositories
              </button>
              <button
                type="button"
                class="btn btn-outline-secondary"
                @click="fillExample"
              >
                Try 'octocat'
              </button>
            </div>
            <div v-if="errorMessage" class="mt-3 alert alert-danger">
              {{ errorMessage }}
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from "vue";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "HomeView",
  setup() {
    const username = ref("");
    const errorMessage = ref("");
    const router = useRouter();

    const valid = computed(() => {
      return username.value.trim().length > 0 && !/\s/.test(username.value);
    });

    const showError = computed(() => username.value !== "" && !valid.value);

    function fillExample() {
      username.value = "octocat";
    }

    function onSubmit() {
      if (!valid.value) {
        errorMessage.value =
          "Please enter a valid GitHub username (no spaces).";
        return;
      }
      errorMessage.value = "";
      // Navigate to Repo page; Repo page will fetch repos using the username.
      router.push({
        name: "repos",
        params: { username: username.value.trim() },
      });
    }

    return { username, valid, onSubmit, errorMessage, fillExample, showError };
  },
});
</script>
