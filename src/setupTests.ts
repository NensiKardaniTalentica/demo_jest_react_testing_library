import { TextDecoder, TextEncoder } from 'util';
import '@testing-library/jest-dom';

Object.assign(global, { TextDecoder, TextEncoder });

// Polyfill fetch so jest.spyOn(global, 'fetch') works in tests
if (!global.fetch) {
  global.fetch = jest.fn() as jest.Mock;
}
