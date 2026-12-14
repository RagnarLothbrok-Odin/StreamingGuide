import { createMDX } from 'fumadocs-mdx/next';

export default createMDX()({
    output: 'export',
    devIndicators: false,
    images: { unoptimized: true },
});
