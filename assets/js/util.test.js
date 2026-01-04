const parseQueryString = require('./util.js');

describe('parseQueryString', () => {
  test('should return an empty object for an empty query string', () => {
    expect(parseQueryString('')).toEqual({});
  });

  test('should parse a single parameter', () => {
    expect(parseQueryString('?foo=bar')).toEqual({ foo: 'bar' });
  });

  test('should parse multiple parameters', () => {
    expect(parseQueryString('?foo=bar&baz=qux')).toEqual({ foo: 'bar', baz: 'qux' });
  });

  test('should handle a parameter with no value', () => {
    expect(parseQueryString('?foo=')).toEqual({ foo: '' });
  });

  test('should handle a parameter with no equals sign', () => {
    expect(parseQueryString('?foo')).toEqual({ foo: '' });
  });

  test('should handle special characters', () => {
    expect(parseQueryString('?a=%20&b=%26')).toEqual({ a: ' ', b: '&' });
  });
});
