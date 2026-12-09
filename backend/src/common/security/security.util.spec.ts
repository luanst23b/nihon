import {
  isSafeUploadFile,
  sanitizePlainText,
  timingSafeCompare,
} from './security.util';

describe('Security utilities', () => {
  it('compares secrets in constant time accurately', () => {
    expect(timingSafeCompare('secret-123', 'secret-123')).toBe(true);
    expect(timingSafeCompare('secret-123', 'secret-124')).toBe(false);
    expect(timingSafeCompare('short', 'much-longer-secret')).toBe(false);
    expect(timingSafeCompare(undefined, 'secret')).toBe(false);
    expect(timingSafeCompare('', 'secret')).toBe(false);
  });

  it('sanitizes HTML tags from plain text user inputs', () => {
    expect(sanitizePlainText('  <script>alert(1)</script>Minh  ')).toBe(
      'scriptalert(1)/scriptMinh',
    );
    expect(sanitizePlainText('Nguyen Van A')).toBe('Nguyen Van A');
  });

  it('allows only safe image/audio uploads and blocks executable/script formats', () => {
    expect(isSafeUploadFile('.png', 'image/png')).toBe(true);
    expect(isSafeUploadFile('.JPG', 'image/jpeg')).toBe(true);
    expect(isSafeUploadFile('.mp3', 'audio/mpeg')).toBe(true);
    expect(isSafeUploadFile('.html', 'text/html')).toBe(false);
    expect(isSafeUploadFile('.svg', 'image/svg+xml')).toBe(false);
    expect(isSafeUploadFile('.js', 'application/javascript')).toBe(false);
    expect(isSafeUploadFile('.png', 'text/html')).toBe(false);
  });
});
