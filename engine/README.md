# やねうら王の対応ソースとビルド方法

将棋日和 1.3.0 では [やねうら王](https://github.com/yaneurao/YaneuraOu) の WebAssembly 版を独立した Web Worker で実行し、USI コマンドで対局・検討を行います。エンジンの実行時表示は YaneuraOu NNUE KP256 7.63 32WASM TOURNAMENT です。

- エンジンの利用条件は [GNU General Public License v3](COPYING.txt) です。無保証で提供されます。原著作者、Stockfish および YaneuraOu の開発者による著作権表示・利用条件は対応ソース内の各ファイルに収録しています。
- 評価関数はたややん氏の水匠ぺてぃと（SuishoPetite 20211123）です。[mizar の v7.6.3 配布物](https://github.com/mizar/YaneuraOu/releases/tag/v7.6.3) に統合されたものを使用しています。
- 単一スレッド化とビルド用の変更は [Yuki Lab 版のソース](https://github.com/yuki-keio/shogi/tree/273d154103bde5d96f0f9feb4eb70f6556a37749/yaneuraou_wasm_build) と [usumerican のビルド設定](https://github.com/usumerican/yaneuraou-suisho-petite/tree/4568f76268128a65c5936d15a2188c8f64f71847/script) に由来します。
- 2026年12月16日、[単一スレッド版の JavaScript と WebAssembly](https://github.com/yuki-keio/shogi/tree/273d154103bde5d96f0f9feb4eb70f6556a37749/yaneuraou/sse42) を変更せずに取り込みました。上流のソース入り ZIP は [保存先](https://github.com/kaeru7787-hash/shogi/tree/09d3dc5f6afbde538855afbf0ef8404f7f76cb86/engine/source) から取得しました。

## 再ビルド

1. [上流の全ソースと内蔵評価データ](source/SuishoPetite-YaneuraOu-v7.6.3-wasm.zip) と [単一スレッド版のビルド用ソース一式](source/yaneuraou_wasm_build.zip) をダウンロードします。前者の wasm/source.tar.xz を展開すると source/eval/nnue/embedded_nnue.cpp に評価データが含まれます。
2. 後者を展開して yaneuraou_wasm_build に移動し、Docker が使える Linux で `bash build_wasm.sh` を実行します。Dockerfile は Emscripten 3.1.24 を使い、上流の同名 ZIP を取得してビルドします。ローカルの ZIP を使う場合は Dockerfile 内の curl 行を ZIP の COPY に置き換えてください。Makefile、usi.cpp、wasm_pre.js、source_patches 内の thread.cpp・thread.h が上流への変更です。
3. 出力の yaneuraou/sse42 にある yaneuraou.js と yaneuraou.wasm を使います。将棋日和の単体 HTML には yaneuraou.js、WASM の Base64 を宣言する `const wasmData = "...";`、起動用の worker.js をこの順で改行を挟んで連結し、Worker 用スクリプトとして格納しています。起動用の [worker.js](https://github.com/ohnishi-med/shogi-biyori/blob/main/engine/worker.js) も GPLv3 で提供します。

## SHA-256

| ファイル | ハッシュ |
|---|---|
| SuishoPetite-YaneuraOu-v7.6.3-wasm.zip | 0d0b437121a721b01f26cd254274fb8db3789ede2cd47ba8c871e277adecc1ec |
| yaneuraou.js | 1f1d4f7f92bf89442db69cc95d9be2f76f066bcb5058a9987e6c778052d81741 |
| yaneuraou.wasm | 3bf5dfde3a6b5fead9f9b04e2b8a2f84ea9bc17646d199a31e2cad65fbfeb832 |
| 内蔵評価データ | 39a295d3f160410493b2ca33c13e7c8113358b528956f7a4312cd3fa2cd62038 |
