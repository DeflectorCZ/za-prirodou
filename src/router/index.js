import { createRouter, createWebHistory } from 'vue-router/auto'
import { routes } from 'vue-router/auto-routes'

// Nová stránka začíná nahoře, tlačítko Zpět vrátí na místo, odkud člověk odešel.
// Stránky se v App.vue střídají s přechodem, proto se při návratu čeká, až stará zmizí
// a nová bude dost vysoká. Nejdéle 2 vteřiny.
async function scrollBehavior (to, from, savedPosition) {
  if (!savedPosition) return { top: 0 }

  const oldPage = document.querySelector('.content-container > div')
  const isReady = () =>
    !oldPage?.isConnected &&
    document.documentElement.scrollHeight >= savedPosition.top + window.innerHeight

  for (let waited = 0; waited < 2000 && !isReady(); waited += 50) {
    await new Promise(resolve => setTimeout(resolve, 50))
  }
  return savedPosition
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior,
})

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  const msg = err && typeof err === 'object' && 'message' in err ? String(err.message) : ''

  if (msg.includes('Failed to fetch dynamically imported module')) {
    if (!localStorage.getItem('vuetify:dynamic-reload')) {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    } else {
      console.error('Dynamic import error, reloading page did not fix it', err)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})

export default router