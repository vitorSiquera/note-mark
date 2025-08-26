import { contextBridge } from 'electron'

if (!process.contextIsolated) {
  throw new Error('Context Isolation must be enabled in BrowserWindow')
}

try {
  contextBridge.exposeInMainWorld('context', {
    // Define your custom APIs here
  })
} catch (error) {
  console.error(error)
}
