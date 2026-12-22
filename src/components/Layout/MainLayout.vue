<template>
  <div class="flex h-screen flex-col overflow-hidden bg-white dark:bg-slate-950">
    <SearchModal />
    <PublishModal
      v-if="auth.canEdit"
      :is-open="isPublishModalOpen"
      @close="isPublishModalOpen = false"
    />

    <header
      class="z-40 w-full flex-none border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
    >
      <div class="mx-auto flex h-14 max-w-[1920px] items-center px-4 sm:h-16 sm:px-6 lg:px-8">
        <button
          v-if="!isFullWidthPage"
          type="button"
          aria-label="Open navigation"
          class="-ms-2 me-1 rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
          @click="isSidebarOpen = true"
        >
          <Menu class="h-5 w-5" />
        </button>

        <RouterLink to="/" class="me-4 flex flex-shrink-0 items-center sm:me-8 lg:me-12">
          <div
            class="me-2 flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-br/srgb from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30"
          >
            <LuminaLogo class="h-4 w-4 text-white" />
          </div>
          <span
            class="hidden bg-linear-to-r/srgb from-slate-900 to-slate-600 bg-clip-text text-lg font-bold text-transparent sm:inline-block dark:from-white dark:to-slate-400"
          >
            Lumina
          </span>
        </RouterLink>

        <!-- Desktop nav -->
        <nav class="hidden items-center gap-1 lg:flex">
          <template v-for="rootNode in navigationTree" :key="rootNode.title">
            <RouterLink
              v-if="getResolvedPath(rootNode)"
              :to="`/docs/${getResolvedPath(rootNode)}`"
              class="rounded-md px-3 py-1.5 text-sm font-semibold transition-colors"
              :class="
                activeRoot?.path === rootNode.path
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
              "
            >
              {{ rootNode.title }}
            </RouterLink>
          </template>
        </nav>

        <div class="flex-1"></div>

        <div class="flex items-center gap-1 sm:gap-4">
          <button
            v-if="auth.canEdit && workspace.stagedChanges.length > 0"
            type="button"
            class="bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-500/20 hidden items-center gap-2 rounded-md px-3 py-1.5 text-sm font-semibold transition-all sm:flex"
            @click="isPublishModalOpen = true"
          >
            <Save class="h-4 w-4" />
            Publish ({{ workspace.stagedChanges.length }})
          </button>

          <button
            type="button"
            aria-label="Search documentation"
            class="hover:border-brand-500 group flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2 py-1.5 text-slate-400 transition-all sm:px-3 md:w-56 lg:w-64 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500"
            @click="docs.isSearchOpen = true"
          >
            <Search class="group-hover:text-brand-500 h-4 w-4 shrink-0" />
            <span class="hidden text-sm md:inline">Search...</span>
          </button>

          <div class="flex items-center gap-1 sm:gap-2">
            <div v-if="auth.isReady && auth.user" class="relative">
              <button
                type="button"
                class="text-brand-500 rounded-full p-2 transition-colors hover:bg-slate-100 focus:outline-none dark:hover:bg-slate-800"
                :title="`Logged in as ${auth.user.email}`"
                @click="isProfileMenuOpen = !isProfileMenuOpen"
              >
                <User class="h-5 w-5" />
              </button>

              <template v-if="isProfileMenuOpen">
                <!-- eslint-disable-next-line vuejs-accessibility/click-events-have-key-events, vuejs-accessibility/no-static-element-interactions -- click-away backdrop -->
                <div class="fixed inset-0 z-40" @click="isProfileMenuOpen = false"></div>
                <div
                  class="absolute end-0 z-50 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl dark:border-slate-800 dark:bg-slate-900"
                >
                  <div class="border-b border-slate-100 px-4 py-2 dark:border-slate-800">
                    <div class="flex items-center justify-between gap-2">
                      <p
                        class="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400"
                      >
                        Account
                      </p>
                      <span
                        class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 uppercase dark:bg-slate-800 dark:text-slate-300"
                      >
                        {{ auth.role }}
                      </span>
                    </div>
                    <p class="mt-0.5 truncate text-sm font-medium text-slate-900 dark:text-white">
                      {{ auth.user.email }}
                    </p>
                  </div>
                  <button
                    type="button"
                    class="flex w-full items-center gap-2 px-4 py-2 text-start text-sm text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50"
                    @click="goTo('/profile')"
                  >
                    <User class="h-4 w-4" />
                    Your Profile
                  </button>
                  <button
                    v-if="auth.isAdmin"
                    type="button"
                    class="text-brand-700 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 flex w-full items-center gap-2 px-4 py-2 text-start text-sm font-medium transition-colors"
                    @click="goTo('/admin')"
                  >
                    <Shield class="h-4 w-4" />
                    Admin Panel
                  </button>
                  <div class="my-1 border-t border-slate-100 dark:border-slate-800" />
                  <button
                    type="button"
                    class="block w-full px-4 py-2 text-start text-sm text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                    @click="signOut"
                  >
                    Sign out
                  </button>
                </div>
              </template>
            </div>
            <button
              type="button"
              aria-label="Toggle theme"
              class="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
              @click="toggleTheme"
            >
              <Sun v-if="theme === 'dark'" class="h-5 w-5 text-amber-400" />
              <Moon v-else class="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>

    <div class="relative mx-auto flex min-h-0 w-full max-w-[1920px] flex-1">
      <AppSidebar
        v-if="!isFullWidthPage"
        :is-open="isSidebarOpen"
        :items="activeRoot?.children || []"
        :title="activeRoot?.title"
        :root-path="activeRoot ? getResolvedPath(activeRoot) : undefined"
        :original-root-path="activeRoot?.path"
        @close="isSidebarOpen = false"
      />

      <main class="h-full min-w-0 flex-1 overflow-hidden">
        <RouterView v-slot="{ Component }">
          <ProtectedRoute v-if="route.meta.requiredRole" :required-role="route.meta.requiredRole">
            <component :is="Component" />
          </ProtectedRoute>
          <component :is="Component" v-else />
        </RouterView>
      </main>
    </div>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import { Menu, Moon, Save, Search, Shield, Sun, User } from 'lucide-vue-next';
  import ProtectedRoute from '@/components/Auth/ProtectedRoute.vue';
  import SearchModal from '@/components/Search/SearchModal.vue';
  import LuminaLogo from '@/components/Shared/LuminaLogo.vue';
  import PublishModal from '@/components/Workspace/PublishModal.vue';
  import { useNavigationTree } from '@/composables/useNavigationTree';
  import { useTheme } from '@/composables/useTheme';
  import { useAuthStore } from '@/stores/auth.store';
  import { useDocsStore } from '@/stores/docs.store';
  import { useWorkspaceStore } from '@/stores/workspace.store';
  import { findActiveRoot, getResolvedPath } from '@/utils/navigation';
  import AppFooter from './AppFooter.vue';
  import AppSidebar from './AppSidebar.vue';

  const FULL_WIDTH_PATHS = ['/', '/home', '/profile', '/admin'];

  const auth = useAuthStore();
  const docs = useDocsStore();
  const workspace = useWorkspaceStore();
  const route = useRoute();
  const router = useRouter();
  const navigationTree = useNavigationTree();
  const { theme, toggleTheme } = useTheme();

  const isSidebarOpen = ref(false);
  const isPublishModalOpen = ref(false);
  const isProfileMenuOpen = ref(false);

  const isFullWidthPage = computed(() => FULL_WIDTH_PATHS.includes(route.path));

  const activeRoot = computed(() =>
    findActiveRoot(navigationTree.value, route.path.split('/').pop() || ''),
  );

  const goTo = (path: string) => {
    isProfileMenuOpen.value = false;
    void router.push(path);
  };

  const signOut = () => {
    isProfileMenuOpen.value = false;
    void auth.logout();
    void router.push('/login');
  };
</script>
