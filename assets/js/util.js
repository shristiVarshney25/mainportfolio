function parseQueryString(queryString) {
  const params = {};
  const queries = queryString.substring(queryString.indexOf('?') + 1).split('&');
  for (let i = 0; i < queries.length; i++) {
    const pair = queries[i].split('=');
    const key = decodeURIComponent(pair[0]);
    if (key) {
      params[key] = decodeURIComponent(pair[1] || '');
    }
  }
  return params;
}

module.exports = parseQueryString;
