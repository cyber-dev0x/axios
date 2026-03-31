const axios = require('../src/index');

describe('Axios scaffold', () => {
  it('exports axios instance functions', () => {
    expect(typeof axios).toBe('function');
    expect(typeof axios.get).toBe('function');
    expect(typeof axios.post).toBe('function');
    expect(typeof axios.create).toBe('function');
  });

  it('creates a new instance with custom defaults', () => {
    const instance = axios.create({ baseURL: 'https://example.com' });
    expect(typeof instance.get).toBe('function');
    expect(instance).not.toBe(axios);
  });
});
