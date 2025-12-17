var app = new Framework7({
  id: 'com.app',
  root: '#app',
  theme: 'md',

  view: {
    pushState: true
  },

  cache: false,
  cacheDuration: 0,

  modalTitle: 'Order',

  panel: {
    swipe: true,
  },

  routes: [
    {
      path: '/home/',
      url: 'index.html',
    },
    {
      path: '/login/',
      url: 'login.html',
    },
    {
      path: '/menu/',
    url: 'menu.html',
    name: 'menu',
    },
    {
      path: '/about/',
    url: 'about.html',
    name: 'about',
    },
    {
    path: '/pedidos/',
    url: 'pedidos.html',
    name: 'pedidos',
  },
    {
    path: '/checkout/',
    url: 'checkout.html',
    name: 'checkout',
  },
  ]
});


