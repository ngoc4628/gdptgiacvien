(() => {
  'use strict';

  if (!location.hostname.endsWith('.github.io')) return;

  const key = `gdpt-pages-demo:${location.pathname.replace(/index\.html$/, '')}`;
  const sessionKey = `${key}:session`;
  const samplePhone = '0900000000';
  const samplePassword = 'GDPT-demo-2026';
  const sampleUser = { fullName: 'Đoàn sinh mẫu' };
  const normalizePhone = (phone) => phone.replace(/[\s().-]/g, '').replace(/^\+84/, '0');
  const accountKey = (phone) => `${key}:account:${phone}`;
  const account = (phone) => JSON.parse(localStorage.getItem(accountKey(phone)));
  const respond = (body, ok = true) => ({ ok, json: async () => body });
  const fail = (error) => respond({ error }, false);

  async function passwordHash(password, salt) {
    const input = new TextEncoder().encode(password);
    const material = await crypto.subtle.importKey('raw', input, 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({
      name: 'PBKDF2', salt: new Uint8Array(salt), iterations: 600000, hash: 'SHA-256',
    }, material, 256);
    return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  async function request(action, payload = {}) {
    try {
      if (action === 'logout') {
        sessionStorage.removeItem(sessionKey);
        return respond({});
      }
      if (action === 'me') {
        const phone = sessionStorage.getItem(sessionKey);
        const user = phone === samplePhone ? sampleUser : phone && account(phone)?.user;
        return respond({ authenticated: Boolean(user), user });
      }

      const phone = normalizePhone(payload.phone);
      const password = payload.password;
      if (action === 'register') {
        if (!/^0\d{8,10}$/.test(phone)) return fail('Vui lòng nhập số điện thoại thử hợp lệ.');
        if (payload.fullName.length < 2 || password.length < 8 || password.length > 128) {
          return fail('Vui lòng nhập tên và mật khẩu thử từ 8 đến 128 ký tự.');
        }
        const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
        const hash = await passwordHash(password, salt);
        if (phone === samplePhone || account(phone)) return fail('Số điện thoại này đã được đăng ký.');
        localStorage.setItem(accountKey(phone), JSON.stringify({ user: { fullName: payload.fullName }, salt, hash }));
      } else {
        const record = account(phone);
        const valid = phone === samplePhone
          ? password === samplePassword
          : record && await passwordHash(password, record.salt) === record.hash;
        if (!valid) return fail('Số điện thoại hoặc mật khẩu chưa đúng.');
      }
      sessionStorage.setItem(sessionKey, phone);
      return respond({});
    } catch {
      return fail('Không thể dùng bộ nhớ trình duyệt. Hãy mở trang qua HTTPS và cho phép lưu dữ liệu trang web.');
    }
  }

  window.gdptPagesAuth = { request };
})();
