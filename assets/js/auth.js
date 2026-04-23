class AuthSystem {
  constructor() {
    this.SESSION = 'gt_session';
    this.USERS   = 'gt_users';
  }

  async seedUsers() {
    if (localStorage.getItem('gt_seeded')) return;
    try {
      const data = await fetch( window.location.pathname.includes('/pages/') ? '../data/users.json' : 'data/users.json' ).then(r => r.json());
      localStorage.setItem(this.USERS, JSON.stringify(data));
      localStorage.setItem('gt_seeded', '1');
    } catch(e) {}
  }

  getUsers() {
    try { return JSON.parse(localStorage.getItem(this.USERS)) || []; }
    catch { return []; }
  }

  saveUsers(list) {
    localStorage.setItem(this.USERS, JSON.stringify(list));
  }

  getSession() {
    try {
      return JSON.parse(localStorage.getItem(this.SESSION))
          || JSON.parse(sessionStorage.getItem(this.SESSION));
    } catch { return null; }
  }

  getCurrentUser() {
    const s = this.getSession();
    return s ? (this.getUsers().find(u => u.id === s.userId) || null) : null;
  }

  isLoggedIn() {
    return !!this.getCurrentUser();
  }

  login(email, password, remember) {
    const user = this.getUsers().find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return false;
    const store = remember ? localStorage : sessionStorage;
    store.setItem(this.SESSION, JSON.stringify({ userId: user.id }));
    if (!remember) localStorage.removeItem(this.SESSION);
    return true;
  }

  register(data) {
    const users = this.getUsers();
    if (users.find(u => u.email.toLowerCase() === data.email.toLowerCase())) return false;
    users.push({
      id:               'u_' + Date.now(),
      firstName:        data.firstName,
      lastName:         data.lastName,
      email:            data.email,
      phone:            data.phone || '',
      password:         data.password,
      bookings:         [],
      favorites:        [],
      countriesVisited: 0,
      reviews:          0
    });
    this.saveUsers(users);
    return true;
  }

  updateUser(updated) {
    const users = this.getUsers();
    const i = users.findIndex(u => u.id === updated.id);
    if (i !== -1) { users[i] = updated; this.saveUsers(users); }
  }

  logout() {
    localStorage.removeItem(this.SESSION);
    sessionStorage.removeItem(this.SESSION);
  }

  toggleFavorite(tourId) {
    const user = this.getCurrentUser();
    if (!user) return false;
    const favs = user.favorites || [];
    const idx  = favs.indexOf(tourId);
    if (idx === -1) favs.push(tourId);
    else favs.splice(idx, 1);
    user.favorites = favs;
    this.updateUser(user);
    return idx === -1;
  }
}
