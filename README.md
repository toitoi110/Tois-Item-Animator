
Toi's Item Animator
v2.0.0

---

利用規約・注意事項（必ずお読みください）

1. 本プラグインデータの二次配布、自作発言を固く禁じます。

2. 本プラグインの導入・使用により発生した、いかなる不具合や損害についても、製作者は責任を負いません。
   必ず自己責任においてご使用ください。

3. 個人的な用途でのコード改変は自由ですが、改変したものの配布は禁止します。

製作者
toitoi110

---

# 簡単に使い方について（Minecraft 26.2 / 26.3 対応）

1. Blockbench でモデルとアニメーションを作成します（最上位グループ `root` と `idle` アニメーションが必須です）

2. メニューの「出力設定」から Item ID / 名前空間 / `pack.mcmeta` などを設定して出力します（剛体最適化と定義圧縮は自動で行われます）

3. Minecraft 内でアイテムを取得し、`item_model` コンポーネントを `名前空間:アイテム定義パス/アイテムID/アニメーションID`（アイテム定義パス空欄時は `名前空間:アイテムID/アニメーションID`）に設定します

4. `custom_model_data.floats[0]` に再生したいフレーム番号を連続的に設定してアニメーションを再生します

アイテム取得コマンド例:
give @s stick[item_model="myproject:weapon/my_sword/swing",custom_model_data={floats:[0]}]

※ 腕モデル（キューブ腕／26.3 バニラシェーダー腕）、条件式による表示切替、アニメーションブレンディング、3人称・左利き設定、Bezier IK の詳細は Blockbench 上部メニュー「Toi's Item Animator」→「情報・ヘルプ」をご参照ください。




[English Translation]

---

Terms of Use and Important Notes (Please Read Carefully)

1. Redistribution of this plugin’s data and claiming it as your own work are strictly prohibited.

2. The creator assumes no responsibility for any malfunctions or damages resulting from the installation or use of this plugin.
   Please use this plugin at your own risk.

3. You are free to modify the code for personal use, but distributing modified versions is prohibited.

Author
toitoi110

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

2. Open "Export Settings", configure Item ID / Namespace / `pack.mcmeta`, and export (rigid-body merging and definition optimization run automatically).

3. Set the item's `item_model` component to `namespace:item_path/item_id/animation_id` (or `namespace:item_id/animation_id` if Item Definition Path is empty).

4. Continuously update `custom_model_data.floats[0]` to the target frame index to play the animation.

Example command:
give @s stick[item_model="myproject:weapon/my_sword/swing",custom_model_data={floats:[0]}]

※ For details on arm models (Cube / 26.3 Vanilla Hand Shader), group visibility conditions, animation blending, 3rd-person/offhand export, and Bezier IK, open "Toi's Item Animator" → "Information & Help" inside Blockbench.