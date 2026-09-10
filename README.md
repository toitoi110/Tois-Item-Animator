
Toi's Item Animator
v1.7.3

---

利用規約・注意事項（必ずお読みください）

1. 二次配布の禁止
   本プラグインデータの二次配布、無断転載、自作発言を固く禁じます。

2. 免責事項
   本プラグインの導入・使用により発生した、いかなる不具合や損害についても、製作者は責任を負いません。
   必ず自己責任においてご使用ください。

3. 改変について
   個人的な用途でのコード改変は自由ですが、改変したものの配布は禁止します。

製作者
toitoi110

---

# 簡単に使い方について

1. Blockbenchプラグインを使用して、モデル・アニメーションを作成して出力

2. minecraft内でアイテムを取得し、item_modelを`名前空間:プレフィックス/アイテムID/アニメーションID`に設定

3. カスタムモデルデータのstrings[0]を、必要なら手のテクスチャパスに設定 (手のモデルの出力に関してはBlockbench内でプラグインの使い方を開いてください)

4. カスタムモデルデータのfloats[1]を、0または1に設定して手のモデルのWide/Slimを設定

5. カスタムモデルデータのfloats[0]を、アニメーションの表示したいフレーム数に連続的に設定してアニメーションを再生

アイテム取得コマンド例:
give @s stick[item_model="myproject:weapon/my_sword/swing",custom_model_data={strings:["default_hand"],floats:[0,0]}]





[English Translation]

---

Terms of Use & Important Notes (Please Read Carefully)

1. Redistribution Prohibited
Redistribution, unauthorized reuploading, or claiming this plugin data as your own work is strictly prohibited.

2. Disclaimer
The developer assumes no responsibility for any issues, damages, or malfunctions caused by installing or using this plugin.
Use this plugin at your own risk.

3. Modifications
You are free to modify the code for personal use. However, redistribution of modified versions is prohibited.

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

# Basic Usage

1. Create and export your model and animations using the Blockbench plugin.

2. Set the item_model component to:
namespace:prefix/item_id/animation_id

3. If necessary, set custom_model_data.strings[0] to the hand texture path.
(For details on exporting the hand model, open the plugin usage guide inside Blockbench.)

4. Set custom_model_data.floats[1] to 0 or 1 to configure the hand model type (Wide/Slim).

5. Set custom_model_data.floats[0] continuously to the desired animation frame number to play the animation.