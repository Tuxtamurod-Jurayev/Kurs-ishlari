class Router {
  constructor() {
    this.routes = {};
  }

  register(name, handler) {
    this.routes[name] = handler;
  }

  navigate(name, params = {}) {
    const handler = this.routes[name];
    if (!handler) {
      console.warn(`Route not found: ${name}`);
      return;
    }
    handler(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export const router = new Router();
