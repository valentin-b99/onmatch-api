import Logo from './extensions/logo.png';
import favicon from './extensions/favicon.ico';

export default {
  config: {
    auth: {
      logo: Logo,
    },
    menu: {
      logo: Logo,
    },
    head: {
      favicon: favicon,
    },
    translations: {
      en: {
        'HomePage.helmet.title': 'OnMatch. Dashboard',
        'app.components.LeftMenu.navbrand.title': 'OnMatch.',
        'app.components.LeftMenu.navbrand.workplace': 'Dashboard',
        'Auth.form.welcome.title': 'OnMatch. Dashboard',
        'Auth.form.welcome.subtitle': 'Log in to a beautiful world',
      },
    },
    tutorials: false,
    notifications: {
      release: false,
    },
  },

  bootstrap() {},
};
