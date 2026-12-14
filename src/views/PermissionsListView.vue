<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { getPermissions, deletePermission } from '../api/permissions';
import { getServices } from '../api/services';
import { useI18n } from '../i18n';

const router = useRouter();
const route = useRoute();
const { t } = useI18n();
const items = ref([]);
const loading = ref(false);
const error = ref('');

const services = ref([]);
const loadingServices = ref(false);
const servicesError = ref('');
const selectedService = ref(null);

async function load() {
  if (!selectedService.value) {
    items.value = [];
    return;
  }

  loading.value = true;
  error.value = '';
  try {
    const res = await getPermissions({ service_id: selectedService.value });
    items.value = res.data || [];
  } catch (err) {
    error.value = err.response?.data?.error || t('permissions.loadFailed');
    items.value = [];
  } finally {
    loading.value = false;
  }
}

async function remove(id) {
  if (!window.confirm(t('permissions.deleteConfirm'))) return;
  try {
    await deletePermission(id);
    await load();
  } catch (err) {
    error.value = err.response?.data?.error || t('permissions.deleteFailed');
  }
}

async function loadServices() {
  loadingServices.value = true;
  servicesError.value = '';
  try {
    const res = await getServices();
    services.value = res.data || [];
    // prefer service_id from URL query if present, otherwise default to first service
    const qService = route.query.service_id;
    if (qService) {
      selectedService.value = qService;
    } else if (services.value.length) {
      selectedService.value = services.value[0].id;
    }
  } catch (err) {
    servicesError.value = err.response?.data?.error || t('permissions.loadServicesFailed');
    services.value = [];
  } finally {
    loadingServices.value = false;
  }
}

onMounted(async () => {
  await loadServices();
  await load();
});

watch(selectedService, async (newVal) => {
  await load();
  // reflect selection in the URL query (use replace to avoid polluting history)
  const current = route.query.service_id;
  if (newVal && String(current) !== String(newVal)) {
    router.replace({ path: route.path, query: { ...route.query, service_id: newVal } });
  } else if (!newVal && current) {
    const q = { ...route.query };
    delete q.service_id;
    router.replace({ path: route.path, query: q });
  }
});

// keep selectedService in sync with the URL query when navigation changes
watch(
  () => route.query.service_id,
  (newVal) => {
    if (newVal && newVal !== selectedService.value) {
      selectedService.value = newVal;
    }
  }
);
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 960px; margin: 2rem auto; padding: 1rem;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
      <div>
        <h1>{{ $t('permissions.title') }}</h1>
        <p>{{ $t('permissions.intro') }}</p>
      </div>
      <button @click="() => router.push({ path: '/permissions/new', query: selectedService ? { service_id: selectedService } : {} })" style="padding:0.5rem 1rem;">{{ $t('common.create') }}</button>
    </div>

    <section style="margin-top:1rem; border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <div style="display:flex; gap:1rem; align-items:center; margin-bottom:0.75rem;">
        <div>
          <label style="font-weight:600; margin-right:0.5rem;">{{ $t('common.service') }} :</label>
          <span v-if="loadingServices">{{ $t('common.loading') }}</span>
          <span v-else-if="servicesError" style="color:#c00;">{{ servicesError }}</span>
          <select v-else v-model="selectedService" style="padding:0.35rem 0.5rem;">
            <option v-for="s in services" :key="s.id" :value="s.id">{{ s.name || s.id }}</option>
          </select>
        </div>
      </div>

      <p v-if="loading">{{ $t('common.loading') }}</p>
      <p v-else-if="error" style="color: #c00;">{{ error }}</p>
      <table v-else-if="items.length" style="width:100%; border-collapse:collapse;">
        <thead>
          <tr>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.key') }}</th>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.description') }}</th>
            <th style="text-align:right; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="it in items" :key="it.id" style="border-bottom:1px solid #eee;">
            <td style="padding:0.75rem;">{{ it.key }}</td>
            <td style="padding:0.75rem;">{{ it.description || '' }}</td>
            <td style="padding:0.75rem; text-align:right;">
              <button @click="() => remove(it.id)" style="padding:0.4rem 0.75rem; background:#c00; color:#fff; border:none;">{{ $t('common.delete') }}</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else>{{ $t('permissions.noPermissions') }}</p>
    </section>
  </main>
</template>
