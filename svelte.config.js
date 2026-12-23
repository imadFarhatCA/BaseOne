import adapter from '@sveltejs/adapter-static';

export default {
  kit: {
    adapter: adapter({ fallback: '404.html' }),
    prerender: {
      origin: 'https://www.baseone.it'
    }
  }
};
