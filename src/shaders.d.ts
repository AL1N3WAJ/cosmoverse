// Type declarations for GLSL shader files imported via vite-plugin-glsl

declare module '*.vert' {
  const src: string;
  export default src;
}

declare module '*.frag' {
  const src: string;
  export default src;
}

declare module '*.glsl' {
  const src: string;
  export default src;
}
