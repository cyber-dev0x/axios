const { request } = require('./request');

function createInstance(defaultConfig = {}) {
  const instance = (config) => request({ ...defaultConfig, ...config });

  instance.get = (url, config = {}) => request({ ...defaultConfig, ...config, method: 'get', url });
  instance.post = (url, data, config = {}) => request({ ...defaultConfig, ...config, method: 'post', url, data });
  instance.put = (url, data, config = {}) => request({ ...defaultConfig, ...config, method: 'put', url, data });
  instance.delete = (url, config = {}) => request({ ...defaultConfig, ...config, method: 'delete', url });
  instance.create = (config) => createInstance({ ...defaultConfig, ...config });

  return instance;
}

const axios = createInstance();

module.exports = axios;
module.exports.default = axios;
