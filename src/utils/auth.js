import { useRouter } from 'vue-router';

const isAuthenticated = ref(false);
let logoutTimer;

export function useAuth() {
  const router = useRouter();

  // Demo local: defina VITE_DEMO_USER e VITE_DEMO_PASSWORD no .env (nunca commite valores reais).
  const login = (username, password) => {
    const demoUser = import.meta.env.VITE_DEMO_USER;
    const demoPassword = import.meta.env.VITE_DEMO_PASSWORD;
    if (demoUser && demoPassword && username === demoUser && password === demoPassword) {
      isAuthenticated.value = true;
      localStorage.setItem('loginTimestamp', Date.now());
      router.push('/admin');
      return true;
    }
    return false;
  };

  const logout = () => {
    isAuthenticated.value = false;
    localStorage.removeItem('loginTimestamp');
    router.push('/');
  };

  const checkSession = () => {
    const loginTime = localStorage.getItem('loginTimestamp');
    if (loginTime) {
      const fiveMinutes = 5 * 60 * 1000;
      if (Date.now() - loginTime < fiveMinutes) {
        isAuthenticated.value = true;
      } else {
        logout();
      }
    } else {
      isAuthenticated.value = false;
    }
  };

  watch(isAuthenticated, (isLoggedIn) => {
    clearTimeout(logoutTimer);
    if (isLoggedIn) {
      const fiveMinutes = 5 * 60 * 1000;
      logoutTimer = setTimeout(() => {
        console.log("Sessao expirada. Deslogando...");
        logout();
      }, fiveMinutes);
    }
  });

  return {
    isAuthenticated,
    login,
    logout,
    checkSession
  };
}













































