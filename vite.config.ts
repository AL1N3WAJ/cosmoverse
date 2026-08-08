import { defineConfig } from 'vite';
import glsl from 'vite-plugin-glsl';

export default defineConfig({
  plugins: [
    glsl({
      include: ['**/*.vert', '**/*.frag', '**/*.glsl'],
      warnDuplicatedImports: true,
      defaultExtension: 'glsl',
      compress: false,
    }),
  ],
  resolve: {
    alias: {
      '@engine':     `${import.meta.dirname}/src/engine`,
      '@entities':   `${import.meta.dirname}/src/entities`,
      '@shaders':    `${import.meta.dirname}/src/shaders`,
      '@utils':      `${import.meta.dirname}/src/utils`,
      '@data':       `${import.meta.dirname}/src/data`,
      '@components': `${import.meta.dirname}/src/components`,
      '@cosmology':  `${import.meta.dirname}/src/cosmology`,
    },
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules/gsap')) return 'gsap';
        },
      },
    },
  },
  optimizeDeps: {
    include: ['three', 'gsap'],
  },
});
