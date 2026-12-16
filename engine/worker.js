// やねうら王の起動用コード。エンジンとは標準の USI コマンドだけで通信する。
// 単一スレッド版は探索中に stop を受け取れない。中断は呼び出し側が Worker ごと行う。
const ready = YaneuraOu_sse42({ wasmBinary: Uint8Array.from(atob(wasmData), ch => ch.charCodeAt(0)) })
  .then(engine => {
    engine.addMessageListener(line => self.postMessage(line))
    return engine
  })
self.onmessage = async ({ data }) => {
  try {
    const engine = await ready
    engine.postMessage(data)
  } catch {
    self.postMessage('engine-error')
  }
}
