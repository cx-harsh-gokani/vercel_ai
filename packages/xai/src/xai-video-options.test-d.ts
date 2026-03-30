import { describe, expectTypeOf, it } from 'vitest';
import type { XaiVideoModelOptions } from '.';

describe('XaiVideoModelOptions type', () => {
  it('should allow edit mode options', () => {
    const options = {
      videoUrl: 'https://example.com/video.mp4',
      pollIntervalMs: 1000,
    } satisfies XaiVideoModelOptions;

    expectTypeOf(options).toMatchTypeOf<XaiVideoModelOptions>();
  });

  it('should allow extension mode options', () => {
    const options = {
      extensionUrl: 'https://example.com/video.mp4',
      pollTimeoutMs: 1000,
    } satisfies XaiVideoModelOptions;

    expectTypeOf(options).toMatchTypeOf<XaiVideoModelOptions>();
  });

  it('should allow reference-to-video options', () => {
    const options = {
      referenceImageUrls: ['https://example.com/ref.png'],
      resolution: '720p',
    } satisfies XaiVideoModelOptions;

    expectTypeOf(options).toMatchTypeOf<XaiVideoModelOptions>();
  });

  it('should allow generic video options without mode-specific fields', () => {
    const options = {
      pollIntervalMs: 1000,
      resolution: '480p',
    } satisfies XaiVideoModelOptions;

    expectTypeOf(options).toMatchTypeOf<XaiVideoModelOptions>();
  });

  it('should not allow videoUrl and extensionUrl together', () => {
    // @ts-expect-error - videoUrl and extensionUrl are mutually exclusive
    const options: XaiVideoModelOptions = {
      videoUrl: 'https://example.com/video.mp4',
      extensionUrl: 'https://example.com/video.mp4',
    };

    options;
  });

  it('should not allow videoUrl and referenceImageUrls together', () => {
    // @ts-expect-error - videoUrl and referenceImageUrls are mutually exclusive
    const options: XaiVideoModelOptions = {
      videoUrl: 'https://example.com/video.mp4',
      referenceImageUrls: ['https://example.com/ref.png'] as [string],
    };

    options;
  });

  it('should not allow extensionUrl and referenceImageUrls together', () => {
    // @ts-expect-error - extensionUrl and referenceImageUrls are mutually exclusive
    const options: XaiVideoModelOptions = {
      extensionUrl: 'https://example.com/video.mp4',
      referenceImageUrls: ['https://example.com/ref.png'] as [string],
    };

    options;
  });

  it('should not allow empty referenceImageUrls arrays', () => {
    const options: XaiVideoModelOptions = {
      // @ts-expect-error - referenceImageUrls must contain at least one string
      referenceImageUrls: [],
    };

    options;
  });
});
