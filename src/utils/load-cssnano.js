import { loadModule } from './load-module'

export function loadCssnano() {
  const cssnano = loadModule('cssnano')
  if (!cssnano) {
    throw new Error(
      'You need to install "cssnano" 5.0.1 or later to use the `minimize` option ' +
      `(in a version that supports Node.js ${process.version})`
    )
  }

  return cssnano
}
