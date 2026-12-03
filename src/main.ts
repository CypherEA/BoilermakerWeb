import './styles/tokens.css';
import './styles/base.css';
import './styles/effects.css';
import './styles/components.css';

import { parseHashRoute } from './router.ts';
import { initCoffeePlaceholders } from './utils/coffee.ts';
import { getMount } from './utils/dom.ts';
import { renderShell } from './utils/shell.ts';
import { renderBlogView } from './views/blogView.ts';
import { renderContactView } from './views/contactView.ts';
import { renderCyberView } from './views/cyberView.ts';
import { renderGamesView } from './views/gamesView.ts';
import { renderHomeView } from './views/homeView.ts';
import { renderPrivacyView } from './views/privacyView.ts';
import { renderRelatioView } from './views/relatioView.ts';

function renderRoute(): void {
  const route = parseHashRoute(window.location.hash);
  renderShell(route.tab);

  const main = getMount('app-main');
  switch (route.tab) {
    case 'home':
      document.title = 'Boilermaker GRC — Games · Realms · Cyber';
      renderHomeView(main);
      break;
    case 'games':
      document.title = 'Games — Boilermaker GRC';
      renderGamesView(main, route.sub);
      break;
    case 'realms':
      document.title =
        route.sub === 'tiberian'
          ? 'Tiberian Fictionverse — Realms — Boilermaker GRC'
          : 'Realms — Boilermaker GRC';
      renderRelatioView(main, route.sub, route.slug);
      break;
    case 'cyber':
      document.title = 'Cyber — Boilermaker GRC';
      renderCyberView(main);
      break;
    case 'blog':
      document.title = 'Blog — Boilermaker GRC';
      renderBlogView(main, route.slug);
      break;
    case 'contact':
      document.title = 'Contact — Boilermaker GRC';
      renderContactView(main);
      break;
    case 'privacy':
      document.title = 'Privacy Policy — Boilermaker GRC';
      renderPrivacyView(main);
      break;
  }
}

initCoffeePlaceholders();
window.addEventListener('hashchange', renderRoute);
renderRoute();
