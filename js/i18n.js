const LANGUAGE_KEY = "n3xn_language";

const resources = {
  en: {
    translation: {
      language: "Language",
      english: "English",
      spanish: "Español",
      settings: "Settings",
      themes: "Themes",
      engine: "Engine",
      monaco: "Monaco",
      codemirror: "CodeMirror",
      compress: "Compress",
      minecraft: "Minecraft",
      cloaker: "Cloaker",
      connectors: "Connectors",
      explorer: "Explorer",
      vfs: "VFS",
      login: {
        optionalInstall: "Optional: install n3xn as an app for a dedicated window where your browser supports it. Installation does not change device-management or browser security controls.",
        subtitle: "Encrypted Virtual Filesystem — Local Only",
        install: "Install / Add to ChromeOS",
        savePasswords: "Allow this device to save passwords",
        passwordNote: "Off by default. When enabled, Chrome / Google Password Manager may offer to save n3xn credentials.",
        account: "Account",
        chooseAccount: "Choose or enter username",
        password: "Password",
        enterPassword: "Enter password",
        signIn: "Sign In",
        createAccount: "Create New Account",
        importAccounts: "Import Accounts / Full Export",
        username: "Username",
        chooseUsername: "Choose username",
        strongPassword: "Strong password",
        confirmPassword: "Confirm Password",
        confirm: "Confirm",
        backToSignIn: "Back to Sign In"
      },
      settingsPage: {
        appThemes: "App + editor themes",
        themeDescription: "Themes map CSS variables and Monaco colors.",
        defaultEngine: "Default editor engine",
        monacoAdvanced: "Monaco — advanced",
        applyMonaco: "Apply Monaco settings",
        resetMonaco: "Reset Monaco defaults",
        cmAdvanced: "CodeMirror 6 — advanced",
        applyCm: "Apply CodeMirror settings",
        resetCm: "Reset CodeMirror defaults",
        filesystem: "Filesystem storage",
        storageDescription: "Encrypted file payloads: OPFS · Account and filesystem metadata: IndexedDB · Account index: LocalStorage.",
        checkingStorage: "Checking local storage support…",
        compression: "Storage compression",
        defaultOff: "Default off.",
        security: "Credential security",
        privacy: "Privacy & device compatibility",
        privacyDescription: "n3xn detects actual browser capabilities and installed-app display mode. It does not disguise the page or bypass browser/device-management controls.",
        checkingCapabilities: "Checking browser capabilities…",
        links: "Links",
        backToVfs: "Back to VFS",
        fontSize: "Font size",
        lineHeight: "Line height",
        tabSize: "Tab size",
        fontFamily: "Font family",
        wordWrap: "Word wrap",
        lineNumbers: "Line numbers",
        fontLigatures: "Font ligatures",
        minimap: "Minimap",
        smoothScrolling: "Smooth scrolling",
        stickyScroll: "Sticky scroll",
        bracketColors: "Bracket pair colorization",
        wheelZoom: "Mouse-wheel zoom",
        lineWrapping: "Line wrapping",
        activeLine: "Highlight active line",
        foldGutter: "Fold gutter",
        autocompletion: "Autocompletion",
        darkTheme: "Dark theme",
        presets: {
          pro: "n3xn Pro",
          compact: "Compact",
          presentation: "Presentation",
          distractionFree: "Distraction-free"
        }
      }
    }
  },
  es: {
    translation: {
      language: "Idioma",
      english: "English",
      spanish: "Español",
      settings: "Configuración",
      themes: "Temas",
      engine: "Motor",
      monaco: "Monaco",
      codemirror: "CodeMirror",
      compress: "Compresión",
      minecraft: "Minecraft",
      cloaker: "Cloaker",
      connectors: "Conectores",
      explorer: "Explorador",
      vfs: "VFS",
      login: {
        optionalInstall: "Opcional: instala n3xn como aplicación para abrirlo en una ventana dedicada cuando tu navegador lo permita. La instalación no modifica los controles de administración ni la seguridad del dispositivo.",
        subtitle: "Sistema de archivos virtual cifrado — Solo local",
        install: "Instalar / Añadir a ChromeOS",
        savePasswords: "Permitir que este dispositivo guarde contraseñas",
        passwordNote: "Desactivado de forma predeterminada. Si lo activas, Chrome / Google Password Manager podría ofrecer guardar las credenciales de n3xn.",
        account: "Cuenta",
        chooseAccount: "Elige o escribe un nombre de usuario",
        password: "Contraseña",
        enterPassword: "Introduce la contraseña",
        signIn: "Iniciar sesión",
        createAccount: "Crear cuenta nueva",
        importAccounts: "Importar cuentas / Exportación completa",
        username: "Nombre de usuario",
        chooseUsername: "Elige un nombre de usuario",
        strongPassword: "Contraseña segura",
        confirmPassword: "Confirmar contraseña",
        confirm: "Confirmar",
        backToSignIn: "Volver al inicio de sesión"
      },
      settingsPage: {
        appThemes: "Temas de la aplicación y del editor",
        themeDescription: "Los temas configuran las variables CSS y los colores de Monaco.",
        defaultEngine: "Motor de edición predeterminado",
        monacoAdvanced: "Monaco — avanzado",
        applyMonaco: "Aplicar configuración de Monaco",
        resetMonaco: "Restablecer valores de Monaco",
        cmAdvanced: "CodeMirror 6 — avanzado",
        applyCm: "Aplicar configuración de CodeMirror",
        resetCm: "Restablecer valores de CodeMirror",
        filesystem: "Almacenamiento del sistema de archivos",
        storageDescription: "Archivos cifrados: OPFS · Metadatos de cuentas y archivos: IndexedDB · Índice de cuentas: LocalStorage.",
        checkingStorage: "Comprobando compatibilidad del almacenamiento local…",
        compression: "Compresión del almacenamiento",
        defaultOff: "Desactivada de forma predeterminada.",
        security: "Seguridad de credenciales",
        privacy: "Privacidad y compatibilidad del dispositivo",
        privacyDescription: "n3xn detecta las capacidades reales del navegador y el modo de visualización de la aplicación instalada. No disfraza la página ni evita los controles de administración o seguridad del dispositivo.",
        checkingCapabilities: "Comprobando capacidades del navegador…",
        links: "Enlaces",
        backToVfs: "Volver a VFS",
        fontSize: "Tamaño de fuente",
        lineHeight: "Altura de línea",
        tabSize: "Tamaño de tabulación",
        fontFamily: "Familia tipográfica",
        wordWrap: "Ajuste de línea",
        lineNumbers: "Números de línea",
        fontLigatures: "Ligaduras tipográficas",
        minimap: "Minimapa",
        smoothScrolling: "Desplazamiento suave",
        stickyScroll: "Desplazamiento fijo",
        bracketColors: "Colores de pares de corchetes",
        wheelZoom: "Zoom con la rueda del ratón",
        lineWrapping: "Ajuste de línea",
        activeLine: "Resaltar línea activa",
        foldGutter: "Margen de plegado",
        autocompletion: "Autocompletado",
        darkTheme: "Tema oscuro",
        presets: {
          pro: "n3xn Pro",
          compact: "Compacto",
          presentation: "Presentación",
          distractionFree: "Sin distracciones"
        }
      }
    }
  }
};

function savedLanguage() {
  try {
    const value = localStorage.getItem(LANGUAGE_KEY);
    return value === "es" ? "es" : "en";
  } catch (_) {
    return "en";
  }
}

const i18next = globalThis.i18next;

if (!i18next) {
  throw new Error("i18next library did not load before js/i18n.js");
}

export const i18nReady = i18next.init({
  lng: savedLanguage(),
  fallbackLng: "en",
  resources,
  interpolation: { escapeValue: false },
  initImmediate: false
}).then(() => {
  document.documentElement.lang = i18next.language;
});

export function t(key, options) {
  return i18next.t(key, options);
}

export async function changeLanguage(language) {
  const next = language === "es" ? "es" : "en";
  await i18next.changeLanguage(next);
  try {
    localStorage.setItem(LANGUAGE_KEY, next);
  } catch (_) {}
  document.documentElement.lang = next;
  return next;
}

export function mountLanguageSelector(container) {
  if (!container) return null;

  const wrapper = document.createElement("label");
  wrapper.className = "n3xn-language-control";
  wrapper.style.cssText = "display:inline-flex;align-items:center;gap:6px;font-size:12px";

  const caption = document.createElement("span");
  caption.textContent = t("language");

  const select = document.createElement("select");
  select.setAttribute("aria-label", t("language"));
  select.style.cssText = "max-width:130px;padding:5px 8px;border-radius:7px;background:var(--bg, #0b0b14);color:var(--text, #e8e8f0);border:1px solid var(--border, #444)";

  for (const [value, label] of [["en", t("english")], ["es", t("spanish")]]) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
  }

  select.value = i18next.language;
  select.addEventListener("change", () => changeLanguage(select.value));

  wrapper.append(caption, select);
  container.appendChild(wrapper);

  i18next.on("languageChanged", (language) => {
    caption.textContent = t("language");
    select.setAttribute("aria-label", t("language"));
    select.value = language;
  });

  return select;
}
