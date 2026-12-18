import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

const appRoot = resolve(__dirname)
const nm = (pkg: string) => resolve(appRoot, 'node_modules', pkg)

export default [
  react(),
  tailwindcss(),
  {
    name: 'even-browser-resolve',
    config() {
      return {
        resolve: {
          alias: {
            'react/jsx-dev-runtime': nm('react/jsx-dev-runtime'),
            'react/jsx-runtime': nm('react/jsx-runtime'),
            'react-dom/client': nm('react-dom/client'),
            'react-dom': nm('react-dom'),
            'react': nm('react'),
            'react-router': nm('react-router'),
            'class-variance-authority': nm('class-variance-authority'),
            'clsx': nm('clsx'),
            'tailwind-merge': nm('tailwind-merge'),
            'upng-js': nm('upng-js'),
          },
        },
      }
    },
    resolveId(source: string) {
      if (source === '@evenrealities/even_hub_sdk') {
        const sdkDir = resolve(appRoot, 'node_modules/@evenrealities/even_hub_sdk')
        return { id: resolve(sdkDir, 'dist/index.js'), external: false }
      }
      if (source === '@jappyjan/even-better-sdk') {
        const betterSdkDir = resolve(appRoot, 'node_modules/@jappyjan/even-better-sdk')
        return { id: resolve(betterSdkDir, 'dist/index.js'), external: false }
      }
      return null
    },
  },
]
