
Toi's Item Animator
v2.0.0

---

## ライセンス

本プラグインは **GNU General Public License v3.0 (GPL-3.0)** のもとで公開されています。詳細は [LICENSE](./LICENSE) を参照してください。

- 利用・改変・GitHub での Fork や Pull Request は自由に行えます。
- 本プラグインまたは改変版を配布する場合は、同じく GPL-3.0 ライセンスを適用し、著作権表示・変更点の明記およびソースコードの公開が必要です。
- 本プラグインの使用により発生した不具合や損害について、製作者は責任を負いません（無保証・自己責任でのご利用となります）。
- ※ 本プラグインを使って出力した Minecraft リソースパックやモデルデータ等の成果物には、本ライセンスは適用されません。

製作者: toitoi110

---

# 簡単に使い方について（Minecraft 26.2 / 26.3 対応）

1. Blockbench でモデルとアニメーションを作成します（最上位グループ `root` と `idle` アニメーションが必須です）

2. メニューの「出力設定」から Item ID / 名前空間 / `pack.mcmeta` などを設定して出力します（モデル統合とファイルサイズの軽量化は自動で行われます）

3. Minecraft 内でアイテムを取得し、`item_model` コンポーネントを `名前空間:アイテム定義パス/アイテムID/アニメーションID`（アイテム定義パス空欄時は `名前空間:アイテムID/アニメーションID`）に設定します

4. `custom_model_data.floats[0]` に再生したいフレーム番号を連続的に設定してアニメーションを再生します

アイテム取得コマンド例:
give @s stick[item_model="myproject:weapon/my_sword/swing",custom_model_data={floats:[0]}]

※ 腕モデル（キューブ腕／26.3 バニラシェーダー腕）、条件式による表示切替、アニメーションブレンディング、3人称・左利き設定、Bezier IK の詳細は Blockbench 上部メニュー「Toi's Item Animator」→「情報・ヘルプ」をご参照ください。




[English Translation]

---

## License

This plugin is licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See [LICENSE](./LICENSE) for the full text.

- You are free to use, modify, fork on GitHub, and submit Pull Requests.
- If you distribute this plugin or a modified version, you must distribute it under GPL-3.0 as well, preserving copyright notices, stating changes, and making the source code available.
- This plugin is provided "as is" without warranty of any kind. The author assumes no responsibility for any issues or damages resulting from its use.
- Note: Output assets created with this plugin (such as Minecraft resource packs, models, and textures) are not covered by GPL-3.0.

Author: toitoi110

---

# Important Notes

- It is recommended to create one extra animation frame and avoid using the final frame.
(When exporting animations, there is a rare issue where only the last frame may fail to apply correctly. The cause is currently under investigation.)

- Attempting to export excessively large models may cause issues with high probability.
It is recommended to adjust the overall scale to approximately 16×16×16 via
Edit (Model Editor) → Transform → Scale,
and then configure display and animation settings.

---

# Basic Usage (Minecraft 26.2 / 26.3)

1. Create your model and animations in Blockbench (a top-level `root` group and an `idle` animation are required).

2. Open "Export Settings", configure Item ID / Namespace / `pack.mcmeta`, and export (model merging and file size optimization run automatically).

3. Set the item's `item_model` component to `namespace:item_path/item_id/animation_id` (or `namespace:item_id/animation_id` if Item Definition Path is empty).

4. Continuously update `custom_model_data.floats[0]` to the target frame index to play the animation.

Example command:
give @s stick[item_model="myproject:weapon/my_sword/swing",custom_model_data={floats:[0]}]

※ For details on arm models (Cube / 26.3 Vanilla Hand Shader), group visibility conditions, animation blending, 3rd-person/offhand export, and Bezier IK, open "Toi's Item Animator" → "Information & Help" inside Blockbench.