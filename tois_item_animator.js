// Toi's Item Animator - Blockbench Plugin
// Copyright (C) 2026 toitoi110
// SPDX-License-Identifier: GPL-3.0-only
// Licensed under the GNU General Public License v3.0 (see LICENSE)

(function () {
    'use strict';

    // ============================================
    // 多言語対応（i18n）
    // ============================================

    function getCurrentLang() {
        try {
            const lang = settings?.language?.value || navigator.language || 'en';
            return String(lang).startsWith('ja') ? 'ja' : 'en';
        } catch (e) { return 'en'; }
    }

    const TRANSLATIONS = {
        ja: {
            // ── 設定ダイアログ ──
            'settings.dialog.title'            : "Toi's Item Animator - 出力設定",
            'settings.section.basic'           : '**基本設定**',
            'settings.item_id.label'           : 'Item ID',
            'settings.item_id.desc'            : 'リソースパック内でのアイテム識別子。アイテム定義・モデルファイルの出力フォルダ名に使用されます。（小文字・数字・アンダースコア推奨）',
            'settings.namespace.label'         : '名前空間',
            'settings.namespace.desc'          : 'モデルを出力するリソースパックの名前空間（例: myproject）。',
            'settings.section.paths'           : '**パス設定**',
            'settings.model_path.label'        : 'モデルパス',
            'settings.model_path.desc'         : 'モデルファイルの出力先。assets/名前空間/models/モデルパス/アイテムID/ に出力されます（例: weapon/sword）。',
            'settings.item_path.label'         : 'アイテム定義パス',
            'settings.item_path.desc'          : 'アイテム定義ファイルの出力先。assets/名前空間/items/アイテム定義パス/アイテムID/ に出力されます（items直下に出す場合は空欄）。',
            'settings.section.resourcepack'    : '**リソースパック**',
            'settings.pack_mcmeta.label'       : 'pack.mcmeta',
            'settings.pack_mcmeta.desc'        : '出力先リソースパックの pack.mcmeta を選択してください。\n同階層の assets/ フォルダ配下へ出力されます。',
            'settings.section.export_anims'    : '**エクスポートするアニメーション**',
            'settings.anim_info.note'          : '\n\n※ ダイアログ内のボタンから設定を変更すると即座に反映されます。',
            'settings.open_anim_selector.btn'  : 'アニメーションを選択・設定',
            'settings.section.anim'            : '**アニメーション設定**',
            'settings.fps.label'               : 'FPS',
            'settings.fps.desc'                : 'アニメーションを1秒あたり何フレームに分割して出力するかを指定します。\n高いほど滑らかになりますがファイルサイズが増加します。（推奨: 20～30）',
            'settings.swap.label'              : 'スワップ時の手の振り',
            'settings.swap.desc'               : 'ONにするとアイテム切替時のバニラの手振りアニメーションが再生されます。\nアニメーションを本プラグイン側で完全制御する場合は OFF を推奨します。',
            'settings.section.hand'            : '**腕モデル・バージョン設定**',
            'settings.version.label'           : 'Minecraft Version',
            'settings.version.26_2'            : 'Minecraft 26.2',
            'settings.version.26_3'            : 'Minecraft 26.3',
            'settings.version.desc'            : '出力対象バージョンを選択します。「バニラシェーダー腕」は Minecraft 26.3 専用です。',
            'settings.hand_mode.label'         : '腕モデルの出力',
            'settings.hand_mode.desc'          : 'モデル内の腕グループ（hand/right_hand, left_hand）の出力方式です。\n「なし」: 腕を出力しません。\n「通常のキューブモデル」: 腕キューブをそのまま出力します。\n「バニラシェーダー腕」: player_head とシェーダーを用いてプレイヤー自身のスキン腕を描画します（26.3専用）。',
            'settings.hand_mode.none'          : 'なし（アイテムのみ・デフォルト）',
            'settings.hand_mode.cube'          : '通常のキューブモデル',
            'settings.hand_mode.shader'        : 'バニラシェーダー腕 (26.3専用)',
            'settings.overwrite_shaders.label' : '既存シェーダーを上書き',
            'settings.overwrite_shaders.desc'  : 'バニラシェーダー腕の出力時、既存の shaders/core/entity.fsh・entity.vsh を上書きします。\nOFF（デフォルト）の場合、既存ファイルは保持し不足分のみ生成します。',
            'settings.section.display'         : '**表示設定**',
            'settings.gui_light.label'         : 'GUIライト',
            'settings.gui_light.side'          : 'Side（側面ライティング・デフォルト）',
            'settings.gui_light.front'         : 'Front（正面ライティング）',
            'settings.gui_light.desc'          : 'インベントリやGUI画面でのライティング方式を選択します。',
            'settings.support_lefthand.label'  : '左利き（オフハンド）に対応',
            'settings.support_lefthand.desc'   : 'ONにすると firstperson_lefthand / thirdperson_lefthand を独立ケースとして出力し、左手Display設定を反映します（未設定時は右手設定を左右反転して継承）。\nOFFの場合は右手と共通化してファイルサイズを抑えます。',
            'settings.section.blend'           : '**アニメーションブレンディング**',
            'settings.blend_editor.label'      : 'アニメーションブレンディング',
            'settings.blend_editor.btn'        : 'ブレンド設定を開く',
            'settings.blend_editor.desc'       : '別のアニメーションを custom_model_data.floats に割り当てて加算合成します。\nレイヤー数やフレーム数が増えるとアイテム定義ファイルが大きくなるためご注意ください。',
            'settings.section.advanced'        : '**高度な設定**',
            'settings.speed_mode.label'        : '出力速度',
            'settings.speed_mode.unlimited'    : '無制限（最速）',
            'settings.speed_mode.custom'       : 'カスタム（秒間ファイル数を制限）',
            'settings.speed_mode.desc'         : '大量ファイルの出力時にBlockbenchがフリーズするのを防ぎます。\n動作が重い場合は「カスタム」を選んで秒間ファイル数を下げてください。',
            'settings.files_per_sec.label'     : '1秒間の出力ファイル制限',
            'settings.files_per_sec.desc'      : 'カスタムモード時の1秒あたりの最大出力ファイル数です。（推奨: 500～2000）',
            // ── アニメーション選択ダイアログ ──
            'ase.dialog.title'       : 'エクスポートアニメーション設定',
            'ase.col.name'           : 'アニメーション名',
            'ase.col.export'         : 'エクスポート',
            'ase.col.tp3'            : '3人称再生',
            'ase.btn.all_export'     : '☑ すべて選択',
            'ase.btn.none_export'    : '☐ すべて解除',
            'ase.empty'              : 'アニメーションがありません。Blockbenchでアニメーションを作成してください。',
            'ase.hint.export'        : '✅ <b>エクスポート</b>: アイテム定義を生成するアニメーション',
            'ase.hint.tp3'           : '🎥 <b>3人称再生</b>: 3人称視点でもアニメーションを再生（OFF時は idle フレーム0で静止）',
            'ase.btn.cancel'         : 'キャンセル',
            'ase.btn.save'           : '保存',
            'ase.saved'              : 'アニメーション設定を保存しました',
            // ── ブレンディング設定ダイアログ ──
            'bia.dialog.title'       : 'アニメーションブレンディング設定',
            'bia.col.blend_name'     : 'ブレンドアニメーション',
            'bia.col.floats_index'   : 'floats index',
            'bia.col.apply_to'       : '適用先アニメーション',
            'bia.all_anims'          : '全てのアニメーション (*)',
            'bia.no_anims'           : '（アニメーションがありません）',
            'bia.no_blend'           : 'ブレンド設定がありません。「＋ ブレンドを追加」から追加してください。',
            'bia.no_anim_option'     : '（アニメーションなし）',
            'bia.btn.add'            : '＋ ブレンドを追加',
            'bia.remove.title'       : '削除',
            'bia.hint'               : '選択したアニメーションを指定した custom_model_data.floats インデックスへ割り当て、メインアニメーションに加算合成して同時再生します。',
            'bia.btn.cancel'         : 'キャンセル',
            'bia.btn.save'           : '保存',
            'bia.saved'              : 'アニメーションブレンディング設定を保存しました',
            // ── メニュー・アクション ──
            'action.settings.name'       : '出力設定',
            'action.settings.desc'       : 'エクスポート設定を開く',
            'arm_rig.action.name'        : '腕リグを生成',
            'arm_rig.action.desc'        : 'root配下に腕ダミーキューブ（hand/right_hand, left_hand）を生成',
            'action.bezier_bake.name'    : 'Bake Bezier Curve',
            'action.bezier_bake.desc'    : '選択中のアニメーションにBezier曲線IKをベイク',
            'action.bezier_clear.name'   : 'Clear Bezier Curve',
            'action.bezier_clear.desc'   : 'Bezier曲線IKでベイクしたキーフレームを削除',
            'action.export_results.name' : '出力結果を確認',
            'action.export_results.desc' : '最後にエクスポートしたアニメーション・フレーム数を確認',
            'action.info_help.name'      : '情報・ヘルプ',
            'action.info_help.desc'      : 'プラグインの概要・条件式・各種機能・Bezier IKの使い方を確認',
            'action.export.name'         : '出力',
            'action.export.desc'         : 'アイテムモデルとアニメーションをエクスポート',
            // ── バリデーション ──
            'validate.no_root'                 : '「root」グループが見つかりません。',
            'validate.no_idle'                 : '「idle」アニメーションが見つかりません。',
            // ── 条件式エラー ──
            'cond.err.floats_format'           : '不正なfloats条件: "{token}"（floats.インデックス=値 の形式が必要です）',
            'cond.err.floats_idx'              : '不正なfloatsインデックス: "{idx}"（0以上の整数が必要です）',
            'cond.err.floats_min'              : '不正なfloats範囲の最小値: "{val}"',
            'cond.err.floats_max'              : '不正なfloats範囲の最大値: "{val}"',
            'cond.err.floats_empty_range'      : '不正なfloats範囲: ".."（最小値または最大値が必要です）',
            'cond.err.floats_val'              : '不正なfloats値: "{val}"',
            'cond.err.strings_format'          : '不正なstrings条件: "{token}"（strings.インデックス=値 の形式が必要です）',
            'cond.err.strings_idx'             : '不正なstringsインデックス: "{idx}"（0以上の整数が必要です）',
            'cond.err.strings_empty'           : '不正なstrings値: "{token}"（空の値は指定できません）',
            'cond.err.flags_idx'               : '不正なflagsインデックス: "{idx}"（0以上の整数が必要です）',
            'cond.err.unknown_atom'            : '不正な条件: "{token}"（"floats.", "strings.", または "flags." で始まる必要があります）',
            'cond.err.unexpected_char'         : '予期しない文字 "{ch}"（位置 {pos}）: "[" が必要です',
            'cond.err.no_close_bracket'        : '閉じ括弧 "]" が見つかりません: "{tail}"',
            'cond.err.multiple_blocks'         : '条件は1つの [...] ブロックにまとめてください（OR条件は [[...][...]] 形式）: "{name}"',
            'cond.err.group_prefix'            : 'グループ "{name}": {err}',
            // ── 腕リグ・Bezier IK ──
            'arm_rig.created'                  : 'root配下に腕ダミーキューブ（hand/right_hand, left_hand）を生成しました。',
            'arm_rig.already_exists'           : 'すでに「hand」グループが存在します。上書きして再生成しますか？',
            'arm_rig.overwrite'                : '上書き再生成',
            'bezier.no_anim'                   : 'アニメーションが選択されていません',
            'bezier.baking_title'              : 'Bezier IK ベイク中...',
            'bezier.invalid_group'             : 'ID [{id}] のグループ構成が不正です。\nstart: {start}個 / end: {end}個 / curve: {curve}個\n\n※ startとendはそれぞれ必ず「1つずつ」作成してください。',
            'bezier.overlapping_pivots'        : 'ID [{id}] のcurveグループ内の関節ピボットが全て同じ座標に重なっているため、カーブを計算できません。',
            'bezier.baked_msg'                 : '{count}件のベジェ曲線をベイクしました',
            'bezier.cleared_msg'               : '{count}件のベジェ曲線のキーフレームをクリアしました',
            'bezier.bake_error'                : 'Bezier ベイクエラー: {err}',
            'bezier.clear_error'               : 'Bezier クリアエラー: {err}',
            // ── エクスポート・プログレス・完了 ──
            'export.error.title'               : 'エクスポートエラー',
            'export.error.model_structure'     : 'モデル構造または条件式に問題があります:\n\n',
            'export.error.settings'            : '出力設定が完了していません。「出力設定」から Item ID と pack.mcmeta を設定してください。',
            'export.error.no_anims'            : 'エクスポート対象のアニメーションが選択されていません。',
            'export.error.unsaved_tex.title'   : '未保存のテクスチャ',
            'export.error.unsaved_tex'         : '{count}個の未保存テクスチャがあります。エクスポート前にすべてファイル保存してください。',
            'export.error.no_hand_group'       : 'バニラシェーダー腕が選択されていますが、「hand」グループ配下に「right_hand」または「left_hand」が見つかりません。',
            'export.error.hand_multi_cubes'    : 'バニラシェーダー腕では、各腕グループ（{side}）内のキューブは厳密に1個である必要があります（現在 {count} 個）。',
            'export.error.hand_shader_version' : 'バニラシェーダー腕は Minecraft 26.3 専用です。Minecraft Version で 26.3 を選択してください。',
            'export.prep.title'                : '事前処理中: {item_id}',
            'export.prep.preparing'            : '準備中...',
            'export.prep.anim_processing'      : 'アニメーション "{name}" を準備中...',
            'export.prep.anim_baking'          : '"{name}" をベイク中...',
            'export.prep.trans_calc'           : '"{name}" の座標を計算中...',
            'export.prep.blend_baking'         : '"{name}" 用ブレンド "{blend_id}" をベイク中...',
            'export.prep.tp3_baking'           : '"{name}" の3人称をベイク中...',
            'export.prep.rigid_merge'          : 'モデルを最適化中...',
            'export.prep.anim_count'           : '{current} / {total} アニメーション',
            'export.prep.frame_count'          : 'フレーム {current} / {total}',
            'export.progress.title'            : 'エクスポート中: {item_id}',
            'export.progress.creating_dirs'    : 'フォルダを作成中...',
            'export.progress.generating_defs'  : 'アイテム定義ファイルを生成中...',
            'export.progress.generating_progress': 'アイテム定義を生成中: {name} ({current}/{total})',
            'export.cancelled'                 : 'エクスポートがキャンセルされました',
            'progress.preparing'               : '準備中...',
            'progress.cancel'                  : 'キャンセル',
            'progress.cancelling'              : 'キャンセル中...',
            'export.complete.title'            : 'エクスポート完了',
            'export.complete.title_warnings'   : 'エクスポート完了（警告あり）',
            'export.complete.desc'             : '{count}個のアニメーション（{files}ファイル）をエクスポートしました。',
            'export.complete.frames'           : 'フレーム数:',
            'export.complete.clamp_warnings'   : '{count}件のクランプ警告:',
            'export.complete.console_detail'   : '詳細は開発者ツールコンソール (Ctrl+Shift+I) を確認してください',
            'export.complete.no_clamp_warnings': '（クランプ警告なし）',
            'export.summary.frame_line'        : '• {name}: {frames}フレーム',
            'export.summary.tp3_part'          : ' [3人称: {frames}フレーム]',
            'export.summary.blend_part'        : ' [ブレンド: {count}件]',
            // ── フォーマット・クランプ ──
            'format.title'                     : 'フォーマット情報',
            'format.desc'                      : '* Minecraft 26.2 / 26.3 向けのアニメーション付きアイテム出力に対応\n* モデル統合や JSON の軽量化を自動で実行\n* 3人称・左利き・ブレンド・表示条件・Bezier IK に対応',
            'clamp.warning.downscale'          : 'ダウンスケール補正が限界({max}倍)を超えています: 必要={need}倍',
            'clamp.warning.offset'             : '{axis}軸オフセットが限界(±80)を超えています: {val}',
            // ── 設定インフォ ──
            'settings.anim_info.export'        : 'エクスポート: {exportList}',
            'settings.anim_info.tp3'           : '3人称再生: {tp3List}',
            'settings.anim_info.none'          : '（未設定 — プロジェクト内の全アニメーション）',
            'settings.anim_info.empty'         : 'なし',
            // ── 保存ガード・出力結果・統合ヘルプ ──
            'save.empty_kf.title'              : 'キーフレーム消失の警告',
            'save.empty_kf.msg'                : '以下の定義済みアニメーションにキーフレームが1つも存在しません:\n\n• {anims}\n\n意図しないキーフレーム全削除や保存ミスの可能性があります。確認してください。',
            'results.dialog.title'             : 'エクスポート出力結果',
            'results.empty.title'              : '出力結果を確認',
            'results.empty.msg'                : 'エクスポート履歴が見つかりませんでした。一度モデルをエクスポートしてください。',
            'results.last_time'                : '最終エクスポート日時: {time}',
            'results.unknown_time'             : '不明',
            'results.close'                    : '閉じる',
            'results.frame_unit'               : 'フレーム',
            'results.tp3_tag'                  : ' [3人称: {count}フレーム]',
            'results.blend_tag'                : ' [ブレンド: {names}]',
            'info_help.dialog.title'           : "Toi's Item Animator v2.0.0 - 情報・ヘルプ",
            'info_help.close'                  : '閉じる',
            'info_help.tab.overview'           : '概要・基本',
            'info_help.tab.conditions'         : '条件式',
            'info_help.tab.features'           : '機能・軽量化',
            'info_help.tab.bezier'             : 'Bezier IK',
            'help.fallback_label'              : 'ヘルプ',
        },
        en: {
            // ── Settings dialog ──
            'settings.dialog.title'            : "Toi's Item Animator - Export Settings",
            'settings.section.basic'           : '**Basic Settings**',
            'settings.item_id.label'           : 'Item ID',
            'settings.item_id.desc'            : 'Item identifier inside the resource pack. Used as the subfolder name for item definitions and models (lowercase letters, digits, and underscores recommended).',
            'settings.namespace.label'         : 'Namespace',
            'settings.namespace.desc'          : 'Target resource pack namespace (e.g. myproject).',
            'settings.section.paths'           : '**Path Settings**',
            'settings.model_path.label'        : 'Model Path',
            'settings.model_path.desc'         : 'Output subpath for model files: assets/namespace/models/ModelPath/ItemID/ (e.g. weapon/sword).',
            'settings.item_path.label'         : 'Item Definition Path',
            'settings.item_path.desc'          : 'Output subpath for item definition files: assets/namespace/items/ItemPath/ItemID/ (leave blank to place directly under items/).',
            'settings.section.resourcepack'    : '**Resource Pack**',
            'settings.pack_mcmeta.label'       : 'pack.mcmeta',
            'settings.pack_mcmeta.desc'        : 'Select the pack.mcmeta file of your target resource pack.\nAll exported assets are written under its sibling assets/ folder.',
            'settings.section.export_anims'    : '**Export Animations**',
            'settings.anim_info.note'          : '\n\n※ Changes made in the selector dialog are applied immediately.',
            'settings.open_anim_selector.btn'  : 'Select / Configure Animations',
            'settings.section.anim'            : '**Animation Settings**',
            'settings.fps.label'               : 'FPS',
            'settings.fps.desc'                : 'Frames per second sampled when baking animations.\nHigher values look smoother but increase file size (recommended: 20–30).',
            'settings.swap.label'              : 'Hand Swing on Swap',
            'settings.swap.desc'               : 'When ON, vanilla plays its swap hand-lowering swing animation.\nRecommended OFF when controlling item/hand animation completely via this plugin.',
            'settings.section.hand'            : '**Arm Model & Version Settings**',
            'settings.version.label'           : 'Minecraft Version',
            'settings.version.26_2'            : 'Minecraft 26.2',
            'settings.version.26_3'            : 'Minecraft 26.3',
            'settings.version.desc'            : 'Select the target Minecraft version. Vanilla Hand Shader requires Minecraft 26.3.',
            'settings.hand_mode.label'         : 'Arm Model Export',
            'settings.hand_mode.desc'          : 'How arm dummy groups (hand/right_hand, left_hand) are exported.\n"None": Export item only.\n"Standard Cube Model": Export arm cubes directly.\n"Vanilla Hand Shader": Render the player skin arm using player_head and shaders (26.3 only).',
            'settings.hand_mode.none'          : 'None (Item only, default)',
            'settings.hand_mode.cube'          : 'Standard Cube Model',
            'settings.hand_mode.shader'        : 'Vanilla Hand Shader (26.3 only)',
            'settings.overwrite_shaders.label' : 'Overwrite Existing Shaders',
            'settings.overwrite_shaders.desc'  : 'Overwrites existing shaders/core/entity.fsh and entity.vsh when exporting Vanilla Hand Shader.\nWhen OFF (default), existing files are preserved and only missing ones are created.',
            'settings.section.display'         : '**Display Settings**',
            'settings.gui_light.label'         : 'GUI Light',
            'settings.gui_light.side'          : 'Side (default)',
            'settings.gui_light.front'         : 'Front (uniform lighting)',
            'settings.gui_light.desc'          : 'Lighting direction used in inventory and GUI displays.',
            'settings.support_lefthand.label'  : 'Support Left-Hand (Offhand)',
            'settings.support_lefthand.desc'   : 'When ON, exports firstperson_lefthand and thirdperson_lefthand as separate cases using left-hand Display settings (mirrored from right-hand if unset).\nWhen OFF, shares right-hand transforms to keep files smaller.',
            'settings.section.blend'           : '**Animation Blending**',
            'settings.blend_editor.label'      : 'Animation Blending',
            'settings.blend_editor.btn'        : 'Open Blend Editor',
            'settings.blend_editor.desc'       : 'Additive animation blending driven by custom_model_data.floats indices.\nNote that combining long animations or many layers increases item definition size.',
            'settings.section.advanced'        : '**Advanced Settings**',
            'settings.speed_mode.label'        : 'Export Speed',
            'settings.speed_mode.unlimited'    : 'Unlimited (fastest)',
            'settings.speed_mode.custom'       : 'Custom (limit files/sec)',
            'settings.speed_mode.desc'         : 'Throttles batch file writes to avoid freezing Blockbench during large exports.\nChoose Custom and lower the limit if UI responsiveness drops.',
            'settings.files_per_sec.label'     : 'Max Files per Second',
            'settings.files_per_sec.desc'      : 'Maximum files written per second in Custom mode (recommended: 500–2000).',
            // ── Animation selector dialog ──
            'ase.dialog.title'       : 'Export Animation Settings',
            'ase.col.name'           : 'Animation Name',
            'ase.col.export'         : 'Export',
            'ase.col.tp3'            : '3rd Person',
            'ase.btn.all_export'     : '☑ Select All',
            'ase.btn.none_export'    : '☐ Deselect All',
            'ase.empty'              : 'No animations found. Please create animations in Blockbench.',
            'ase.hint.export'        : '✅ <b>Export</b>: Animations for which item definitions are generated',
            'ase.hint.tp3'           : '🎥 <b>3rd Person</b>: Play animation in third-person view (when OFF, shows idle frame 0)',
            'ase.btn.cancel'         : 'Cancel',
            'ase.btn.save'           : 'Save',
            'ase.saved'              : 'Animation settings saved',
            // ── Blending editor dialog ──
            'bia.dialog.title'       : 'Animation Blending Settings',
            'bia.col.blend_name'     : 'Blend Animation',
            'bia.col.floats_index'   : 'floats index',
            'bia.col.apply_to'       : 'Apply To',
            'bia.all_anims'          : 'All animations (*)',
            'bia.no_anims'           : '(No animations)',
            'bia.no_blend'           : 'No blend layers configured. Click "+ Add Blend" to add one.',
            'bia.no_anim_option'     : '(No animations)',
            'bia.btn.add'            : '+ Add Blend',
            'bia.remove.title'       : 'Remove',
            'bia.hint'               : 'Assigns secondary animations to custom_model_data.floats indices so they blend additively on top of active main animations.',
            'bia.btn.cancel'         : 'Cancel',
            'bia.btn.save'           : 'Save',
            'bia.saved'              : 'Animation blending settings saved',
            // ── Menu Actions ──
            'action.settings.name'       : 'Export Settings',
            'action.settings.desc'       : 'Open export settings',
            'arm_rig.action.name'        : 'Generate Arm Rig',
            'arm_rig.action.desc'        : 'Generate arm dummy cubes under root (hand/right_hand, left_hand)',
            'action.bezier_bake.name'    : 'Bake Bezier Curve',
            'action.bezier_bake.desc'    : 'Bake Bezier Curve IK into keyframes for the selected animation',
            'action.bezier_clear.name'   : 'Clear Bezier Curve',
            'action.bezier_clear.desc'   : 'Clear baked Bezier Curve IK keyframes from the selected animation',
            'action.export_results.name' : 'View Export Results',
            'action.export_results.desc' : 'View animation and frame counts from the last export',
            'action.info_help.name'      : 'Information & Help',
            'action.info_help.desc'      : 'View plugin overview, condition syntax, features, and Bezier IK guide',
            'action.export.name'         : 'Export',
            'action.export.desc'         : 'Export item models and animations',
            // ── Validation ──
            'validate.no_root'                 : '"root" group was not found.',
            'validate.no_idle'                 : '"idle" animation was not found.',
            // ── Condition Errors ──
            'cond.err.floats_format'           : 'Invalid floats condition: "{token}" (expected floats.index=value)',
            'cond.err.floats_idx'              : 'Invalid floats index: "{idx}" (non-negative integer required)',
            'cond.err.floats_min'              : 'Invalid minimum in floats range: "{val}"',
            'cond.err.floats_max'              : 'Invalid maximum in floats range: "{val}"',
            'cond.err.floats_empty_range'      : 'Invalid floats range: ".." (min or max required)',
            'cond.err.floats_val'              : 'Invalid floats value: "{val}"',
            'cond.err.strings_format'          : 'Invalid strings condition: "{token}" (expected strings.index=value)',
            'cond.err.strings_idx'             : 'Invalid strings index: "{idx}" (non-negative integer required)',
            'cond.err.strings_empty'           : 'Invalid strings value: "{token}" (value cannot be empty)',
            'cond.err.flags_idx'               : 'Invalid flags index: "{idx}" (non-negative integer required)',
            'cond.err.unknown_atom'            : 'Invalid condition: "{token}" (must start with "floats.", "strings.", or "flags.")',
            'cond.err.unexpected_char'         : 'Unexpected character "{ch}" at pos {pos}: "[" expected',
            'cond.err.no_close_bracket'        : 'Missing closing bracket "]": "{tail}"',
            'cond.err.multiple_blocks'         : 'Combine conditions inside a single [...] block (use [[...][...]] for OR): "{name}"',
            'cond.err.group_prefix'            : 'Group "{name}": {err}',
            // ── Arm Rig & Bezier IK ──
            'arm_rig.created'                  : 'Generated arm dummy cubes (hand/right_hand, left_hand) under root/.',
            'arm_rig.already_exists'           : 'The "hand" group already exists. Overwrite and recreate?',
            'arm_rig.overwrite'                : 'Overwrite',
            'bezier.no_anim'                   : 'No animation selected',
            'bezier.baking_title'              : 'Baking Bezier IK...',
            'bezier.invalid_group'             : 'Invalid Bezier group setup for ID [{id}].\nstart: {start}, end: {end}, curve: {curve}\n\nCreate exactly 1 start group and 1 end group.',
            'bezier.overlapping_pivots'        : 'Cannot compute Bezier curve for ID [{id}]: all segment pivots share the same position.',
            'bezier.baked_msg'                 : 'Baked {count} bezier curve(s)',
            'bezier.cleared_msg'               : 'Cleared keyframes for {count} bezier curve(s)',
            'bezier.bake_error'                : 'Bezier Bake Error: {err}',
            'bezier.clear_error'               : 'Bezier Clear Error: {err}',
            // ── Exporting Process ──
            'export.error.title'               : 'Export Error',
            'export.error.model_structure'     : 'Model structure or condition syntax errors:\n\n',
            'export.error.settings'            : 'Export settings are incomplete. Please set Item ID and pack.mcmeta in Export Settings.',
            'export.error.no_anims'            : 'No animations selected for export.',
            'export.error.unsaved_tex.title'   : 'Unsaved Textures',
            'export.error.unsaved_tex'         : '{count} unsaved texture(s) without a file path. Please save all textures before exporting.',
            'export.error.no_hand_group'       : 'Vanilla Hand Shader is selected, but "right_hand" or "left_hand" was not found under "hand".',
            'export.error.hand_multi_cubes'    : 'In Vanilla Hand Shader mode, each arm group ({side}) must contain strictly 1 cube, but found {count}.',
            'export.error.hand_shader_version' : 'Vanilla Hand Shader requires Minecraft 26.3. Please select 26.3 under Minecraft Version.',
            'export.prep.title'                : 'Preprocessing: {item_id}',
            'export.prep.preparing'            : 'Preparing...',
            'export.prep.anim_processing'      : 'Preprocessing animation "{name}"...',
            'export.prep.anim_baking'          : 'Baking "{name}"...',
            'export.prep.trans_calc'           : 'Calculating transforms for "{name}"...',
            'export.prep.blend_baking'         : 'Baking blend "{blend_id}" for "{name}"...',
            'export.prep.tp3_baking'           : 'Baking 3rd person for "{name}"...',
            'export.prep.rigid_merge'          : 'Optimizing models...',
            'export.prep.anim_count'           : '{current} / {total} animation(s)',
            'export.prep.frame_count'          : 'Frame {current} / {total}',
            'export.progress.title'            : 'Exporting: {item_id}',
            'export.progress.creating_dirs'    : 'Creating directories...',
            'export.progress.generating_defs'  : 'Generating item definition files...',
            'export.progress.generating_progress': 'Generating item definition: {name} ({current}/{total})',
            'export.cancelled'                 : 'Export cancelled',
            'progress.preparing'               : 'Preparing...',
            'progress.cancel'                  : 'Cancel',
            'progress.cancelling'              : 'Cancelling...',
            'export.complete.title'            : 'Export Complete',
            'export.complete.title_warnings'   : 'Export Complete (with warnings)',
            'export.complete.desc'             : 'Exported {count} animation(s) ({files} file(s)).',
            'export.complete.frames'           : 'Frames:',
            'export.complete.clamp_warnings'   : '{count} clamp warning(s):',
            'export.complete.console_detail'   : 'Check the DevTools console (Ctrl+Shift+I) for details',
            'export.complete.no_clamp_warnings': '(No clamp warnings)',
            'export.summary.frame_line'        : '• {name}: {frames} frames',
            'export.summary.tp3_part'          : ' [3P: {frames} frames]',
            'export.summary.blend_part'        : ' [Blend: {count}]',
            // ── Format Page & Clamp Warnings ──
            'format.title'                     : 'Format Information',
            'format.desc'                      : '* Export animated item models for Minecraft 26.2 / 26.3\n* Automatic model merging and JSON size optimization\n* Supports 3rd-person, left-hand, blending, visibility conditions, and Bezier IK',
            'clamp.warning.downscale'          : 'Downscale correction exceeds limit ({max}x): Required = {need}x',
            'clamp.warning.offset'             : '{axis}-axis offset exceeds limit (±80): {val}',
            // ── Settings Info ──
            'settings.anim_info.export'        : 'Export: {exportList}',
            'settings.anim_info.tp3'           : '3rd Person: {tp3List}',
            'settings.anim_info.none'          : '(Not configured - All non-blend animations)',
            'settings.anim_info.empty'         : 'None',
            // ── Save Guard, Results, Info & Help ──
            'save.empty_kf.title'              : 'Missing Keyframes Warning',
            'save.empty_kf.msg'                : 'The following animations have a duration but contain 0 keyframes:\n\n• {anims}\n\nThis may indicate accidental keyframe deletion or a save issue. Please check.',
            'results.dialog.title'             : 'Export Results',
            'results.empty.title'              : 'View Export Results',
            'results.empty.msg'                : 'No export history found. Please export the model at least once.',
            'results.last_time'                : 'Last Export: {time}',
            'results.unknown_time'             : 'Unknown',
            'results.close'                    : 'Close',
            'results.frame_unit'               : ' frames',
            'results.tp3_tag'                  : ' [3P: {count} frames]',
            'results.blend_tag'                : ' [Blend: {names}]',
            'info_help.dialog.title'           : "Toi's Item Animator v2.0.0 - Information & Help",
            'info_help.close'                  : 'Close',
            'info_help.tab.overview'           : 'Overview',
            'info_help.tab.conditions'         : 'Conditions',
            'info_help.tab.features'           : 'Features',
            'info_help.tab.bezier'             : 'Bezier IK',
            'help.fallback_label'              : 'Help',
        }
    };

    function t(key, params = {}) {
        const lang = getCurrentLang();
        let str = TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS['en']?.[key] ?? key;
        for (const k in params) {
            str = str.replace(new RegExp(`{${k}}`, 'g'), params[k]);
        }
        return str;
    }

    // ============================================
    // 設定とグローバル変数
    // ============================================

    const PLUGIN_ID = 'tois_item_animator';
    const FORMAT_ID = 'tois_item';

    let format;
    let settingsAction;
    let exportAction;
    let bakeBezierAction;
    let clearBezierAction;
    let createArmRigAction;
    let exportResultsAction;
    let infoHelpAction;
    let menu;
    let groupBehaviorOverride;

    // プロジェクトごとの設定を管理するMap（プロジェクトID -> 設定オブジェクト）
    const projectSettingsMap = new Map();

    // 前回アクティブだったプロジェクトIDを追跡
    let lastActiveProjectId = null;

    // デフォルト設定を生成
    function getDefaultSettings() {
        return {
            item_id: '',
            namespace: 'minecraft',
            model_path_prefix: 'item',
            item_path_prefix: '',
            pack_mcmeta_path: '',
            animations_to_export: [],
            fps_constant: 20,
            export_speed_mode: 'unlimited',
            export_files_per_second: 1000,
            hand_animation_on_swap: false,
            support_lefthand: false,
            thirdperson_animations: [],
            export_version: '26.3',
            hand_mode: 'none',
            overwrite_vanilla_shaders: false,
            blend_animations: [],
            last_export_results: null,
            last_export_time: null
        };
    }

    // 現在のプロジェクトの設定（参照用）
    let projectSettings = getDefaultSettings();

    // ============================================
    // Minecraft 26.3 バニラシェーダーハンド用 GLSL (Vulkan/RenderPearl)
    // ============================================
    const SHADER_26_3_FSH = `#version 330
#extension GL_ARB_separate_shader_objects : require

#ifdef GLINT
#include <minecraft:globals.glsl>
#endif
#include <minecraft:fog.glsl>
#include <minecraft:dynamictransforms.glsl>
#include <minecraft:oit.glsl>

uniform sampler2D Sampler0;

#ifdef DISSOLVE
uniform sampler2D DissolveMaskSampler;
#endif

#ifdef GLINT
uniform sampler2D GlintSampler;
#endif

layout(location = 0) in float sphericalVertexDistance;
layout(location = 1) in float cylindricalVertexDistance;
#ifdef PER_FACE_LIGHTING
layout(location = 2) in vec4 vertexPerFaceColorBack;
layout(location = 3) in vec4 vertexPerFaceColorFront;
#else
layout(location = 2) in vec4 vertexColor;
#endif

#ifndef EMISSIVE
layout(location = 4) in vec4 lightMapColor;
#endif

#ifndef NO_OVERLAY
layout(location = 5) in vec4 overlayColor;
#endif

layout(location = 6) in vec2 texCoord0;
#ifdef GLINT
layout(location = 7) in vec2 texCoordGlint;
#endif

#ifndef OIT_ALPHA_ONLY
layout(location = 0) out vec4 fragColor;
#endif

vec4 calculateFinalColor(vec4 color) {
    #ifndef NO_OVERLAY
    color.rgb = mix(overlayColor.rgb, color.rgb, overlayColor.a);
    #endif

    #ifndef EMISSIVE
    color *= lightMapColor;
    #endif

    #ifdef GLINT
    vec4 glintColor = GlintAlpha * texture(GlintSampler, texCoordGlint);
    // Matches BlendFuntion.GLINT
    color.rgb += glintColor.rgb * glintColor.rgb;
    #endif

    #ifdef OIT_ACCUMULATE
    color = sampleColorForAccumulation(color);
    vec4 fogColor = vec4(FogColor.rgb * color.a, FogColor.a);
    #else
    vec4 fogColor = FogColor;
    #endif

    return apply_fog(color, sphericalVertexDistance, cylindricalVertexDistance, FogEnvironmentalStart, FogEnvironmentalEnd, FogRenderDistanceStart, FogRenderDistanceEnd, fogColor);
}


layout(location = 8) in vec2 texCoordRight;
layout(location = 9) in vec2 texCoordLeft;
layout(location = 10) flat in int vIsWorld;
layout(location = 11) in vec3 vLocalPos;
layout(location = 12) flat in int vIsLeftArm;
layout(location = 13) flat in float vRatio;

bool isSlim() {
    vec4 samp1 = texelFetch(Sampler0, ivec2(54, 20), 0);
    vec4 samp2 = texelFetch(Sampler0, ivec2(55, 20), 0);
    return samp1.a < 0.1 || (((samp1.r + samp1.g + samp1.b) < 0.1) && ((samp2.r + samp2.g + samp2.b) < 0.1) && samp1.a > 0.9 && samp2.a > 0.9);
}

vec2 getArmUV(vec2 headUV, bool slim, bool isLeftSideGlobal) {
    float u = headUV.x * 64.0; float v = headUV.y * 64.0;
    bool isHat = u >= 32.0; float local_u = mod(u, 8.0); float local_v = mod(v, 8.0);
    vec2 armUV = vec2(0.0); int face = -1; float base_u = isHat ? u - 32.0 : u;
    if (v >= 8.0 && v <= 16.0) {
        if (base_u >= 8.0 && base_u <= 16.0) face = 0;
        else if (base_u >= 24.0 && base_u <= 32.0) face = 1;
        else if (base_u >= 0.0 && base_u <= 8.0) face = 2;
        else if (base_u >= 16.0 && base_u <= 24.0) face = 3;
    } else if (v >= 0.0 && v <= 8.0) {
        if (base_u >= 8.0 && base_u <= 16.0) face = 4;
        else if (base_u >= 16.0 && base_u <= 24.0) face = 5;
    }
    float startX = 0.0, endX = 0.0, startY = 0.0, endY = 0.0;
    bool swapUV = false; bool isLeftArm = isLeftSideGlobal; 
    if (!isLeftArm) {
        if (face == 0) { startX = slim ? 47.0 : 48.0; endX = slim ? 50.0 : 52.0; startY = 20.0; endY = 16.0; swapUV = false; }
        else if (face == 1) { startX = slim ? 47.0 : 48.0; endX = 44.0; startY = 20.0; endY = 16.0; swapUV = false; }
        else if (face == 2) { startX = 44.0; endX = 40.0; startY = 20.0; endY = 32.0; swapUV = true; }
        else if (face == 3) { startX = slim ? 47.0 : 48.0; endX = slim ? 51.0 : 52.0; startY = 32.0; endY = 20.0; swapUV = true; }
        else if (face == 4) { startX = 44.0; endX = slim ? 47.0 : 48.0; startY = 20.0; endY = 32.0; swapUV = false; }
        else if (face == 5) { startX = slim ? 54.0 : 56.0; endX = slim ? 51.0 : 52.0; startY = 20.0; endY = 32.0; swapUV = false; }
    } else {
        if (face == 0) { startX = slim ? 39.0 : 40.0; endX = slim ? 42.0 : 44.0; startY = 52.0; endY = 48.0; swapUV = false; }
        else if (face == 1) { startX = slim ? 39.0 : 40.0; endX = 36.0; startY = 52.0; endY = 48.0; swapUV = false; }
        else if (face == 2) { startX = 36.0; endX = 32.0; startY = 52.0; endY = 64.0; swapUV = true; }
        else if (face == 3) { startX = slim ? 39.0 : 40.0; endX = slim ? 43.0 : 44.0; startY = 64.0; endY = 52.0; swapUV = true; }
        else if (face == 4) { startX = 36.0; endX = slim ? 39.0 : 40.0; startY = 52.0; endY = 64.0; swapUV = false; }
        else if (face == 5) { startX = slim ? 46.0 : 48.0; endX = slim ? 43.0 : 44.0; startY = 52.0; endY = 64.0; swapUV = false; }
    }
    if (face == -1) return headUV;
    if (swapUV) { armUV.x = mix(startX, endX, local_v / 8.0); armUV.y = mix(startY, endY, local_u / 8.0); }
    else { armUV.x = mix(startX, endX, local_u / 8.0); armUV.y = mix(startY, endY, local_v / 8.0); }
    if (isHat) { if (isLeftArm) armUV.x += 16.0; else armUV.y += 16.0; }
    return armUV / 64.0;
}

void main() {
    
    vec2 texCoord = texCoord0;
    bool isHand = false;
    bool isLeftSideGlobal = false;
    bool isArmUVRange = false;
    // Arm UV remapping assumes a 64x64 player skin. In particular, the 32x32
    // trident entity texture must keep its original UVs on the solid render pass.
    bool isSkinTexture = all(equal(textureSize(Sampler0, 0), ivec2(64, 64)));
    if (vIsWorld == 1 && isSkinTexture) {
        isArmUVRange = (texCoord0.y < 0.26) || (texCoord0.x >= 0.5 && texCoord0.y >= 0.15);
        vec3 dPosdx = dFdx(vLocalPos);
        vec3 dPosdy = dFdy(vLocalPos);
        vec2 dUVdx = dFdx(texCoord0);
        vec2 dUVdy = dFdy(texCoord0);
        float det = dUVdx.x * dUVdy.y - dUVdx.y * dUVdy.x;
        if (abs(det) > 1e-9) {
            vec3 dPosdu = ( dUVdy.y * dPosdx - dUVdx.y * dPosdy) / det;
            vec3 dPosdv = (-dUVdy.x * dPosdx + dUVdx.x * dPosdy) / det;
            float width = length(dPosdu) * 0.125;
            float height = length(dPosdv) * 0.125;
            float minDim = min(width, height);
            float maxDim = max(width, height);
            if (minDim > 0.0001) {
                float aspect = maxDim / minDim;
                if (isArmUVRange) {
                    float tol = 0.02; float strictTol = 0.015;
                    bool isRightSide = abs(aspect - 2.88) < tol || abs(aspect - 2.94) < tol || abs(aspect - 3.294) < tol || abs(aspect - 1.121) < strictTol || abs(aspect - 1.02) < strictTol;
                    bool isLeftSide = abs(aspect - 3.06) < tol || abs(aspect - 2.97) < tol || abs(aspect - 3.500) < tol || abs(aspect - 1.176) < strictTol || abs(aspect - 1.03) < strictTol;
                    if (isLeftSide) isLeftSideGlobal = true;
                    bool isArmSquare = abs(aspect - 1.000) < tol && maxDim < 0.35;
                    bool isSlimFront = abs(aspect - 4.0) < tol || abs(aspect - 3.8) < tol || abs(aspect - 4.2) < tol;
                    bool isSlimTop = abs(aspect - 1.333) < tol;
                    if (isRightSide || isLeftSide || isArmSquare || isSlimFront || isSlimTop) {
                        isHand = true;
                    }
                }
            }
        }
    }
    if (isHand) {
        texCoord = getArmUV(texCoord0, isSlim(), isLeftSideGlobal);
    }

    vec4 color = texture(Sampler0, texCoord);

    #ifdef OIT_ADDITIVE
    color.a = min(0.99, color.a);
    #endif

    #ifdef ALPHA_CUTOUT
    if (color.a < ALPHA_CUTOUT) {
        discard;
    }
    #endif

    #ifdef PER_FACE_LIGHTING
    vec4 faceVertexColor = gl_FrontFacing ? vertexPerFaceColorFront : vertexPerFaceColorBack;
    #else
    vec4 faceVertexColor = vertexColor;
    #endif

    #ifdef DISSOLVE
    if (faceVertexColor.a < texture(DissolveMaskSampler, texCoord0).a) {
        discard;
    }
    // The dissolve effect entirely replaces translucency
    faceVertexColor.a = 1.0;
    #endif

    color *= faceVertexColor * ColorModulator;

    #ifdef GLINT
    color.a = max(color.a, GlintAlpha);
    #endif

    #ifdef OIT_ALPHA_ONLY
    executeAlphaOnlyPhase(gl_FragCoord.z, color.a);
    #else
    fragColor = calculateFinalColor(color);
    #endif
}
`;

    const SHADER_26_3_VSH = `#version 330
#extension GL_ARB_separate_shader_objects : require

#if defined(PER_FACE_LIGHTING) || !defined(NO_CARDINAL_LIGHTING)
#include <minecraft:light.glsl>
#endif
#include <minecraft:fog.glsl>
#include <minecraft:dynamictransforms.glsl>
#include <minecraft:projection.glsl>
#include <minecraft:sample_lightmap.glsl>

layout(location = 0) in vec3 Position;
layout(location = 1) in vec4 Color;
layout(location = 2) in vec2 UV0;
layout(location = 3) in ivec2 UV1;
layout(location = 4) in ivec2 UV2;
layout(location = 5) in vec3 Normal;

#if !defined(NO_OVERLAY) && !defined(OIT_ALPHA_ONLY)
uniform sampler2D Sampler1;
#endif

#if !defined(EMISSIVE) && !defined(OIT_ALPHA_ONLY)
uniform sampler2D Sampler2;
#endif

layout(location = 0) out float sphericalVertexDistance;
layout(location = 1) out float cylindricalVertexDistance;

#ifdef PER_FACE_LIGHTING
layout(location = 2) out vec4 vertexPerFaceColorBack;
layout(location = 3) out vec4 vertexPerFaceColorFront;
#else
layout(location = 2) out vec4 vertexColor;
#endif

#ifndef EMISSIVE
layout(location = 4) out vec4 lightMapColor;
#endif

#ifndef NO_OVERLAY
layout(location = 5) out vec4 overlayColor;
#endif

layout(location = 6) out vec2 texCoord0;
#ifdef GLINT
layout(location = 7) out vec2 texCoordGlint;
#endif


layout(location = 8) out vec2 texCoordRight;
layout(location = 9) out vec2 texCoordLeft;
layout(location = 10) flat out int vIsWorld;
layout(location = 11) out vec3 vLocalPos;
layout(location = 12) flat out int vIsLeftArm;
layout(location = 13) flat out float vRatio;



void main() {

    vLocalPos = (ModelViewMat * vec4(Position, 1.0)).xyz;
    vIsLeftArm = 0;
    float scaleX = length(ModelViewMat[0].xyz);
    float scaleZ = length(ModelViewMat[2].xyz);
    float ratio = 1.0;
    if (scaleZ > 0.0001) {
        ratio = scaleX / scaleZ;
        if (ratio < 0.71 || (ratio > 0.80 && ratio < 0.946)) {
            vIsLeftArm = 1;
        }
    }

    gl_Position = ProjMat * ModelViewMat * vec4(Position, 1.0);

    sphericalVertexDistance = fog_spherical_distance(Position);
    cylindricalVertexDistance = fog_cylindrical_distance(Position);

#ifdef PER_FACE_LIGHTING
    vec2 light = minecraft_compute_light(Light0_Direction, Light1_Direction, Normal);
    vertexPerFaceColorBack = minecraft_mix_light_separate(-light, Color);
    vertexPerFaceColorFront = minecraft_mix_light_separate(light, Color);
#elif defined(NO_CARDINAL_LIGHTING)
    vertexColor = Color;
#else
    vertexColor = minecraft_mix_light(Light0_Direction, Light1_Direction, Normal, Color);
#endif

#if !defined(EMISSIVE) && !defined(OIT_ALPHA_ONLY)
    lightMapColor = sample_lightmap(Sampler2, UV2);
#endif

#if !defined(NO_OVERLAY) && !defined(OIT_ALPHA_ONLY)
    overlayColor = texelFetch(Sampler1, UV1, 0);
#endif

    texCoord0 = UV0;

#ifdef APPLY_TEXTURE_MATRIX
    texCoord0 = (TextureMat * vec4(UV0, 0.0, 1.0)).xy;
#endif

#ifdef GLINT
    texCoordGlint = (TextureMat * vec4(UV0, 0.0, 1.0)).xy;
#endif

    texCoordRight = texCoord0;
    texCoordLeft = texCoord0;
    vIsWorld = 0;
    if (ProjMat[2][3] != 0.0 && abs(ModelViewMat[3][3] - 1.0) < 0.001) {
        vIsWorld = 1;
        int face = (int(gl_VertexIndex) % 48) / 4;
        int vertex = int(gl_VertexIndex) % 4;
        bool isOuter = face >= 6;
        int localFace = face % 6;
        vec2 baseUV; vec2 size; int rot;
        if (vIsLeftArm == 1) { // Left Arm
            if (localFace == 0) { baseUV = vec2(16, 26); size = vec2(-2, -6); rot = 270; }
            else if (localFace == 1) { baseUV = vec2(20, 26); size = vec2(-2, -6); rot = 90; }
            else if (localFace == 2) { baseUV = vec2(20, 32); size = vec2(2, 6); rot = 0; }
            else if (localFace == 3) { baseUV = vec2(22, 26); size = vec2(-2, 6); rot = 0; }
            else if (localFace == 4) { baseUV = vec2(20, 26); size = vec2(2, -2); rot = 0; }
            else { baseUV = vec2(18, 24); size = vec2(2, 2); rot = 180; }
            if (isOuter) { baseUV.x += 16.0; }
        } else { // Right Arm
            if (localFace == 0) { baseUV = vec2(22, 16); size = vec2(2, 6); rot = 90; }
            else if (localFace == 1) { baseUV = vec2(24, 10); size = vec2(-2, -6); rot = 90; }
            else if (localFace == 2) { baseUV = vec2(24, 16); size = vec2(2, 6); rot = 0; }
            else if (localFace == 3) { baseUV = vec2(26, 10); size = vec2(-2, 6); rot = 0; }
            else if (localFace == 4) { baseUV = vec2(24, 10); size = vec2(2, -2); rot = 0; }
            else { baseUV = vec2(22, 8); size = vec2(2, 2); rot = 180; }
            if (isOuter) { baseUV.x += 16.0; }
        }
        vec2 uv;
        if (rot == 0) {
            if (vertex == 0) uv = baseUV;
            else if (vertex == 1) uv = baseUV + vec2(0, size.y);
            else if (vertex == 2) uv = baseUV + size;
            else if (vertex == 3) uv = baseUV + vec2(size.x, 0);
        } else if (rot == 90) {
            if (vertex == 0) uv = baseUV + vec2(size.x, 0);
            else if (vertex == 1) uv = baseUV;
            else if (vertex == 2) uv = baseUV + vec2(0, size.y);
            else if (vertex == 3) uv = baseUV + size;
        } else if (rot == 180) {
            if (vertex == 0) uv = baseUV + size;
            else if (vertex == 1) uv = baseUV + vec2(size.x, 0);
            else if (vertex == 2) uv = baseUV;
            else if (vertex == 3) uv = baseUV + vec2(0, size.y);
        } else if (rot == 270) {
            if (vertex == 0) uv = baseUV + vec2(0, size.y);
            else if (vertex == 1) uv = baseUV + size;
            else if (vertex == 2) uv = baseUV + vec2(size.x, 0);
            else if (vertex == 3) uv = baseUV;
        }
        texCoordRight = uv / 64.0;
        texCoordLeft = uv / 64.0;
    }

}`;

    /**
     * 現在のプロジェクトIDを取得
     * @returns {string|null}
     */
    function getCurrentProjectId() {
        if (typeof Project !== 'undefined' && Project && Project.uuid) {
            return Project.uuid;
        }
        return null;
    }

    /**
     * 現在のプロジェクトの設定を保存（Map内に保持）
     */
    function saveCurrentProjectSettings() {
        const id = getCurrentProjectId();
        if (id) {
            projectSettingsMap.set(id, JSON.parse(JSON.stringify(projectSettings)));
            lastActiveProjectId = id;
        }
    }

    /**
     * 指定プロジェクトIDの設定をMapに保存
     * @param {string} projectId
     */
    function saveSettingsForProject(projectId) {
        if (projectId) {
            projectSettingsMap.set(projectId, JSON.parse(JSON.stringify(projectSettings)));
        }
    }

    /**
     * 指定プロジェクトの設定を復元
     * @param {string} projectId
     */
    function restoreProjectSettings(projectId) {
        if (projectId && projectSettingsMap.has(projectId)) {
            projectSettings = JSON.parse(JSON.stringify(projectSettingsMap.get(projectId)));
        } else {
            projectSettings = getDefaultSettings();
        }
    }

    // ============================================
    // ユーティリティ関数
    // ============================================

    /**
     * 値をクランプ（範囲内に制限）
     */
    function clamp(val, min, max) {
        return Math.max(min, Math.min(max, val));
    }

    /**
     * Minecraftエレメント座標のクランプ (-16 ～ 32)
     */
    function clampElementCoord(val) {
        return clamp(val, -16, 32);
    }

    /**
     * Minecraftエレメント回転角度を有効値にスナップ (-45, -22.5, 0, 22.5, 45)
     */
    function snapElementRotation(angle) {
        const validAngles = [-45, -22.5, 0, 22.5, 45];
        let closest = 0;
        let minDiff = Math.abs(angle);
        for (const valid of validAngles) {
            const diff = Math.abs(angle - valid);
            if (diff < minDiff) {
                minDiff = diff;
                closest = valid;
            }
        }
        return closest;
    }

    /**
     * Minecraft Display translationのクランプ (-80 ～ 80)
     */
    function clampDisplayTranslation(val) {
        return clamp(val, -80, 80);
    }

    /**
     * Minecraft Display scaleのクランプ (0 ～ 4)
     */
    function clampDisplayScale(val) {
        return clamp(val, 0, 4);
    }

    /**
     * Display変換後のtranslation値を計算（firstperson_righthand用）
     * オフセット計算のために事前に最終translation値を取得
     */
    function calculateTransformedTranslation(displayData, slot = 'firstperson_righthand') {
        const translation = new THREE.Vector3(
            displayData.translation[0],
            displayData.translation[1],
            displayData.translation[2]
        );

        // Display設定がある場合、変換を適用
        if (Project.display_settings && Project.display_settings[slot]) {
            const ds = Project.display_settings[slot];
            const dscale = new THREE.Vector3().fromArray(ds.scale || [1, 1, 1]);
            const dtranslation = new THREE.Vector3().fromArray(ds.translation || [0, 0, 0]);
            const drotation = new THREE.Quaternion().setFromEuler(
                new THREE.Euler(
                    (ds.rotation?.[0] || 0) * Math.PI / 180,
                    (ds.rotation?.[1] || 0) * Math.PI / 180,
                    (ds.rotation?.[2] || 0) * Math.PI / 180,
                    'XYZ'
                )
            );

            // 位置変換: scale → rotate → add
            translation.multiply(dscale);
            translation.applyQuaternion(drotation);
            translation.add(dtranslation);
        }

        return [translation.x, translation.y, translation.z];
    }

    // エクスポート警告収集用
    let exportWarnings = [];

    /**
     * エレメント座標のオフセットとダウンスケールを計算
     * 範囲外(-16〜32)のエレメントを範囲内に収める
     * @param {Array} from - [x, y, z] エレメントのfrom座標
     * @param {Array} to - [x, y, z] エレメントのto座標
     * @returns {Object} { offset, downscale, warnings }
     *   - offset: [x, y, z] エレメント位置を移動させる量
     *   - downscale: エレメントを縮小する係数 (1.0 = 縮小なし)
     *   - warnings: 警告メッセージの配列
     */
    function calculateElementCorrection(from, to) {
        const MIN_COORD = -16;
        const MAX_COORD = 32;
        const MAX_DISPLAY_SCALE = 4;

        let offset = [0, 0, 0];
        let downscale = 1;
        const warnings = [];

        // 各軸で範囲外の量を計算
        for (let i = 0; i < 3; i++) {
            const minVal = from[i];
            const maxVal = to[i];

            // 下限を超えている場合（マイナス方向にはみ出し）
            if (minVal < MIN_COORD) {
                offset[i] = MIN_COORD - minVal;
            }
            // 上限を超えている場合（プラス方向にはみ出し）
            if (maxVal > MAX_COORD) {
                const overMax = maxVal - MAX_COORD;
                // 両方向にはみ出している場合は、より大きい方を優先
                if (overMax > -offset[i]) {
                    offset[i] = -overMax;
                }
            }
        }

        // オフセット適用後の座標を計算
        const correctedFrom = [from[0] + offset[0], from[1] + offset[1], from[2] + offset[2]];
        const correctedTo = [to[0] + offset[0], to[1] + offset[1], to[2] + offset[2]];

        // まだ範囲外の場合はダウンスケールを計算
        let needsDownscale = false;
        for (let i = 0; i < 3; i++) {
            if (correctedFrom[i] < MIN_COORD || correctedTo[i] > MAX_COORD) {
                needsDownscale = true;
                break;
            }
        }

        if (needsDownscale) {
            // エレメントの中心と最大半径を計算
            const center = [
                (correctedFrom[0] + correctedTo[0]) / 2,
                (correctedFrom[1] + correctedTo[1]) / 2,
                (correctedFrom[2] + correctedTo[2]) / 2
            ];
            const halfSize = [
                (correctedTo[0] - correctedFrom[0]) / 2,
                (correctedTo[1] - correctedFrom[1]) / 2,
                (correctedTo[2] - correctedFrom[2]) / 2
            ];

            // 必要なダウンスケール係数を計算
            let requiredScale = 1;
            for (let i = 0; i < 3; i++) {
                // 中心から端までの距離が範囲内に収まる必要がある
                const minDist = center[i] - MIN_COORD;
                const maxDist = MAX_COORD - center[i];
                const allowedHalf = Math.min(minDist, maxDist);
                if (halfSize[i] > allowedHalf && halfSize[i] > 0) {
                    const scaleNeeded = allowedHalf / halfSize[i];
                    requiredScale = Math.min(requiredScale, scaleNeeded);
                }
            }

            downscale = requiredScale;

            // display.scaleで補正できる範囲を確認（最大4倍）
            const compensationScale = 1 / downscale;
            if (compensationScale > MAX_DISPLAY_SCALE) {
                warnings.push(t('clamp.warning.downscale', { max: MAX_DISPLAY_SCALE, need: compensationScale.toFixed(2) }));
            }
        }

        // オフセットがdisplay.translationの範囲を超える場合の警告
        for (let i = 0; i < 3; i++) {
            if (Math.abs(offset[i]) > 80) {
                const axis = ['X', 'Y', 'Z'][i];
                warnings.push(t('clamp.warning.offset', { axis, val: offset[i].toFixed(2) }));
            }
        }

        return { offset, downscale, warnings };
    }

    /**
     * グループを名前で再帰的に検索
     */
    function findGroupByName(name, parent = Outliner.root) {
        for (const node of parent) {
            if (node instanceof Group && node.name === name) {
                return node;
            }
            if (node instanceof Group && node.children) {
                const found = findGroupByName(name, node.children);
                if (found) return found;
            }
        }
        return null;
    }

    /**
     * 直接の子グループを取得
     */
    function getChildGroups(parent) {
        if (!parent || !parent.children) return [];
        return parent.children.filter(child => child instanceof Group);
    }

    /**
     * 直接の子キューブを取得
     */
    function getChildCubes(parent) {
        if (!parent || !parent.children) return [];
        return parent.children.filter(child => child instanceof Cube);
    }

    /**
     * グループ配下の全キューブを再帰取得
     */
    function getAllCubesInGroup(group) {
        const cubes = [];
        if (!group || !group.children) return cubes;

        for (const child of group.children) {
            if (child instanceof Cube) {
                cubes.push(child);
            } else if (child instanceof Group) {
                cubes.push(...getAllCubesInGroup(child));
            }
        }
        return cubes;
    }

    /**
     * 変換行列を適用してキューブの座標を計算
     */
    function transformCube(cube, groupTransforms) {
        const result = {
            from: [...cube.from],
            to: [...cube.to],
            rotation: cube.rotation ? { ...cube.rotation } : null,
            origin: cube.origin ? [...cube.origin] : [8, 8, 8]
        };

        // グループの変換を適用（親から子の順）
        for (const transform of groupTransforms) {
            // Position offset
            if (transform.position) {
                result.from[0] += transform.position[0];
                result.from[1] += transform.position[1];
                result.from[2] += transform.position[2];
                result.to[0] += transform.position[0];
                result.to[1] += transform.position[1];
                result.to[2] += transform.position[2];
                result.origin[0] += transform.position[0];
                result.origin[1] += transform.position[1];
                result.origin[2] += transform.position[2];
            }
        }

        return result;
    }

    /**
     * アニメーションの特定時間におけるグループの変換を取得
     */
    function getGroupTransformAtTime(animation, group, time) {
        const transform = {
            origin: group.origin ? [...group.origin] : [0, 0, 0],  // グループのpivot point
            position: [0, 0, 0],
            rotation: [0, 0, 0],
            scale: [1, 1, 1]
        };

        const animator = animation.animators[group.uuid];
        if (!animator) return transform;

        // Position
        const posKeyframes = animator.position || [];
        transform.position = interpolateKeyframes(posKeyframes, time, [0, 0, 0]);

        // Rotation
        const rotKeyframes = animator.rotation || [];
        transform.rotation = interpolateKeyframes(rotKeyframes, time, [0, 0, 0]);

        // Scale
        const scaleKeyframes = animator.scale || [];
        transform.scale = interpolateKeyframes(scaleKeyframes, time, [1, 1, 1]);

        return transform;
    }

    /**
     * キーフレーム間を補間
     */
    function interpolateKeyframes(keyframes, time, defaultValue) {
        if (!keyframes || keyframes.length === 0) {
            return defaultValue;
        }

        // ソート済みキーフレーム
        const sorted = [...keyframes].sort((a, b) => a.time - b.time);

        // 時間が最初のキーフレーム以前
        if (time <= sorted[0].time) {
            return sorted[0].data_points[0] ?
                [sorted[0].data_points[0].x || 0, sorted[0].data_points[0].y || 0, sorted[0].data_points[0].z || 0] :
                defaultValue;
        }

        // 時間が最後のキーフレーム以降
        if (time >= sorted[sorted.length - 1].time) {
            const last = sorted[sorted.length - 1];
            return last.data_points[0] ?
                [last.data_points[0].x || 0, last.data_points[0].y || 0, last.data_points[0].z || 0] :
                defaultValue;
        }

        // 補間が必要
        for (let i = 0; i < sorted.length - 1; i++) {
            if (time >= sorted[i].time && time <= sorted[i + 1].time) {
                const t = (time - sorted[i].time) / (sorted[i + 1].time - sorted[i].time);
                const from = sorted[i].data_points[0];
                const to = sorted[i + 1].data_points[0];

                return [
                    lerp(parseFloat(from.x) || 0, parseFloat(to.x) || 0, t),
                    lerp(parseFloat(from.y) || 0, parseFloat(to.y) || 0, t),
                    lerp(parseFloat(from.z) || 0, parseFloat(to.z) || 0, t)
                ];
            }
        }

        return defaultValue;
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    /**
     * 度をラジアンに変換
     */
    function degToRad(deg) {
        return deg * Math.PI / 180;
    }

    /**
     * 3D回転行列を使ってポイントを原点中心に回転
     * @param {Array} point - [x, y, z]
     * @param {Array} rotation - [rx, ry, rz] 度単位
     * @returns {Array} 回転後の座標
     */
    function rotatePoint(point, rotation) {
        const [x, y, z] = point;
        const [rx, ry, rz] = rotation.map(degToRad);

        // X軸回転
        let y1 = y * Math.cos(rx) - z * Math.sin(rx);
        let z1 = y * Math.sin(rx) + z * Math.cos(rx);
        let x1 = x;

        // Y軸回転
        let x2 = x1 * Math.cos(ry) + z1 * Math.sin(ry);
        let z2 = -x1 * Math.sin(ry) + z1 * Math.cos(ry);
        let y2 = y1;

        // Z軸回転
        let x3 = x2 * Math.cos(rz) - y2 * Math.sin(rz);
        let y3 = x2 * Math.sin(rz) + y2 * Math.cos(rz);
        let z3 = z2;

        return [x3, y3, z3];
    }

    /**
     * グループの原点を中心にポイントを回転
     * @param {Array} point - [x, y, z]
     * @param {Array} origin - 回転原点 [ox, oy, oz]
     * @param {Array} rotation - [rx, ry, rz] 度単位
     * @returns {Array} 回転後の座標
     */
    function rotatePointAroundOrigin(point, origin, rotation) {
        // 原点からの相対座標
        const relative = [
            point[0] - origin[0],
            point[1] - origin[1],
            point[2] - origin[2]
        ];

        // 回転適用
        const rotated = rotatePoint(relative, rotation);

        // 原点座標に戻す
        return [
            rotated[0] + origin[0],
            rotated[1] + origin[1],
            rotated[2] + origin[2]
        ];
    }

    /**
     * オイラー角から3x3回転行列を作成（XYZ順序）
     * @param {Array} euler - [rx, ry, rz] 度単位
     * @returns {Array} 3x3回転行列（9要素の1次元配列）
     */
    function eulerToMatrix(euler) {
        const [rx, ry, rz] = euler.map(degToRad);
        const cx = Math.cos(rx), sx = Math.sin(rx);
        const cy = Math.cos(ry), sy = Math.sin(ry);
        const cz = Math.cos(rz), sz = Math.sin(rz);

        // XYZ順序の回転行列
        return [
            cy * cz, cy * sz, -sy,
            sx * sy * cz - cx * sz, sx * sy * sz + cx * cz, sx * cy,
            cx * sy * cz + sx * sz, cx * sy * sz - sx * cz, cx * cy
        ];
    }

    /**
     * 2つの3x3回転行列を乗算
     * @returns {Array} 結果の3x3行列
     */
    function multiplyMatrices(a, b) {
        const result = [];
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                let sum = 0;
                for (let k = 0; k < 3; k++) {
                    sum += a[i * 3 + k] * b[k * 3 + j];
                }
                result.push(sum);
            }
        }
        return result;
    }

    /**
     * 3x3回転行列からオイラー角を抽出（XYZ順序）
     * @param {Array} m - 3x3回転行列
     * @returns {Array} [rx, ry, rz] 度単位
     */
    function matrixToEuler(m) {
        let rx, ry, rz;

        // m[2] = -sin(ry)
        const sy = -m[2];
        if (sy >= 1) {
            ry = Math.PI / 2;
            rx = Math.atan2(m[3], m[4]);
            rz = 0;
        } else if (sy <= -1) {
            ry = -Math.PI / 2;
            rx = Math.atan2(-m[3], m[4]);
            rz = 0;
        } else {
            ry = Math.asin(sy);
            const cy = Math.cos(ry);
            rx = Math.atan2(m[5] / cy, m[8] / cy);
            rz = Math.atan2(m[1] / cy, m[0] / cy);
        }

        return [rx * 180 / Math.PI, ry * 180 / Math.PI, rz * 180 / Math.PI];
    }

    /**
     * 複数の回転を合成（行列乗算を使用）
     * @param {Array} rotations - [[rx1,ry1,rz1], [rx2,ry2,rz2], ...]
     * @returns {Array} 合成後のオイラー角 [rx, ry, rz]
     */
    function composeRotations(rotations) {
        // 単位行列から開始
        let result = [1, 0, 0, 0, 1, 0, 0, 0, 1];

        for (const rot of rotations) {
            if (rot[0] !== 0 || rot[1] !== 0 || rot[2] !== 0) {
                const matrix = eulerToMatrix(rot);
                result = multiplyMatrices(result, matrix);
            }
        }

        return matrixToEuler(result);
    }





    // ============================================
    // グループ名 条件式パーサー & バリデーション
    // ============================================

    function isBezierGroupName(name) {
        return /^\[bezier\.(start|end|handle|curve)[.=]/i.test((name || '').trim());
    }

    function findFirstTopBracket(str) {
        for (let i = 0; i < str.length; i++) {
            if (str[i] === '[') return i;
        }
        return -1;
    }

    function findMatchingBracket(str, openPos) {
        let depth = 0;
        for (let i = openPos; i < str.length; i++) {
            if (str[i] === '[') depth++;
            else if (str[i] === ']') {
                depth--;
                if (depth === 0) return i;
            }
        }
        return -1;
    }

    function splitTopLevelComma(str) {
        const parts = [];
        let depth = 0;
        let start = 0;
        for (let i = 0; i < str.length; i++) {
            if (str[i] === '[') depth++;
            else if (str[i] === ']') depth--;
            else if (str[i] === ',' && depth === 0) {
                parts.push(str.substring(start, i));
                start = i + 1;
            }
        }
        parts.push(str.substring(start));
        return parts.map(p => p.trim()).filter(p => p.length > 0);
    }

    function parseConditionAtom(token, negate) {
        if (token.startsWith('floats.')) {
            const rest = token.substring('floats.'.length);
            const eqIdx = rest.indexOf('=');
            if (eqIdx === -1) {
                return { node: null, error: t('cond.err.floats_format', { token }) };
            }
            const indexStr = rest.substring(0, eqIdx).trim();
            const rangeStr = rest.substring(eqIdx + 1).trim();
            const index = parseInt(indexStr, 10);
            if (isNaN(index) || index < 0 || String(index) !== indexStr) {
                return { node: null, error: t('cond.err.floats_idx', { idx: indexStr }) };
            }
            let min = null, max = null;
            const doubleDotIdx = rangeStr.indexOf('..');
            if (doubleDotIdx !== -1) {
                const minStr = rangeStr.substring(0, doubleDotIdx);
                const maxStr = rangeStr.substring(doubleDotIdx + 2);
                if (minStr.length > 0) {
                    min = parseFloat(minStr);
                    if (isNaN(min)) return { node: null, error: t('cond.err.floats_min', { val: minStr }) };
                }
                if (maxStr.length > 0) {
                    max = parseFloat(maxStr);
                    if (isNaN(max)) return { node: null, error: t('cond.err.floats_max', { val: maxStr }) };
                }
                if (min === null && max === null) {
                    return { node: null, error: t('cond.err.floats_empty_range') };
                }
            } else {
                const val = parseFloat(rangeStr);
                if (isNaN(val)) return { node: null, error: t('cond.err.floats_val', { val: rangeStr }) };
                min = val;
                max = val;
            }
            return { node: { type: 'floats', index, min, max, negate }, error: null };
        }
        if (token.startsWith('strings.')) {
            const rest = token.substring('strings.'.length);
            const eqIdx = rest.indexOf('=');
            if (eqIdx === -1) {
                return { node: null, error: t('cond.err.strings_format', { token }) };
            }
            const indexStr = rest.substring(0, eqIdx).trim();
            const valStr = rest.substring(eqIdx + 1).trim();
            const index = parseInt(indexStr, 10);
            if (isNaN(index) || index < 0 || String(index) !== indexStr) {
                return { node: null, error: t('cond.err.strings_idx', { idx: indexStr }) };
            }
            if (!valStr) {
                return { node: null, error: t('cond.err.strings_empty', { token }) };
            }
            return { node: { type: 'strings', index, value: valStr, negate }, error: null };
        }
        if (token.startsWith('flags.')) {
            const indexStr = token.substring('flags.'.length).trim();
            const index = parseInt(indexStr, 10);
            if (isNaN(index) || index < 0 || String(index) !== indexStr) {
                return { node: null, error: t('cond.err.flags_idx', { idx: indexStr }) };
            }
            return { node: { type: 'flags', index, negate }, error: null };
        }
        return { node: null, error: t('cond.err.unknown_atom', { token }) };
    }

    function parseConditionItem(item) {
        item = item.trim();
        if (item.length === 0) return { node: null, error: null };

        let negate = false;
        let rest = item;
        if (item.startsWith('!')) {
            negate = true;
            rest = item.substring(1).trim();
        }

        if (rest.startsWith('[')) {
            const groups = [];
            let pos = 0;
            const errors = [];

            while (pos < rest.length) {
                while (pos < rest.length && rest[pos] === ' ') pos++;
                if (pos >= rest.length) break;

                let blockNegate = false;
                if (rest[pos] === '!') {
                    blockNegate = true;
                    pos++;
                }

                if (rest[pos] !== '[') {
                    errors.push(t('cond.err.unexpected_char', { ch: rest[pos], pos }));
                    break;
                }

                const closePos = findMatchingBracket(rest, pos);
                if (closePos === -1) {
                    errors.push(t('cond.err.no_close_bracket', { tail: rest.substring(pos) }));
                    break;
                }

                const innerContent = rest.substring(pos + 1, closePos);
                const parsed = parseConditionList(innerContent);
                if (parsed.errors && parsed.errors.length > 0) {
                    errors.push(...parsed.errors);
                }
                if (parsed.node) {
                    if (blockNegate) {
                        if (parsed.node.type === 'and') {
                            parsed.node.negate = !parsed.node.negate;
                        } else {
                            groups.push({ type: 'and', conditions: [parsed.node], negate: true });
                            pos = closePos + 1;
                            continue;
                        }
                    }
                    groups.push(parsed.node);
                }
                pos = closePos + 1;
            }

            if (errors.length > 0) return { node: null, error: null, errors };
            if (groups.length === 0) return { node: null, error: null };

            let resultNode = (groups.length === 1) ? groups[0] : { type: 'or', groups };
            if (negate) {
                if (resultNode.type === 'and' || resultNode.type !== 'or') {
                    resultNode.negate = !resultNode.negate;
                } else {
                    resultNode = { type: 'and', conditions: [resultNode], negate: true };
                }
            }
            return { node: resultNode, error: null };
        }

        return parseConditionAtom(rest, negate);
    }

    function parseConditionList(content) {
        const errors = [];
        const conditions = [];
        const parts = splitTopLevelComma(content);

        for (const part of parts) {
            const result = parseConditionItem(part);
            if (result.error) errors.push(result.error);
            else if (result.errors && result.errors.length > 0) errors.push(...result.errors);
            if (result.node) conditions.push(result.node);
        }

        if (errors.length > 0) return { node: null, errors };
        if (conditions.length === 0) return { node: null, errors: [] };
        if (conditions.length === 1) return { node: conditions[0], errors: [] };
        return { node: { type: 'and', conditions, negate: false }, errors: [] };
    }

    function parseGroupConditions(groupName) {
        const name = groupName || '';
        if (isBezierGroupName(name)) {
            return { baseName: name, condition: null, errors: [] };
        }
        const openPos = findFirstTopBracket(name);
        if (openPos === -1) {
            return { baseName: name.trim(), condition: null, errors: [] };
        }
        const baseName = name.substring(0, openPos).trim();
        const closePos = findMatchingBracket(name, openPos);
        if (closePos === -1) {
            return {
                baseName,
                condition: null,
                errors: [t('cond.err.no_close_bracket', { tail: name.substring(openPos) })]
            };
        }
        const trailing = name.substring(closePos + 1).trim();
        if (trailing.startsWith('[')) {
            return {
                baseName,
                condition: null,
                errors: [t('cond.err.multiple_blocks', { name })]
            };
        }
        const innerContent = name.substring(openPos + 1, closePos);
        const parsed = parseConditionList(innerContent);
        return {
            baseName: baseName || name,
            condition: parsed.node,
            errors: parsed.errors || []
        };
    }

    function validateAllConditionSyntax() {
        const errorMessages = [];
        function checkGroup(group) {
            if (!group) return;
            if (!isBezierGroupName(group.name)) {
                const parsed = parseGroupConditions(group.name);
                if (parsed.errors && parsed.errors.length > 0) {
                    for (const err of parsed.errors) {
                        errorMessages.push(t('cond.err.group_prefix', { name: group.name, err }));
                    }
                }
            }
            if (group.children) {
                for (const child of group.children) {
                    if (child instanceof Group) checkGroup(child);
                }
            }
        }
        const rootGroup = findGroupByName('root');
        if (rootGroup) checkGroup(rootGroup);
        return { valid: errorMessages.length === 0, errorMessages };
    }

    function collectCubeConditions(cube, stopAtGroup) {
        const allConditions = [];
        let current = cube.parent;
        while (current && current instanceof Group && current !== stopAtGroup) {
            const parsed = parseGroupConditions(current.name);
            if (parsed.condition) {
                allConditions.push(parsed.condition);
            }
            current = current.parent;
        }
        if (allConditions.length === 0) return null;
        if (allConditions.length === 1) return allConditions[0];
        return { type: 'and', conditions: allConditions, negate: false };
    }

    function validateModelStructure() {
        const errors = [];

        // root グループチェック
        const rootGroup = findGroupByName('root');
        if (!rootGroup) {
            errors.push(t('validate.no_root'));
            return { valid: false, errors };
        }

        // idle アニメーションチェック
        const hasIdle = Animator.animations.some(anim => anim.name === 'idle');
        if (!hasIdle) {
            errors.push(t('validate.no_idle'));
        }

        // 条件式構文チェック
        const condValidation = validateAllConditionSyntax();
        if (!condValidation.valid) {
            errors.push(...condValidation.errorMessages);
        }

        // バニラシェーダー腕のバリデーション
        if (projectSettings.hand_mode === 'shader') {
            if (projectSettings.export_version !== '26.3') {
                errors.push(t('export.error.hand_shader_version'));
            }

            const { rightGroup, leftGroup } = findArmGroups(rootGroup);
            if (!rightGroup && !leftGroup) {
                errors.push(t('export.error.no_hand_group'));
            } else {
                if (rightGroup) {
                    const rCubes = getAllCubesInGroup(rightGroup);
                    if (rCubes.length === 0) {
                        errors.push(t('export.error.hand_multi_cubes', { side: 'right_hand', count: 0 }));
                    } else if (rCubes.length > 1) {
                        errors.push(t('export.error.hand_multi_cubes', { side: 'right_hand', count: rCubes.length }));
                    }
                }
                if (leftGroup) {
                    const lCubes = getAllCubesInGroup(leftGroup);
                    if (lCubes.length === 0) {
                        errors.push(t('export.error.hand_multi_cubes', { side: 'left_hand', count: 0 }));
                    } else if (lCubes.length > 1) {
                        errors.push(t('export.error.hand_multi_cubes', { side: 'left_hand', count: lCubes.length }));
                    }
                }
            }
        }

        return {
            valid: errors.length === 0,
            errors
        };
    }

    // ============================================
    // プログレスダイアログとバッチ処理
    // ============================================

    /**
     * プログレスダイアログを作成・表示
     * @param {string} title - ダイアログタイトル
     * @param {number} totalSteps - 合計ステップ数
     * @returns {Dialog} ダイアログオブジェクト
     */
    function createProgressDialog(title, totalSteps) {
        const dialog = new Dialog({
            id: 'export_progress',
            title: title,
            lines: [`
                <style>
                    #export_progress .dialog_content { padding: 16px; min-width: 400px; }
                    .progress-container { margin: 16px 0; }
                    .progress-bar { 
                        width: 100%; height: 24px; 
                        background: var(--color-back); 
                        border-radius: 4px; 
                        overflow: hidden;
                        border: 1px solid var(--color-border);
                    }
                    .progress-fill { 
                        height: 100%; 
                        background: linear-gradient(90deg, var(--color-accent), var(--color-bright_ui));
                        transition: width 0.15s ease-out;
                    }
                    .progress-text { 
                        text-align: center; 
                        margin-top: 8px; 
                        font-size: 13px;
                        color: var(--color-text);
                    }
                    .progress-message {
                        font-size: 11px;
                        color: var(--color-subtle_text);
                        margin-top: 4px;
                        text-align: center;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    #export_progress .dialog_close_button { display: none; }
                </style>
            `],
            component: {
                data: () => ({
                    current: 0,
                    total: totalSteps,
                    message: t('progress.preparing'),
                    cancelled: false
                }),
                computed: {
                    percent() {
                        return this.total > 0 ? Math.round((this.current / this.total) * 100) : 0;
                    }
                },
                template: `
                    <div>
                        <div class="progress-container">
                            <div class="progress-bar">
                                <div class="progress-fill" :style="{width: percent + '%'}"></div>
                            </div>
                            <div class="progress-text">{{ current.toLocaleString() }} / {{ total.toLocaleString() }} ({{ percent }}%)</div>
                            <div class="progress-message">{{ message }}</div>
                        </div>
                        <div style="text-align: right; margin-top: 16px;">
                            <button @click="cancelled = true" :disabled="cancelled">
                                {{ cancelled ? '${t('progress.cancelling')}' : '${t('progress.cancel')}' }}
                            </button>
                        </div>
                    </div>
                `
            },
            buttons: [],
            cancel_on_click_outside: false,
            onConfirm: () => false  // Enterキーで閉じない
        });
        dialog.show();
        return dialog;
    }

    /**
     * 非同期で遅延を挿入（UI更新のため）
     * @param {number} ms - 遅延ミリ秒
     */
    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * メインアニメーションに適用されるアニメーションブレンディング設定を取得
     */
    function getBlendAnimationsForMain(mainAnimName) {
        if (!projectSettings.blend_animations || !projectSettings.blend_animations.length) return [];
        return projectSettings.blend_animations.filter(b => {
            if (!b.animation_id || typeof b.floats_index !== 'number') return false;
            if (!b.apply_to) return false;
            const applyTo = Array.isArray(b.apply_to) ? b.apply_to : [b.apply_to];
            return applyTo.includes('*') || applyTo.includes(mainAnimName);
        });
    }

    /**
     * バッチ処理でファイルを書き込み
     * @param {Array} files - [{path, content, name}] の配列
     * @param {Object} vue - プログレスダイアログのVueインスタンス
     * @param {number} batchSize - 1バッチあたりのファイル数
     * @param {number} delayMs - バッチ間の遅延（ミリ秒）
     * @returns {Promise<boolean>} 完了: true, キャンセル: false
     */
    async function writeFilesBatch(files, vue, batchSize = 50, delayMs = 10) {
        for (let i = 0; i < files.length; i++) {
            if (vue.cancelled) {
                return false;
            }

            const file = files[i];
            writeJsonFile(file.path, file.content, file.isRawText);

            vue.current++;
            vue.message = file.name || path.basename(file.path);

            // バッチごとに遅延を入れてUIを更新
            if ((i + 1) % batchSize === 0) {
                await delay(delayMs);
            }
        }
        return true;
    }

    // ============================================
    // ベイク処理
    // ============================================

    /**
     * アニメーションをベイクしてフレームごとのモデルデータを生成
     * Blockbench Timeline APIを使用してアニメーションを再生し、mesh座標を取得
     */

    // --- BEZIER IK HELPERS ---
    function getGroupKeyframes(animation, group) {
        if (!animation || !group) return [];
        const animator = animation.animators[group.uuid];
        if (!animator) return [];
        let keyframes = [];
        if (animator.position) keyframes.push(...animator.position);
        if (animator.rotation) keyframes.push(...animator.rotation);
        if (animator.scale) keyframes.push(...animator.scale);
        return keyframes;
    }

    function interpolateKeyframes(keyframes, time, defaultValue) {
        if (!keyframes || keyframes.length === 0) return defaultValue;
        const sorted = [...keyframes].sort((a, b) => a.time - b.time);
        if (time <= sorted[0].time) return sorted[0].data_points[0] ? [sorted[0].data_points[0].x||0, sorted[0].data_points[0].y||0, sorted[0].data_points[0].z||0] : defaultValue;
        if (time >= sorted[sorted.length - 1].time) {
            const last = sorted[sorted.length - 1];
            return last.data_points[0] ? [last.data_points[0].x||0, last.data_points[0].y||0, last.data_points[0].z||0] : defaultValue;
        }
        for (let i = 0; i < sorted.length - 1; i++) {
            if (time >= sorted[i].time && time <= sorted[i + 1].time) {
                const t = (time - sorted[i].time) / (sorted[i + 1].time - sorted[i].time);
                const from = sorted[i].data_points[0];
                const to = sorted[i + 1].data_points[0];
                return [
                    lerp(parseFloat(from.x)||0, parseFloat(to.x)||0, t),
                    lerp(parseFloat(from.y)||0, parseFloat(to.y)||0, t),
                    lerp(parseFloat(from.z)||0, parseFloat(to.z)||0, t)
                ];
            }
        }
        return defaultValue;
    }

    function lerp(a, b, t) { return a + (b - a) * t; }

    function getGroupTransformAtTime(animation, group, time) {
        const transform = { origin: group.origin ? [...group.origin] : [0,0,0], position: [0,0,0], rotation: [0,0,0], scale: [1,1,1] };
        const animator = animation.animators[group.uuid];
        if (!animator) return transform;
        transform.position = interpolateKeyframes(animator.position, time, [0,0,0]);
        transform.rotation = interpolateKeyframes(animator.rotation, time, [0,0,0]);
        transform.scale = interpolateKeyframes(animator.scale, time, [1,1,1]);
        return transform;
    }

    function getGlobalMatrixAtTime(animation, node, time) {
          if (node.mesh) {
              node.mesh.updateMatrixWorld(true);
              const matrix = new THREE.Matrix4().copy(node.mesh.matrixWorld);
              const invOriginMat = new THREE.Matrix4().makeTranslation(-node.origin[0], -node.origin[1], -node.origin[2]);
              matrix.multiply(invOriginMat);
              return matrix;
          }
          let current = node;
        let path = [];
        while (current) {
            path.push(current);
            if (!current.parent || current.parent === 'root') break;
            current = current.parent;
        }
        path.reverse();
        let matrix = new THREE.Matrix4();
        for (const grp of path) {
            if (!(grp instanceof Group)) continue;
            const t = getGroupTransformAtTime(animation, grp, time);
            const originMat = new THREE.Matrix4().makeTranslation(grp.origin[0], grp.origin[1], grp.origin[2]);
            let basePos = grp.position || [0, 0, 0];
            let posX = basePos[0] + t.position[0];
            let posY = basePos[1] + t.position[1];
            let posZ = basePos[2] + t.position[2];
            const animPosMat = new THREE.Matrix4().makeTranslation(posX, posY, posZ);
            
            let baseRot = grp.rotation || [0, 0, 0];
            let rotX = baseRot[0] + t.rotation[0];
            let rotY = baseRot[1] + t.rotation[1];
            let rotZ = baseRot[2] + t.rotation[2];
            
            const euler = new THREE.Euler(rotX*Math.PI/180, rotY*Math.PI/180, rotZ*Math.PI/180, 'ZYX');
            const animRotMat = new THREE.Matrix4().makeRotationFromEuler(euler);
            const animScaleMat = new THREE.Matrix4().scale(new THREE.Vector3(t.scale[0], t.scale[1], t.scale[2]));
            const invOriginMat = new THREE.Matrix4().makeTranslation(-grp.origin[0], -grp.origin[1], -grp.origin[2]);
            const localMat = new THREE.Matrix4();
            localMat.multiply(originMat).multiply(animPosMat).multiply(animRotMat).multiply(animScaleMat).multiply(invOriginMat);
            matrix.multiply(localMat);
            
            if (!grp._hasLogged) {
                grp._hasLogged = true;
                console.log("Group: " + grp.name);
                console.log("  My Matrix: ", matrix.elements);
                if (grp.mesh) {
                    grp.mesh.updateMatrixWorld(true);
                    console.log("  BB Matrix: ", grp.mesh.matrixWorld.elements);
                }
            }
        }
        return matrix;
    }

    function evaluateBezier(controlPoints, t) {
        const n = controlPoints.length - 1;
        let x = 0, y = 0, z = 0;
        
        function binomial(n, k) {
            let coeff = 1;
            for (let i = n - k + 1; i <= n; i++) coeff *= i;
            for (let i = 1; i <= k; i++) coeff /= i;
            return coeff;
        }

        for (let i = 0; i <= n; i++) {
            let coeff = binomial(n, i) * Math.pow(1 - t, n - i) * Math.pow(t, i);
            x += coeff * controlPoints[i][0];
            y += coeff * controlPoints[i][1];
            z += coeff * controlPoints[i][2];
        }
        return { pos: [x, y, z] };
    }

    function getSplineLUT(controlPoints) {
        let lut = [];
        let totalLength = 0;
        let steps = 100 * Math.max(1, controlPoints.length - 1);
        let prevPos = evaluateBezier(controlPoints, 0).pos;
        lut.push({ t: 0, dist: 0 });
        for (let i = 1; i <= steps; i++) {
            let t = i / steps;
            let currentPos = evaluateBezier(controlPoints, t).pos;
            let d = Math.hypot(currentPos[0]-prevPos[0], currentPos[1]-prevPos[1], currentPos[2]-prevPos[2]);
            totalLength += d;
            lut.push({ t: t, dist: totalLength });
            prevPos = currentPos;
        }
        return { lut, totalLength };
    }

    function mapDistanceToT(lut, targetDist) {
        if (targetDist <= 0) return 0;
        if (targetDist >= lut[lut.length - 1].dist) return 1;
        for (let i = 0; i < lut.length - 1; i++) {
            if (targetDist >= lut[i].dist && targetDist <= lut[i+1].dist) {
                let dRange = lut[i+1].dist - lut[i].dist;
                if (dRange === 0) return lut[i].t;
                let fraction = (targetDist - lut[i].dist) / dRange;
                return lut[i].t + fraction * (lut[i+1].t - lut[i].t);
            }
        }
        return 1;
    }

    function getSphereIntersection(controlPoints, startT, radius) {
        let t = startT;
        let step = 0.01;
        const startState = evaluateBezier(controlPoints, startT);
        const startPos = startState.pos;
        while (t <= 1.0) {
            const pos = evaluateBezier(controlPoints, t).pos;
            const dist = Math.hypot(pos[0]-startPos[0], pos[1]-startPos[1], pos[2]-startPos[2]);
            if (dist >= radius) {
                let tMin = t - step;
                if (tMin < startT) tMin = startT;
                let tMax = t;
                let tMid = tMin;
                for (let i=0; i<10; i++) {
                    tMid = (tMin + tMax) / 2;
                    const pMid = evaluateBezier(controlPoints, tMid).pos;
                    const dMid = Math.hypot(pMid[0]-startPos[0], pMid[1]-startPos[1], pMid[2]-startPos[2]);
                    if (dMid < radius) tMin = tMid;
                    else tMax = tMid;
                }
                return tMid;
            }
            t += step;
        }
        return 1.0; 
    }

    function scaleControlPoints(controlPoints, K) {
        if (controlPoints.length <= 2) return controlPoints.map(p => p.slice());
        
        const p0 = controlPoints[0];
        const pn = controlPoints[controlPoints.length - 1];
        const n = controlPoints.length - 1;
        
        let newCPs = [p0.slice()];
        
        for (let i = 1; i < n; i++) {
            const cp = controlPoints[i];
            const linePoint = [
                p0[0] + (pn[0] - p0[0]) * (i / n),
                p0[1] + (pn[1] - p0[1]) * (i / n),
                p0[2] + (pn[2] - p0[2]) * (i / n)
            ];
            newCPs.push([
                linePoint[0] + (cp[0] - linePoint[0]) * K,
                linePoint[1] + (cp[1] - linePoint[1]) * K,
                linePoint[2] + (cp[2] - linePoint[2]) * K
            ]);
        }
        newCPs.push(pn.slice());
        return newCPs;
    }

    function setKeyframeData(animator, channel, time, value, interpolation) {
        if (!animator) return;
        let kf = null;
        if (animator[channel] && Array.isArray(animator[channel])) {
            kf = animator[channel].find(k => Math.abs(k.time - time) < 0.001);
        }
        if (!kf) {
            if (typeof animator.createKeyframe === 'function') {
                kf = animator.createKeyframe({x: value[0], y: value[1], z: value[2]}, time, channel, false, false);
            } else {
                kf = new Keyframe({channel: channel, time: time, interpolation: interpolation || 'linear'}, animator.uuid);
                animator.addKeyframe(kf);
            }
        }
        if (kf) {
            kf.interpolation = interpolation || 'linear';
            if (typeof kf.extend === 'function') {
                kf.extend({
                    data_points: [{x: value[0], y: value[1], z: value[2]}]
                });
            } else if (kf.data_points && kf.data_points[0]) {
                kf.data_points[0].x = value[0];
                kf.data_points[0].y = value[1];
                kf.data_points[0].z = value[2];
            }
        }
    }

    async function bakeBezierCurve() {
        try {
            if (!Format || Format.id !== FORMAT_ID) return;
            const animation = Animator.selected;
            if (!animation) {
                Blockbench.showQuickMessage(t('bezier.no_anim'), 2000);
                return;
            }

            function getFirstCubeCenter(node) {
                if (node instanceof Cube) {
                    return new THREE.Vector3(
                        node.from[0] + (node.to[0] - node.from[0]) / 2,
                        node.from[1] + (node.to[1] - node.from[1]) / 2,
                        node.from[2] + (node.to[2] - node.from[2]) / 2
                    );
                }
                if (node.children) {
                    for (let child of node.children) {
                        let center = getFirstCubeCenter(child);
                        if (center) return center;
                    }
                }
                return null;
            }

            const curveMap = new Map();
            function parseNode(node) {
                if (node instanceof Group) {
                    const startMatch = node.name.match(/^\[bezier\.start\.(.+?)\]$/);
                    const endMatch = node.name.match(/^\[bezier\.end\.(.+?)\]$/);
                    const handleMatch = node.name.match(/^\[bezier\.handle\.(.+?)\]$/);
                    const curveMatch = node.name.match(/^\[bezier\.curve=(.+?)\]$/);

                    if (startMatch) {
                        const id = startMatch[1];
                        if (!curveMap.has(id)) curveMap.set(id, { start: [], end: [], handle: [], curve: [] });
                        curveMap.get(id).start.push(node);
                    } else if (endMatch) {
                        const id = endMatch[1];
                        if (!curveMap.has(id)) curveMap.set(id, { start: [], end: [], handle: [], curve: [] });
                        curveMap.get(id).end.push(node);
                    } else if (handleMatch) {
                        const id = handleMatch[1];
                        if (!curveMap.has(id)) curveMap.set(id, { start: [], end: [], handle: [], curve: [] });
                        curveMap.get(id).handle.push(node);
                    } else if (curveMatch) {
                        const id = curveMatch[1];
                        if (!curveMap.has(id)) curveMap.set(id, { start: [], end: [], handle: [], curve: [] });
                        curveMap.get(id).curve.push(node);
                    }
                    node.children.forEach(child => parseNode(child));
                }
            }
            Outliner.root.forEach(child => parseNode(child));

            console.log("=== BEZIER BAKE DEBUG ===");
            for (const [id, nodes] of curveMap.entries()) {
                console.log(`ID: ${id}`);
                console.log(`  start: ${nodes.start.length ? nodes.start[0].origin : 'none'}`);
                console.log(`  end: ${nodes.end.length ? nodes.end[0].origin : 'none'}`);
            }

            Undo.initEdit({ outliner: true, animations: [animation] });
              
              let totalSteps = 0;
              for (const [id, nodes] of curveMap.entries()) {
                  if (nodes.start.length !== 1 || nodes.end.length !== 1 || nodes.curve.length < 1) continue;
                  let timeSet = new Set();
                  getGroupKeyframes(animation, nodes.start[0]).forEach(kf => timeSet.add(kf.time));
                  getGroupKeyframes(animation, nodes.end[0]).forEach(kf => timeSet.add(kf.time));
                  nodes.handle.forEach(handle => getGroupKeyframes(animation, handle).forEach(kf => timeSet.add(kf.time)));
                  let baseTimes = Array.from(timeSet);
                  if (baseTimes.length === 0) baseTimes = [0];
                  let minTime = Math.min(...baseTimes);
                  let maxTime = Math.max(...baseTimes);
                  const FPS = animation.snapping || 24;
                  totalSteps += (Math.ceil((maxTime - minTime) * FPS) + 1) * nodes.curve.length;
              }
              
              let progressDialog = null;
              let currentStep = 0;
              if (totalSteps > 0) {
                  progressDialog = createProgressDialog(t('bezier.baking_title'), totalSteps);
              }
              
              let bakedCount = 0;

            for (const [id, nodes] of curveMap.entries()) {
                if (nodes.start.length !== 1 || nodes.end.length !== 1 || nodes.curve.length < 1) {
                    Blockbench.showMessageBox({
                        title: 'Bezier IK Error',
                        message: t('bezier.invalid_group', {
                            id,
                            start: nodes.start.length,
                            end: nodes.end.length,
                            curve: nodes.curve.length
                        }),
                        buttons: ['OK']
                    });
                    console.warn(`Skipping bezier curve ID ${id}: Invalid structure`);
                    continue;
                }

                const startNode = nodes.start[0];
                const endNode = nodes.end[0];
                const handleNodes = nodes.handle; 
                
                for (const curveGroup of nodes.curve) {
                    function getGroupSortAxis(group) {
                        let min = [Infinity, Infinity, Infinity];
                        let max = [-Infinity, -Infinity, -Infinity];
                        let hasCube = false;
                        group.children.forEach(c => {
                            if (c instanceof Cube) {
                                hasCube = true;
                                for(let i=0;i<3;i++) {
                                    min[i] = Math.min(min[i], c.from[i], c.to[i]);
                                    max[i] = Math.max(max[i], c.from[i], c.to[i]);
                                }
                            } else if (c instanceof Group) {
                                c.children.forEach(gc => {
                                    if (gc instanceof Cube) {
                                        hasCube = true;
                                        for(let i=0;i<3;i++) {
                                            min[i] = Math.min(min[i], gc.from[i], gc.to[i]);
                                            max[i] = Math.max(max[i], gc.from[i], gc.to[i]);
                                        }
                                    }
                                });
                            }
                        });
                        if (!hasCube) return 2; // fallback Z
                        let extents = [max[0]-min[0], max[1]-min[1], max[2]-min[2]];
                        if (extents[1] >= extents[0] && extents[1] >= extents[2]) return 1; // Y axis
                        if (extents[0] >= extents[1] && extents[0] >= extents[2]) return 0; // X axis
                        return 2; // Z axis
                    }

                    let sortAxis = getGroupSortAxis(curveGroup);

                    let segments = [];
                    curveGroup.children.forEach(child => {
                        if (child instanceof Group) segments.push(child);
                    });

                    segments.sort((a, b) => {
                        let posA = a.origin[sortAxis];
                        let posB = b.origin[sortAxis];
                        return posA - posB;
                    });
                    if (segments.length === 0) continue;

                    let distances = [];
                    let totalChainLength = 0;
                    for (let i = 0; i < segments.length - 1; i++) {
                        const s1 = segments[i];
                        const s2 = segments[i + 1];
                        const dx = s2.origin[0] - s1.origin[0];
                        const dy = s2.origin[1] - s1.origin[1];
                        const dz = s2.origin[2] - s1.origin[2];
                        const d = Math.hypot(dx, dy, dz);
                        distances.push(d);
                        totalChainLength += d;
                    }
                    if (totalChainLength === 0) {
                        Blockbench.showMessageBox({
                            title: 'Bezier IK Error',
                            message: t('bezier.overlapping_pivots', { id }),
                            buttons: ['OK']
                        });
                        continue;
                    }

                    const keyframesStart = getGroupKeyframes(animation, startNode);
                    const keyframesEnd = getGroupKeyframes(animation, endNode);
                    let timeSet = new Set();
                    keyframesStart.forEach(kf => timeSet.add(kf.time));
                    keyframesEnd.forEach(kf => timeSet.add(kf.time));
                    handleNodes.forEach(handle => {
                        getGroupKeyframes(animation, handle).forEach(kf => timeSet.add(kf.time));
                    });

                    let baseTimes = Array.from(timeSet).sort((a, b) => a - b);
                    if (baseTimes.length === 0) baseTimes = [0];
                    
                    let minTime = baseTimes[0];
                    let maxTime = baseTimes[baseTimes.length - 1];
                    let denseTimes = new Set(baseTimes);
                    const FPS = animation.snapping || 24;
                    const step = 1.0 / FPS;
                    
                    // Bake densely based on animation snapping
                    for (let t = minTime; t <= maxTime; t += step) {
                        denseTimes.add(Math.round(t * 1000) / 1000);
                    }
                    
                    let times = Array.from(denseTimes).sort((a, b) => a - b);

                    function makeEulerContinuous(currentEuler, prevEuler) {
                        const PI2 = Math.PI * 2;
                        let x = currentEuler.x;
                        let y = currentEuler.y;
                        let z = currentEuler.z;

                        x = x + Math.round((prevEuler.x - x) / PI2) * PI2;
                        y = y + Math.round((prevEuler.y - y) / PI2) * PI2;
                        z = z + Math.round((prevEuler.z - z) / PI2) * PI2;

                        let fx = x > 0 ? x - Math.PI : x + Math.PI;
                        let fy = Math.PI - y;
                        let fz = z > 0 ? z - Math.PI : z + Math.PI;

                        fx = fx + Math.round((prevEuler.x - fx) / PI2) * PI2;
                        fy = fy + Math.round((prevEuler.y - fy) / PI2) * PI2;
                        fz = fz + Math.round((prevEuler.z - fz) / PI2) * PI2;

                        const distNormal = Math.abs(x - prevEuler.x) + Math.abs(y - prevEuler.y) + Math.abs(z - prevEuler.z);
                        const distFlipped = Math.abs(fx - prevEuler.x) + Math.abs(fy - prevEuler.y) + Math.abs(fz - prevEuler.z);

                        if (distFlipped < distNormal) {
                            currentEuler.set(fx, fy, fz, currentEuler.order);
                        } else {
                            currentEuler.set(x, y, z, currentEuler.order);
                        }
                    }

                    const originalTime = Timeline.time;
                    let previousEulers = {};

                    for (const time of times) {
                        if (progressDialog) {
                            if (progressDialog.content_vue.cancelled) {
                                progressDialog.hide();
                                Undo.cancelEdit('bake_bezier');
                                return;
                            }
                            progressDialog.content_vue.current = ++currentStep;
                            progressDialog.content_vue.message = `Baking ID: [${id}] Time: ${time.toFixed(3)}s`;
                            if (currentStep % 5 === 0) await new Promise(r => setTimeout(r, 1));
                        }
                        Timeline.time = time;
                        
                        let interpolation = 'linear';

                        if (typeof Animator !== 'undefined' && Animator.preview) {
                            Animator.preview();
                        }
                        if (startNode.mesh) startNode.mesh.updateMatrixWorld(true);
                        if (endNode.mesh) endNode.mesh.updateMatrixWorld(true);
                        
                        let startLocalPos = new THREE.Vector3();
                        let startCubeCenter = getFirstCubeCenter(startNode);
                        if (startCubeCenter) {
                            startLocalPos.copy(startCubeCenter).sub(new THREE.Vector3().fromArray(startNode.origin));
                        }
                        
                        let endLocalPos = new THREE.Vector3();
                        let endCubeCenter = getFirstCubeCenter(endNode);
                        if (endCubeCenter) {
                            endLocalPos.copy(endCubeCenter).sub(new THREE.Vector3().fromArray(endNode.origin));
                        }
                        
                        const startPos = startNode.mesh ? startLocalPos.applyMatrix4(startNode.mesh.matrixWorld) : new THREE.Vector3();
                        const endPos = endNode.mesh ? endLocalPos.applyMatrix4(endNode.mesh.matrixWorld) : new THREE.Vector3();
                        
                        let handlePositions = [];
                        handleNodes.forEach(handle => {
                            if (handle.mesh) handle.mesh.updateMatrixWorld(true);
                            
                            let handleLocalPos = new THREE.Vector3();
                            let handleCubeCenter = getFirstCubeCenter(handle);
                            if (handleCubeCenter) {
                                handleLocalPos.copy(handleCubeCenter).sub(new THREE.Vector3().fromArray(handle.origin));
                            }
                            
                            const hPos = handle.mesh ? handleLocalPos.applyMatrix4(handle.mesh.matrixWorld) : new THREE.Vector3();
                            handlePositions.push(hPos);
                        });

                        let baseControlPoints = [ [startPos.x, startPos.y, startPos.z] ];
                        handlePositions.forEach(hp => {
                            baseControlPoints.push([hp.x, hp.y, hp.z]);
                        });
                        baseControlPoints.push([endPos.x, endPos.y, endPos.z]);

                        const directDist = Math.hypot(endPos.x - startPos.x, endPos.y - startPos.y, endPos.z - startPos.z);
                        let bestK = 1.0;
                        let useGapMode = false;
                        
                        if (directDist >= totalChainLength) {
                            useGapMode = true;
                        } else {
                            let kMin = 0.1;
                            let kMax = 20.0;
                            for (let i = 0; i < 15; i++) {
                                let kMid = (kMin + kMax) / 2;
                                let testCurve = scaleControlPoints(baseControlPoints, kMid);
                                let currentT = 0;
                                let reachedEnd = false;
                                for (let j = 0; j < distances.length; j++) {
                                    currentT = getSphereIntersection(testCurve, currentT, distances[j]);
                                    if (currentT >= 0.999) { reachedEnd = true; break; }
                                }
                                if (reachedEnd) kMin = kMid;
                                else { kMax = kMid; bestK = kMid; }
                            }
                        }

                        let finalControlPoints = scaleControlPoints(baseControlPoints, bestK);
                        let segmentTargets = [];
                        
                        if (useGapMode) {
                            const { lut, totalLength } = getSplineLUT(finalControlPoints);
                            let segmentFractions = [0];
                            let cumulativeDist = 0;
                            for (let d of distances) {
                                cumulativeDist += d;
                                segmentFractions.push(cumulativeDist / totalChainLength);
                            }
                            for (let i=0; i<segments.length; i++) {
                                const targetDist = segmentFractions[i] * totalLength;
                                const t = mapDistanceToT(lut, targetDist);
                                segmentTargets.push(evaluateBezier(finalControlPoints, t).pos);
                            }
                        } else {
                            let currentT = 0;
                            segmentTargets.push(evaluateBezier(finalControlPoints, currentT).pos);
                            for (let d of distances) {
                                currentT = getSphereIntersection(finalControlPoints, currentT, d);
                                segmentTargets.push(evaluateBezier(finalControlPoints, currentT).pos);
                            }
                        }
                        
                        segmentTargets.push([endPos.x, endPos.y, endPos.z]);

                    const parentWorldMat = getGlobalMatrixAtTime(animation, curveGroup, time);
                    const invParentWorldMat = parentWorldMat.clone().invert();

                    const startWorldMat = getGlobalMatrixAtTime(animation, startNode, time);
                    const endWorldMat = getGlobalMatrixAtTime(animation, endNode, time);
                    const startQuat = new THREE.Quaternion().setFromRotationMatrix(startWorldMat);
                    const endQuat = new THREE.Quaternion().setFromRotationMatrix(endWorldMat);

                    segments.forEach((segment, index) => {
                        const currentPos = segmentTargets[index];
                        const nextPos = segmentTargets[index + 1];
                        const tangent = new THREE.Vector3(nextPos[0] - currentPos[0], nextPos[1] - currentPos[1], nextPos[2] - currentPos[2]).normalize();
                        if (tangent.lengthSq() === 0) tangent.set(0,1,0);
                        
                        const tFraction = segments.length > 1 ? index / (segments.length - 1) : 0;
                        const targetQuat = startQuat.clone().slerp(endQuat, tFraction);
                        
                        const referenceUp = new THREE.Vector3(0, 1, 0);
                        let interpUp = referenceUp.applyQuaternion(targetQuat).normalize();
                        
                        let fwd = tangent;
                        let up = interpUp;
                        up = up.clone().sub(fwd.clone().multiplyScalar(up.dot(fwd))).normalize();
                        if (up.lengthSq() < 0.001) {
                            let temp = new THREE.Vector3(1, 0, 0);
                            if (Math.abs(fwd.dot(temp)) > 0.9) temp.set(0, 0, 1);
                            up = temp.sub(fwd.clone().multiplyScalar(temp.dot(fwd))).normalize();
                        }
                        let right = new THREE.Vector3().crossVectors(up, fwd).normalize();
                        
                        let rotMat = new THREE.Matrix4();
                        if (sortAxis === 1) { 
                            // Y-axis layout: Y is Forward, -Z (North) is Up
                            rotMat.makeBasis(right, fwd, up.clone().negate());
                        } else if (sortAxis === 0) { 
                            // X-axis layout: X is Forward, +Y (Top) is Up
                            rotMat.makeBasis(fwd, up, right.clone().negate());
                        } else { 
                            // Z-axis layout: Z is Forward, +Y (Top) is Up
                            rotMat.makeBasis(right, up, fwd);
                        }

                        // NEW: Preserve individual segment rotation from Edit screen
                        const segRot = segment.rotation || [0, 0, 0];
                        const segEditEuler = new THREE.Euler(
                            segRot[0] * Math.PI / 180,
                            segRot[1] * Math.PI / 180,
                            segRot[2] * Math.PI / 180,
                            'ZYX'
                        );
                        const segEditRotMat = new THREE.Matrix4().makeRotationFromEuler(segEditEuler);
                        rotMat.multiply(segEditRotMat);

                        // targetWorldMat = T(currentPos) * rotMat
                        const targetWorldMat = new THREE.Matrix4().copy(rotMat);
                        targetWorldMat.setPosition(currentPos[0], currentPos[1], currentPos[2]);

                        let parentWorldMat = new THREE.Matrix4();
                        let parentOrigin = [0, 0, 0];
                        if (segment.parent && segment.parent instanceof Group) {
                            parentWorldMat = getGlobalMatrixAtTime(animation, segment.parent, time);
                            parentOrigin = segment.parent.origin;
                        }
                        const invParentWorldMat = parentWorldMat.clone().invert();

                        // localTarget = invParentWorldMat * targetWorldMat
                        const localTarget = new THREE.Matrix4();
                        localTarget.multiplyMatrices(invParentWorldMat, targetWorldMat);

                        let segPos = new THREE.Vector3();
                        let segQuat = new THREE.Quaternion();
                        let segScale = new THREE.Vector3();
                        localTarget.decompose(segPos, segQuat, segScale);

                        let segEuler = new THREE.Euler().setFromQuaternion(segQuat, 'ZYX');
                        
                        if (previousEulers[segment.uuid]) {
                            makeEulerContinuous(segEuler, previousEulers[segment.uuid]);
                        }
                        previousEulers[segment.uuid] = segEuler.clone();

                        const basePos = segment.position || [0, 0, 0];
                        const tx = segPos.x - segment.origin[0] - basePos[0];
                        const ty = segPos.y - segment.origin[1] - basePos[1];
                        const tz = segPos.z - segment.origin[2] - basePos[2];

                        const baseRot = segment.rotation || [0, 0, 0];
                        const rx = THREE.MathUtils.radToDeg(segEuler.x) - baseRot[0];
                        const ry = THREE.MathUtils.radToDeg(segEuler.y) - baseRot[1];
                        const rz = THREE.MathUtils.radToDeg(segEuler.z) - baseRot[2];

                        const animator = animation.getBoneAnimator(segment);
                        setKeyframeData(animator, 'position', time, [tx, ty, tz], interpolation);
                        setKeyframeData(animator, 'rotation', time, [rx, ry, rz], interpolation);
                    });
                    }
                }
                
                bakedCount++;
            }

            if (progressDialog) {
                if (typeof progressDialog.close === 'function') progressDialog.close();
                else if (typeof progressDialog.hide === 'function') progressDialog.hide();
            }
            if (bakedCount > 0) {
                Undo.finishEdit('bake_bezier');
                if (typeof updateKeyframeSelection === 'function') updateKeyframeSelection();
                if (typeof Canvas !== 'undefined' && typeof Canvas.updateAllBones === 'function') Canvas.updateAllBones();
                if (typeof Animator !== 'undefined' && typeof Animator.preview === 'function') Animator.preview();
                Blockbench.showQuickMessage(t('bezier.baked_msg', { count: bakedCount }), 3000);
            } else {
                Undo.finishEdit('bake_bezier');
            }
        } catch (error) {
            console.error(error);
            Undo.finishEdit('bake_bezier');
            Blockbench.showQuickMessage(t('bezier.bake_error', { err: error }), 3000);
        }
    }

    function clearBezierCurve() {
        try {
            if (!Format || Format.id !== FORMAT_ID) return;
            const animation = Animator.selected;
            if (!animation) {
                Blockbench.showQuickMessage(t('bezier.no_anim'), 2000);
                return;
            }

            const curveMap = new Map();
            function parseNode(node) {
                if (node instanceof Group) {
                    const startMatch = node.name.match(/^\[bezier\.start\.(.+?)\]$/);
                    const endMatch = node.name.match(/^\[bezier\.end\.(.+?)\]$/);
                    const handleMatch = node.name.match(/^\[bezier\.handle\.(.+?)\]$/);
                    const curveMatch = node.name.match(/^\[bezier\.curve=(.+?)\]$/);

                    if (startMatch) {
                        const id = startMatch[1];
                        if (!curveMap.has(id)) curveMap.set(id, { start: [], end: [], handle: [], curve: [] });
                        curveMap.get(id).start.push(node);
                    } else if (endMatch) {
                        const id = endMatch[1];
                        if (!curveMap.has(id)) curveMap.set(id, { start: [], end: [], handle: [], curve: [] });
                        curveMap.get(id).end.push(node);
                    } else if (handleMatch) {
                        const id = handleMatch[1];
                        if (!curveMap.has(id)) curveMap.set(id, { start: [], end: [], handle: [], curve: [] });
                        curveMap.get(id).handle.push(node);
                    } else if (curveMatch) {
                        const id = curveMatch[1];
                        if (!curveMap.has(id)) curveMap.set(id, { start: [], end: [], handle: [], curve: [] });
                        curveMap.get(id).curve.push(node);
                    }
                    node.children.forEach(child => parseNode(child));
                }
            }
            Outliner.root.forEach(child => parseNode(child));
            
            let clearedCount = 0;

            Undo.initEdit({ outliner: true, animations: [animation] });

            for (const [id, nodes] of curveMap.entries()) {
                if (nodes.start.length !== 1 || nodes.end.length !== 1 || nodes.curve.length < 1) {
                    continue;
                }

                for (const curveGroup of nodes.curve) {
                    const segments = curveGroup.children.slice();
                    segments.push(curveGroup); // clear the curve parent itself
                    segments.forEach(segment => {
                        const animator = animation.getBoneAnimator(segment);
                        if (animator && animator.keyframes) {
                            animator.keyframes.slice().forEach(kf => kf.remove());
                        }
                    });
                }
                
                clearedCount++;
            }

            if (clearedCount > 0) {
                Undo.finishEdit('clear_bezier');
                if (typeof updateKeyframeSelection === 'function') updateKeyframeSelection();
                if (typeof Canvas !== 'undefined' && typeof Canvas.updateAllBones === 'function') Canvas.updateAllBones();
                if (typeof Animator !== 'undefined' && typeof Animator.preview === 'function') Animator.preview();
                Blockbench.showQuickMessage(t('bezier.cleared_msg', { count: clearedCount }), 3000);
            } else {
                Undo.finishEdit('clear_bezier');
            }
        } catch (error) {
            console.error(error);
            Undo.finishEdit('clear_bezier');
            Blockbench.showQuickMessage(t('bezier.clear_error', { err: error }), 3000);
        }
    }
    // --- END BEZIER IK HELPERS ---


    function isBezierHelper(cube) {
        let parent = cube.parent;
        while (parent && parent !== 'root') {
            if (parent.name) {
                const n = parent.name.toLowerCase();
                if (n.includes('bezier.start') || n.includes('bezier.end') || n.includes('bezier.handle')) {
                    return true;
                }
            }
            parent = parent.parent;
        }
        return false;
    }

    function collectExportCubes(rootGroup, handMode) {
        const exportCubes = {
            hand: { right: null, left: null },
            items: []
        };
        if (!rootGroup) return exportCubes;

        const { rightGroup, leftGroup, armGroups } = findArmGroups(rootGroup);
        if (handMode && handMode !== 'none') {
            if (rightGroup) {
                const cubes = getAllCubesInGroup(rightGroup).filter(c => c.mesh && c.export !== false && !isBezierHelper(c));
                if (cubes.length > 0) exportCubes.hand.right = cubes;
            }
            if (leftGroup) {
                const cubes = getAllCubesInGroup(leftGroup).filter(c => c.mesh && c.export !== false && !isBezierHelper(c));
                if (cubes.length > 0) exportCubes.hand.left = cubes;
            }
        }

        for (const child of rootGroup.children) {
            if (armGroups.includes(child)) continue;

            if (child instanceof Group && child.visibility) {
                const cubes = getAllCubesInGroup(child).filter(c => c.mesh && c.export !== false && !isBezierHelper(c));
                exportCubes.items.push(...cubes);
            } else if (child instanceof Cube && child.visibility && child.mesh && child.export !== false && !isBezierHelper(child)) {
                exportCubes.items.push(child);
            }
        }

        return exportCubes;
    }

    function computeCubeDisplayDataFromMesh(cube) {
        if (!cube || !cube.mesh) return null;

        const localCenter = new THREE.Vector3(
            (cube.from[0] + cube.to[0]) / 2,
            (cube.from[1] + cube.to[1]) / 2,
            (cube.from[2] + cube.to[2]) / 2
        );
        const origin = cube.origin
            ? new THREE.Vector3(cube.origin[0], cube.origin[1], cube.origin[2])
            : new THREE.Vector3(0, 0, 0);
        const localCenterRelative = localCenter.clone().sub(origin);

        const worldPos = new THREE.Vector3();
        const worldQuat = new THREE.Quaternion();
        const worldScale = new THREE.Vector3();
        cube.mesh.getWorldPosition(worldPos);
        cube.mesh.getWorldQuaternion(worldQuat);
        cube.mesh.getWorldScale(worldScale);

        const worldCenter = localCenterRelative.clone()
            .multiply(worldScale)
            .applyQuaternion(worldQuat)
            .add(worldPos);

        const euler = new THREE.Euler().setFromQuaternion(worldQuat, 'XYZ');
        const r7 = v => Math.round(v * 10000000) / 10000000;

        return {
            rotation: [
                euler.x * 180 / Math.PI,
                euler.y * 180 / Math.PI,
                euler.z * 180 / Math.PI
            ].map(r7),
            translation: [
                worldCenter.x,
                worldCenter.y - 8,
                worldCenter.z
            ].map(r7),
            scale: [1, 1, 1],
            worldScale: [worldScale.x, worldScale.y, worldScale.z].map(r7)
        };
    }

    function computeCurrentSceneTransformations(exportCubes, displaySlot = 'firstperson_righthand', includeHand = true) {
        const frameTransformations = {};
        if (!exportCubes) return frameTransformations;

        if (includeHand && exportCubes.hand && projectSettings.hand_mode && projectSettings.hand_mode !== 'none') {
            for (const side of ['right', 'left']) {
                const handCubes = exportCubes.hand[side];
                if (handCubes && handCubes.length > 0) {
                    for (let ci = 0; ci < handCubes.length; ci++) {
                        const displayData = computeCubeDisplayDataFromMesh(handCubes[ci]);
                        if (!displayData) continue;
                        const transformation = computeTransformationForFrame(displayData, displaySlot);
                        if (transformation) {
                            frameTransformations[`hand/${side}/${ci}`] = transformation;
                        }
                    }
                }
            }
        }

        if (exportCubes.items && exportCubes.items.length > 0) {
            for (let ci = 0; ci < exportCubes.items.length; ci++) {
                const displayData = computeCubeDisplayDataFromMesh(exportCubes.items[ci]);
                if (!displayData) continue;
                const transformation = computeTransformationForFrame(displayData, displaySlot);
                if (transformation) {
                    frameTransformations[`items/${ci}`] = transformation;
                }
            }
        }

        return frameTransformations;
    }

    async function sampleBlendBoneDeltas(blendAnim, fps) {
        const duration = blendAnim.length;
        const maxFrameIndex = Math.ceil(duration * fps);
        const frameDeltas = new Array(maxFrameIndex + 1);
        const affectedGroupSet = new Set();

        blendAnim.select();
        if (typeof Animator.showDefaultPose === 'function') {
            Animator.showDefaultPose(true);
        }
        Group.all.forEach(group => {
            if (group.mesh) {
                group.mesh.scale.set(1, 1, 1);
                group.mesh.position.set(0, 0, 0);
            }
        });

        const groupsWithMesh = Group.all.filter(g => g && g.mesh);
        const baseStates = new Map();

        for (let fi = 0; fi <= maxFrameIndex; fi++) {
            if (typeof Animator.showDefaultPose === 'function') {
                Animator.showDefaultPose(true);
            }
            Timeline.time = Math.min(fi / fps, duration);
            Animator.preview();

            if (fi === 0) {
                for (const g of groupsWithMesh) {
                    baseStates.set(g, {
                        pos: [g.mesh.position.x, g.mesh.position.y, g.mesh.position.z],
                        rot: [g.mesh.rotation.x, g.mesh.rotation.y, g.mesh.rotation.z],
                        scale: [g.mesh.scale.x, g.mesh.scale.y, g.mesh.scale.z]
                    });
                }
                frameDeltas[0] = [];
            } else {
                const deltas = [];
                for (const g of groupsWithMesh) {
                    const base = baseStates.get(g);
                    if (!base) continue;
                    const dPos = [
                        g.mesh.position.x - base.pos[0],
                        g.mesh.position.y - base.pos[1],
                        g.mesh.position.z - base.pos[2]
                    ];
                    const dRot = [
                        g.mesh.rotation.x - base.rot[0],
                        g.mesh.rotation.y - base.rot[1],
                        g.mesh.rotation.z - base.rot[2]
                    ];
                    const dScale = [
                        Math.abs(base.scale[0]) > 1e-8 ? g.mesh.scale.x / base.scale[0] : 1,
                        Math.abs(base.scale[1]) > 1e-8 ? g.mesh.scale.y / base.scale[1] : 1,
                        Math.abs(base.scale[2]) > 1e-8 ? g.mesh.scale.z / base.scale[2] : 1
                    ];

                    const hasPos = Math.abs(dPos[0]) > 1e-6 || Math.abs(dPos[1]) > 1e-6 || Math.abs(dPos[2]) > 1e-6;
                    const hasRot = Math.abs(dRot[0]) > 1e-6 || Math.abs(dRot[1]) > 1e-6 || Math.abs(dRot[2]) > 1e-6;
                    const hasScale = Math.abs(dScale[0] - 1) > 1e-6 || Math.abs(dScale[1] - 1) > 1e-6 || Math.abs(dScale[2] - 1) > 1e-6;

                    if (hasPos || hasRot || hasScale) {
                        deltas.push({ group: g, dPos, dRot, dScale });
                        affectedGroupSet.add(g);
                    }
                }
                frameDeltas[fi] = deltas;
            }

            if (fi % 5 === 0) await delay(0);
        }

        return {
            frameCount: maxFrameIndex + 1,
            frameDeltas,
            affectedGroups: [...affectedGroupSet]
        };
    }

    async function bakeBlendedTransformationsForFrame(rootGroup, exportCubes, blendLayerSamples, supportLefthand) {
        const rhByCombo = {};
        const lhByCombo = supportLefthand ? {} : null;
        if (!rootGroup || !rootGroup.mesh || !Array.isArray(blendLayerSamples) || blendLayerSamples.length === 0) {
            return { rhByCombo, lhByCombo };
        }

        const unionGroupSet = new Set();
        for (const layer of blendLayerSamples) {
            for (const g of (layer.affectedGroups || [])) {
                if (g && g.mesh) unionGroupSet.add(g);
            }
        }
        const savedStates = [...unionGroupSet].map(g => ({
            group: g,
            pos: g.mesh.position.clone(),
            rot: g.mesh.rotation.clone(),
            scale: g.mesh.scale.clone()
        }));

        const restoreSaved = () => {
            for (const st of savedStates) {
                st.group.mesh.position.copy(st.pos);
                st.group.mesh.rotation.copy(st.rot);
                st.group.mesh.scale.copy(st.scale);
            }
        };

        // 全ブレンドフレーム組み合わせを生成（全て0のメイン単体ケースは除外）
        const combos = [];
        const currentCombo = new Array(blendLayerSamples.length).fill(0);
        const buildCombos = (layerIdx) => {
            if (layerIdx >= blendLayerSamples.length) {
                if (currentCombo.some(v => v > 0)) {
                    combos.push(currentCombo.slice());
                }
                return;
            }
            const fc = blendLayerSamples[layerIdx].frameCount || 0;
            for (let bf = 0; bf < fc; bf++) {
                currentCombo[layerIdx] = bf;
                buildCombos(layerIdx + 1);
            }
        };
        buildCombos(0);

        try {
            for (let ci = 0; ci < combos.length; ci++) {
                const combo = combos[ci];
                restoreSaved();

                for (let li = 0; li < combo.length; li++) {
                    const bf = combo[li];
                    if (bf === 0) continue;
                    const deltas = blendLayerSamples[li].frameDeltas?.[bf];
                    if (!deltas) continue;
                    for (const delta of deltas) {
                        const mesh = delta.group?.mesh;
                        if (!mesh) continue;
                        mesh.position.x += delta.dPos[0];
                        mesh.position.y += delta.dPos[1];
                        mesh.position.z += delta.dPos[2];
                        mesh.rotation.x += delta.dRot[0];
                        mesh.rotation.y += delta.dRot[1];
                        mesh.rotation.z += delta.dRot[2];
                        mesh.scale.x *= delta.dScale[0];
                        mesh.scale.y *= delta.dScale[1];
                        mesh.scale.z *= delta.dScale[2];
                    }
                }

                rootGroup.mesh.updateMatrixWorld(true);
                const comboKey = combo.join(',');
                rhByCombo[comboKey] = computeCurrentSceneTransformations(exportCubes, 'firstperson_righthand', true);
                if (supportLefthand) {
                    lhByCombo[comboKey] = computeCurrentSceneTransformations(exportCubes, 'firstperson_lefthand', true);
                }

                if (ci % 40 === 39) await delay(0);
            }
        } finally {
            restoreSaved();
            rootGroup.mesh.updateMatrixWorld(true);
        }

        return { rhByCombo, lhByCombo };
    }

    async function bakeAnimation(animation, fps, onFrameBaked = null) {
        const frames = [];
        const duration = animation.length;
        const frameCount = Math.ceil(duration * fps);

        // アニメーションを選択
        animation.select();

        // 前のアニメーションの残留状態をクリア
        // Animator.preview()は現在のアニメーションにキーフレームが無い
        // グループのスケールをリセットしない場合があるため、
        // 事前に全グループのmeshスケールを手動で[1,1,1]に戻す
        Group.all.forEach(group => {
            if (group.mesh) {
                group.mesh.scale.set(1, 1, 1);
                group.mesh.position.set(0, 0, 0);
            }
        });
        Timeline.time = 0;
        Animator.preview();
        // 全キューブとグループのmeshのワールドマトリックスを強制再計算
        Cube.all.forEach(cube => {
            if (cube.mesh) cube.mesh.updateMatrixWorld(true);
        });
        Group.all.forEach(group => {
            if (group.mesh) group.mesh.updateMatrixWorld(true);
        });

        for (let i = 0; i <= frameCount; i++) {
            const time = Math.min(i / fps, duration);
            frames.push(bakeFrameWithMeshAPI(animation, time));
            if (onFrameBaked) {
                await onFrameBaked(i, time);
            }
            if (i % 5 === 0) await new Promise(r => setTimeout(r, 1));
        }

        return frames;
    }

    /**
     * 3人称用アニメーションベイク
     * rootグループの移動・回転を無視してフレームデータを生成
     */
    async function bakeAnimation_3P(animation, fps) {
        const frames = [];
        const duration = animation.length;
        const frameCount = Math.ceil(duration * fps);

        // idleアニメーションのframe 0でのrootの位置・回転・スケールを「3人称の基準」として取得
        // 各フレームではrootをこの基準値に固定し、アニメーションによる移動・回転・スケールを除去する
        const rootGroup = findGroupByName('root');
        const idleAnim = Animator.animations.find(a => a.name === 'idle') || animation;
        idleAnim.select();

        Group.all.forEach(group => {
            if (group.mesh) {
                group.mesh.scale.set(1, 1, 1);
                group.mesh.position.set(0, 0, 0);
            }
        });
        Timeline.time = 0;
        Animator.preview();
        Cube.all.forEach(cube => { if (cube.mesh) cube.mesh.updateMatrixWorld(true); });
        Group.all.forEach(group => { if (group.mesh) group.mesh.updateMatrixWorld(true); });

        const rootRestPosition = rootGroup?.mesh
            ? rootGroup.mesh.position.clone()
            : new THREE.Vector3(0, 0, 0);
        const rootRestRotation = rootGroup?.mesh
            ? new THREE.Euler().copy(rootGroup.mesh.rotation)
            : new THREE.Euler(0, 0, 0);
        const rootRestScale = rootGroup?.mesh
            ? rootGroup.mesh.scale.clone()
            : new THREE.Vector3(1, 1, 1);

        // ベイク対象のアニメーションを選択し直す
        animation.select();

        for (let i = 0; i <= frameCount; i++) {
            const time = Math.min(i / fps, duration);
            frames.push(bakeFrameWithMeshAPI_3P(time, rootRestPosition, rootRestRotation, rootRestScale));
            if (i % 5 === 0) await new Promise(r => setTimeout(r, 1));
        }

        return frames;
    }

    /**
     * 腕グループ（hand, right, left）を取得するヘルパー
     */
    function findArmGroups(rootGroup) {
        if (!rootGroup) return { handGroup: null, rightGroup: null, leftGroup: null, armGroups: [] };
        const handGroup = findGroupByName('hand', rootGroup.children);
        const searchParent = handGroup || rootGroup;
        const rightGroup = findGroupByName('right_hand', searchParent.children) || findGroupByName('right_arm', searchParent.children);
        const leftGroup = findGroupByName('left_hand', searchParent.children) || findGroupByName('left_arm', searchParent.children);
        const armGroups = [];
        if (handGroup) armGroups.push(handGroup);
        if (rightGroup && !armGroups.includes(rightGroup)) armGroups.push(rightGroup);
        if (leftGroup && !armGroups.includes(leftGroup)) armGroups.push(leftGroup);
        return { handGroup, rightGroup, leftGroup, armGroups };
    }

    /**
     * root/配下に腕ダミーキューブ（hand/right_hand, hand/left_hand）を自動生成
     */
    function createHandRig() {
        let rootGroup = findGroupByName('root');

        if (!rootGroup) {
            Undo.initEdit({ outliner: true, elements: [], selection: true });
            rootGroup = new Group({
                name: 'root',
                origin: [0, 0, 0]
            }).init();
            buildHandHierarchy(rootGroup);
            return;
        }

        const handGroup = findGroupByName('hand', rootGroup.children);
        if (handGroup) {
            Blockbench.showMessageBox({
                title: t('settings.dialog.title'),
                message: t('arm_rig.already_exists'),
                buttons: [t('arm_rig.overwrite'), t('ase.btn.cancel')],
                confirm: 0,
                cancel: 1
            }, (result) => {
                if (result === 0) {
                    Undo.initEdit({ outliner: true, elements: [], selection: true });
                    handGroup.remove();
                    buildHandHierarchy(rootGroup);
                }
            });
            return;
        }

        Undo.initEdit({ outliner: true, elements: [], selection: true });
        buildHandHierarchy(rootGroup);
    }

    function buildHandHierarchy(rootGroup) {
        const handGroup = new Group({
            name: 'hand',
            origin: [0, 0, 0]
        }).init();
        handGroup.addTo(rootGroup);

        // Tois Armory 標準中間サイズ腕: 1.75 x 2.0 x 6.0 (Z軸長、前方を向いた腕)
        // 右腕 (ピボット: [2.5, 2, 0])
        const rightHand = new Group({
            name: 'right_hand',
            origin: [2.5, 2, 0]
        }).init();
        rightHand.addTo(handGroup);

        const dummyRight = new Cube({
            name: 'dummy_right',
            from: [1.625, 1, 0],
            to: [3.375, 3, 6],
            origin: [2.5, 2, 0]
        }).init();
        dummyRight.addTo(rightHand);

        // 左腕 (ピボット: [-2.5, 2, 0])
        const leftHand = new Group({
            name: 'left_hand',
            origin: [-2.5, 2, 0]
        }).init();
        leftHand.addTo(handGroup);

        const dummyLeft = new Cube({
            name: 'dummy_left',
            from: [-3.375, 1, 0],
            to: [-1.625, 3, 6],
            origin: [-2.5, 2, 0]
        }).init();
        dummyLeft.addTo(leftHand);

        Canvas.updateView({ elements: [dummyRight, dummyLeft], outliner: true });
        Undo.finishEdit('Generate Arm Rig');
        Blockbench.showQuickMessage(t('arm_rig.created'));
    }

    /**
     * 3人称用: 特定時間のフレームをベイク
     * Animator.preview()後にrootグループのposition/rotationをt=0基準値に固定し
     * 子要素のワールド行列を再計算することでrootのアニメーション変換を除去する
     */
    function bakeFrameWithMeshAPI_3P(time, rootRestPosition, rootRestRotation, rootRestScale) {
        const rootGroup = findGroupByName('root');
        if (!rootGroup) return null;

        Timeline.time = time;
        Animator.preview();

        // rootグループのmesh変換をt=0基準値にリセット（アニメーション移動・回転・スケールを除去）
        if (rootGroup.mesh) {
            rootGroup.mesh.position.copy(rootRestPosition);
            rootGroup.mesh.rotation.copy(rootRestRotation);
            rootGroup.mesh.scale.copy(rootRestScale);
            rootGroup.mesh.updateMatrix();
            // 全子孫のワールド行列を再計算
            rootGroup.mesh.updateMatrixWorld(true);
        }

        // items のみ収集（3人称では手モデル不要）
        const frameData = { items: [] };
        const { armGroups } = findArmGroups(rootGroup);

        for (const child of rootGroup.children) {
            if (armGroups.includes(child)) continue;

            if (child instanceof Group && child.visibility) {
                frameData.items.push(...bakeCubesWithMeshAPI(getAllCubesInGroup(child), rootGroup));
            } else if (child instanceof Cube && child.visibility && child.export !== false && !isBezierHelper(child)) {
                const result = bakeCubeWithMeshAPI(child);
                if (result) {
                    result.cube = child;
                    frameData.items.push(result);
                }
            }
        }

        return frameData;
    }

    /**
     * 特定の時間のフレームをベイク（Blockbench mesh API使用）
     */
    function bakeFrameWithMeshAPI(animation, time) {
        const rootGroup = findGroupByName('root');
        if (!rootGroup) return null;

        // Timelineを使用してアニメーションを特定時間に設定
        Timeline.time = time;
        Animator.preview();  // アニメーションをプレビュー適用

        const frameData = {
            hand: {
                right: null,
                left: null
            },
            items: []
        };

        const { rightGroup, leftGroup, armGroups } = findArmGroups(rootGroup);
        const handMode = projectSettings.hand_mode || 'none';

        if (handMode !== 'none') {
            if (rightGroup) {
                const cubes = getAllCubesInGroup(rightGroup);
                if (cubes.length > 0) {
                    frameData.hand.right = bakeCubesWithMeshAPI(cubes, null);
                }
            }
            if (leftGroup) {
                const cubes = getAllCubesInGroup(leftGroup);
                if (cubes.length > 0) {
                    frameData.hand.left = bakeCubesWithMeshAPI(cubes, null);
                }
            }
        }

        // それ以外の全てのキューブを "items" にまとめる
        for (const child of rootGroup.children) {
            if (armGroups.includes(child)) continue;
            
            if (child instanceof Group && child.visibility) {
                frameData.items.push(...bakeCubesWithMeshAPI(getAllCubesInGroup(child), rootGroup));
            } else if (child instanceof Cube && child.visibility && child.export !== false && !isBezierHelper(child)) {
                const result = bakeCubeWithMeshAPI(child);
                if (result) {
                    result.cube = child;
                    frameData.items.push(result);
                }
            }
        }

        return frameData;
    }

    /**
     * キューブ配列をmesh APIを使用してベイク
     * @param {Array<Cube>} cubes - キューブの配列
     * @param {Group|null} [stopAtGroup=null] - 条件収集の停止グループ
     * @returns {Array} FreeRotation形式のデータ配列（cube参照含む）
     */
    function bakeCubesWithMeshAPI(cubes, stopAtGroup = null) {
        const results = [];

        for (const cube of cubes) {
            if (cube.export === false || isBezierHelper(cube)) continue;

            const result = bakeCubeWithMeshAPI(cube);
            if (result) {
                // 独立アニメーション対象判定用にcube参照を追加
                result.cube = cube;
                if (stopAtGroup) {
                    const conditions = collectCubeConditions(cube, stopAtGroup);
                    if (conditions !== null) {
                        result.conditions = conditions;
                    }
                }
                results.push(result);
            }
        }

        return results;
    }

    /**
     * グループ階層をベイク（FreeRotation形式）
     */
    function bakeGroupHierarchy(animation, group, time, parentTransforms) {
        const transform = getGroupTransformAtTime(animation, group, time);
        const allTransforms = [...parentTransforms, transform];

        const elements = [];

        // キューブを処理（FreeRotation形式）
        for (const child of group.children) {
            if (child instanceof Cube) {
                // FreeRotation形式でベイク
                const result = bakeCubeForFreeRotation(child, allTransforms);
                if (result) {
                    elements.push(result);
                }
            } else if (child instanceof Group) {
                // 子グループを再帰的にベイク（allTransformsを渡す）
                // 子グループ自身のtransformはbakeGroupHierarchy内で追加される
                const childElements = bakeGroupHierarchy(
                    animation,
                    child,
                    time,
                    allTransforms  // transformsを重複させない
                );
                elements.push(...childElements);
            }
        }

        return elements;
    }

    /**
     * キューブをJava Block/Item形式でベイク
     * BlockbenchのJava Block Codecと同じ形式で出力
     */
    function bakeCube(cube, transforms) {
        if (isBezierHelper(cube)) return null;
        // 非エクスポートのキューブはスキップ
        if (cube.export === false) {
            return null;
        }

        // 基本座標を取得
        let from = [...cube.from];
        let to = [...cube.to];
        let origin = cube.origin ? [...cube.origin] : [8, 8, 8];

        // 変換を適用（Position オフセット）
        for (const transform of transforms) {
            from[0] += transform.position[0];
            from[1] += transform.position[1];
            from[2] += transform.position[2];
            to[0] += transform.position[0];
            to[1] += transform.position[1];
            to[2] += transform.position[2];
            origin[0] += transform.position[0];
            origin[1] += transform.position[1];
            origin[2] += transform.position[2];
        }

        // Java Block/Item形式への座標オフセット
        // このフォーマットでは編集画面中央が(0,0,0)だが、
        // Java Block/Itemでは(8,8,8)が中央なので+8, 0, +8のオフセットが必要
        const offsetX = 8;
        const offsetY = 0;
        const offsetZ = 8;
        from[0] += offsetX;
        from[1] += offsetY;
        from[2] += offsetZ;
        to[0] += offsetX;
        to[1] += offsetY;
        to[2] += offsetZ;
        origin[0] += offsetX;
        origin[1] += offsetY;
        origin[2] += offsetZ;

        // inflateを考慮
        if (cube.inflate) {
            for (let i = 0; i < 3; i++) {
                from[i] -= cube.inflate;
                to[i] += cube.inflate;
            }
        }

        const element = {
            from: from.map(v => Math.round(v * 1000) / 1000),
            to: to.map(v => Math.round(v * 1000) / 1000)
        };

        // 名前を追加（オプション）
        if (cube.name && cube.name !== 'cube') {
            element.name = cube.name;
        }

        // シェードが無効な場合
        if (cube.shade === false) {
            element.shade = false;
        }

        // 発光（light_emission）
        if (cube.light_emission) {
            element.light_emission = cube.light_emission;
        }

        // 回転を追加（Cubeの回転がある場合、または原点が中心でない場合）
        const hasRotation = cube.rotation && (
            cube.rotation[0] !== 0 ||
            cube.rotation[1] !== 0 ||
            cube.rotation[2] !== 0
        );

        if (hasRotation || !origin.every((v, i) => v === 8)) {
            // 回転軸を決定（Javaは1軸のみ）
            let axis = 'y';
            let angle = 0;

            if (cube.rotation) {
                if (cube.rotation[0] !== 0) {
                    axis = 'x';
                    angle = cube.rotation[0];
                } else if (cube.rotation[1] !== 0) {
                    axis = 'y';
                    angle = cube.rotation[1];
                } else if (cube.rotation[2] !== 0) {
                    axis = 'z';
                    angle = cube.rotation[2];
                }
            }

            // 新しい1.21.11+形式では複数軸回転が可能
            if (cube.rotation && (
                (cube.rotation[0] !== 0 ? 1 : 0) +
                (cube.rotation[1] !== 0 ? 1 : 0) +
                (cube.rotation[2] !== 0 ? 1 : 0) > 1
            )) {
                // 複数軸回転（1.21.11+）
                element.rotation = {
                    origin: origin.map(v => Math.round(v * 1000) / 1000),
                    x: cube.rotation[0],
                    y: cube.rotation[1],
                    z: cube.rotation[2]
                };
            } else if (hasRotation) {
                // 単一軸回転
                element.rotation = {
                    origin: origin.map(v => Math.round(v * 1000) / 1000),
                    axis: axis,
                    angle: angle
                };
            }

            if (element.rotation && cube.rescale) {
                element.rotation.rescale = true;
            }
        }

        // 面のUVを処理（Java Block形式）
        element.faces = {};
        const faceKeys = ['north', 'east', 'south', 'west', 'up', 'down'];

        for (const face of faceKeys) {
            const f = cube.faces[face];
            if (!f || f.texture === null) continue;

            const faceData = {};

            // UVをMinecraft形式に変換（解像度を考慮）
            if (f.uv) {
                const uv = [...f.uv];
                // UVを0-16範囲にスケーリング
                const resX = Project.texture_width || 16;
                const resY = Project.texture_height || 16;
                faceData.uv = [
                    uv[0] * 16 / resX,
                    uv[1] * 16 / resY,
                    uv[2] * 16 / resX,
                    uv[3] * 16 / resY
                ].map(v => Math.round(v * 1000) / 1000);
            }

            // テクスチャ参照
            if (f.texture !== null && f.texture !== undefined) {
                const tex = Texture.all.find(t => t.uuid === f.texture);
                if (tex) {
                    faceData.texture = '#' + tex.id;
                } else if (typeof f.texture === 'number' || typeof f.texture === 'string') {
                    faceData.texture = '#' + f.texture;
                }
            }

            if (!faceData.texture) {
                faceData.texture = '#missing';
            }

            // UV回転
            if (f.rotation) {
                faceData.rotation = f.rotation;
            }

            // カルフェイス
            if (f.cullface) {
                faceData.cullface = f.cullface;
            }

            // ティント
            if (f.tint >= 0) {
                faceData.tintindex = f.tint;
            }

            element.faces[face] = faceData;
        }

        return element;
    }

    // ============================================
    // FreeRotation エクスポート処理
    // ============================================

    /**
     * 単一キューブをmesh APIを使用してベイク（FreeRotation形式）
     * Blockbenchが計算したワールド座標と回転を直接取得
     * @param {Cube} cube - キューブオブジェクト
     * @returns {Object} {element, displayData} または null
     */
    function bakeCubeWithMeshAPI(cube) {
        if (isBezierHelper(cube)) return null;
        if (cube.export === false) {
            return null;
        }

        // キューブのメッシュからワールド座標を取得
        if (!cube.mesh) {
            console.warn('Cube has no mesh:', cube.name);
            return null;
        }

        // メッシュのワールドマトリックスを更新
        cube.mesh.updateMatrixWorld(true);

        // キューブのローカル中心を計算（from/toから）
        const localCenter = new THREE.Vector3(
            (cube.from[0] + cube.to[0]) / 2,
            (cube.from[1] + cube.to[1]) / 2,
            (cube.from[2] + cube.to[2]) / 2
        );

        // キューブのオリジン（ピボット）を取得
        const origin = cube.origin ? new THREE.Vector3(cube.origin[0], cube.origin[1], cube.origin[2]) : new THREE.Vector3(0, 0, 0);

        // オリジンからの相対位置としてローカル中心を計算
        const localCenterRelative = localCenter.clone().sub(origin);

        // Three.jsのワールド座標、回転、スケールを取得
        const worldPos = new THREE.Vector3();
        const worldQuat = new THREE.Quaternion();
        const worldScale = new THREE.Vector3();

        cube.mesh.getWorldPosition(worldPos);
        cube.mesh.getWorldQuaternion(worldQuat);
        cube.mesh.getWorldScale(worldScale);

        // ローカル中心をワールド座標に変換
        // メッシュの回転とスケールを考慮してローカル中心をワールドに変換
        const worldCenter = localCenterRelative.clone()
            .multiply(worldScale)  // スケールを適用
            .applyQuaternion(worldQuat)
            .add(worldPos);

        // クォータニオンからオイラー角に変換（XYZ順序）
        const euler = new THREE.Euler().setFromQuaternion(worldQuat, 'XYZ');
        const rotationDegrees = [
            euler.x * 180 / Math.PI,
            euler.y * 180 / Math.PI,
            euler.z * 180 / Math.PI
        ];

        // ワールドスケールを配列として保存
        const scaleArray = [worldScale.x, worldScale.y, worldScale.z];

        // キューブのサイズを取得（ワールドスケール適用前）
        const cubeSize = [
            cube.to[0] - cube.from[0],
            cube.to[1] - cube.from[1],
            cube.to[2] - cube.from[2]
        ];

        // inflateを考慮
        const inflate = cube.inflate || 0;

        // FreeRotation本家と同じ方式：エレメントサイズにスケールを適用
        // キューブを中央（8,8,8）に配置したエレメント
        // スケールはエレメントサイズに直接適用
        const halfSize = [
            ((cubeSize[0] + inflate * 2) * scaleArray[0]) / 2,
            ((cubeSize[1] + inflate * 2) * scaleArray[1]) / 2,
            ((cubeSize[2] + inflate * 2) * scaleArray[2]) / 2
        ];

        // エレメント座標（補正はフレーム全体で後から適用）
        const element = {
            from: [8 - halfSize[0], 8 - halfSize[1], 8 - halfSize[2]]
                .map(v => Math.round(v * 10000000) / 10000000),
            to: [8 + halfSize[0], 8 + halfSize[1], 8 + halfSize[2]]
                .map(v => Math.round(v * 10000000) / 10000000)
        };

        // シェードが無効な場合
        if (cube.shade === false) {
            element.shade = false;
        }

        // 面のUVを処理
        element.faces = {};
        const faceKeys = ['north', 'east', 'south', 'west', 'up', 'down'];

        for (const face of faceKeys) {
            const f = cube.faces[face];
            if (!f || f.texture === null) continue;

            const faceData = {};

            if (f.uv) {
                const uv = [...f.uv];
                const resX = Project.texture_width || 16;
                const resY = Project.texture_height || 16;
                faceData.uv = [
                    uv[0] * 16 / resX,
                    uv[1] * 16 / resY,
                    uv[2] * 16 / resX,
                    uv[3] * 16 / resY
                ].map(v => Math.round(v * 1000) / 1000);
            }

            if (f.texture !== null && f.texture !== undefined) {
                const tex = Texture.all.find(t => t.uuid === f.texture);
                if (tex) {
                    faceData.texture = '#' + tex.id;
                } else if (typeof f.texture === 'number' || typeof f.texture === 'string') {
                    faceData.texture = '#' + f.texture;
                }
            }

            if (!faceData.texture) {
                faceData.texture = '#missing';
            }

            if (f.rotation) {
                faceData.rotation = f.rotation;
            }

            if (f.cullface) {
                faceData.cullface = f.cullface;
            }

            if (f.tint >= 0) {
                faceData.tintindex = f.tint;
            }

            element.faces[face] = faceData;
        }

        // Blockbench/Three.jsのワールド座標をMinecraft display translationに変換
        // 補正はフレーム全体で後から適用
        const displayTranslation = [
            worldCenter.x,
            worldCenter.y - 8,
            worldCenter.z
        ].map(v => Math.round(v * 10000000) / 10000000);

        const displayData = {
            rotation: rotationDegrees.map(v => Math.round(v * 10000000) / 10000000),
            translation: displayTranslation,
            scale: [1, 1, 1],
            worldScale: scaleArray.map(v => Math.round(v * 10000000) / 10000000)
        };

        return { element, displayData };
    }

    /**
     * 単一キューブをFreeRotation形式でエクスポート用にベイク
     * キューブを中央に配置し、回転・位置はdisplayで適用
     * @param {Cube} cube - キューブオブジェクト
     * @param {Array} transforms - 親グループからの変換リスト
     * @returns {Object} {element, displayData} または null
     */
    function bakeCubeForFreeRotation(cube, transforms) {
        if (isBezierHelper(cube)) return null;
        // 非エクスポートのキューブはスキップ
        if (cube.export === false) {
            return null;
        }

        // キューブの中心を計算
        const cubeCenter = [
            (cube.from[0] + cube.to[0]) / 2,
            (cube.from[1] + cube.to[1]) / 2,
            (cube.from[2] + cube.to[2]) / 2
        ];

        // キューブのサイズ
        const cubeSize = [
            cube.to[0] - cube.from[0],
            cube.to[1] - cube.from[1],
            cube.to[2] - cube.from[2]
        ];

        // グループの変換を順番に適用してワールド座標を計算
        // 各グループの原点（pivot）を中心に回転・移動を適用
        let worldCenter = [...cubeCenter];
        let rotationsList = [];  // 回転を収集（後で行列乗算で合成）

        for (const transform of transforms) {
            // グループの回転を適用（グループのpivot originを中心に）
            if (transform.rotation && (transform.rotation[0] !== 0 || transform.rotation[1] !== 0 || transform.rotation[2] !== 0)) {
                // 回転原点はグループのorigin（pivot point）
                const origin = transform.origin || [0, 0, 0];
                worldCenter = rotatePointAroundOrigin(worldCenter, origin, transform.rotation);

                // 回転をリストに追加
                rotationsList.push([...transform.rotation]);
            }

            // 次に位置オフセットを適用
            if (transform.position) {
                worldCenter[0] += transform.position[0];
                worldCenter[1] += transform.position[1];
                worldCenter[2] += transform.position[2];
            }
        }

        // Java Block形式への座標オフセット
        // Blockbench編集画面の中央(0,0,0)がJava Block形式では(8,8,8)に対応
        // ただしこのフォーマットでは地面がY=0なので、Y方向はオフセット不要
        worldCenter[0] += 8;
        worldCenter[2] += 8;

        // inflateを考慮
        let inflate = cube.inflate || 0;

        // キューブを中央（8,8,8）に配置したエレメント
        const halfSize = [
            (cubeSize[0] + inflate * 2) / 2,
            (cubeSize[1] + inflate * 2) / 2,
            (cubeSize[2] + inflate * 2) / 2
        ];

        const element = {
            from: [8 - halfSize[0], 8 - halfSize[1], 8 - halfSize[2]].map(v => Math.round(v * 10000000) / 10000000),
            to: [8 + halfSize[0], 8 + halfSize[1], 8 + halfSize[2]].map(v => Math.round(v * 10000000) / 10000000)
        };

        // シェードが無効な場合
        if (cube.shade === false) {
            element.shade = false;
        }

        // 面のUVを処理
        element.faces = {};
        const faceKeys = ['north', 'east', 'south', 'west', 'up', 'down'];

        for (const face of faceKeys) {
            const f = cube.faces[face];
            if (!f || f.texture === null) continue;

            const faceData = {};

            if (f.uv) {
                const uv = [...f.uv];
                const resX = Project.texture_width || 16;
                const resY = Project.texture_height || 16;
                faceData.uv = [
                    uv[0] * 16 / resX,
                    uv[1] * 16 / resY,
                    uv[2] * 16 / resX,
                    uv[3] * 16 / resY
                ].map(v => Math.round(v * 1000) / 1000);
            }

            if (f.texture !== null && f.texture !== undefined) {
                const tex = Texture.all.find(t => t.uuid === f.texture);
                if (tex) {
                    faceData.texture = '#' + tex.id;
                } else if (typeof f.texture === 'number' || typeof f.texture === 'string') {
                    faceData.texture = '#' + f.texture;
                }
            }

            if (!faceData.texture) {
                faceData.texture = '#missing';
            }

            if (f.rotation) {
                faceData.rotation = f.rotation;
            }

            if (f.cullface) {
                faceData.cullface = f.cullface;
            }

            if (f.tint >= 0) {
                faceData.tintindex = f.tint;
            }

            element.faces[face] = faceData;
        }

        // キューブ自身の回転を取得
        let cubeRotation = [0, 0, 0];
        if (cube.rotation) {
            cubeRotation = [
                cube.rotation[0] || 0,
                cube.rotation[1] || 0,
                cube.rotation[2] || 0
            ];
        }

        // グループの回転とキューブの回転を行列乗算で合成
        rotationsList.push(cubeRotation);
        const finalRotation = composeRotations(rotationsList);

        // display設定（位置と回転を適用）
        // translation: キューブの実際の位置 - 中央(8,8,8)
        const translation = [
            worldCenter[0] - 8,
            worldCenter[1] - 8,
            worldCenter[2] - 8
        ].map(v => Math.round(v * 1000) / 1000);

        const displayData = {
            rotation: finalRotation,
            translation: translation,
            scale: [1, 1, 1]
        };

        return { element, displayData };
    }

    /**
     * FreeRotation形式で単一キューブのモデルJSONを生成
     * @param {Object} element - エレメントデータ
     * @param {Object} displayData - ディスプレイデータ
     * @param {Array} frameOffset - 未使用（互換性のため残存）
     * @param {number} frameDownscale - エレメント座標用ダウンスケール係数（デフォルト: 1）
     * @param {number} compensationScale - スケール補正係数（デフォルト: 1）
     * @param {number} translationScale - translation用スケール係数（デフォルト: 1）
     */
    function generateFreeRotationModelJson(element, displayData, frameOffset = [0, 0, 0], frameDownscale = 1, compensationScale = 1, translationScale = 1) {
        const model = {};

        // テクスチャサイズ
        if (Project.texture_width !== 16 || Project.texture_height !== 16) {
            model.texture_size = [Project.texture_width, Project.texture_height];
        }

        // テクスチャ参照
        if (Texture.all.length > 0) {
            model.textures = {};
            let firstTexturePath = null;
            Texture.all.forEach((tex) => {
                let link;
                if (tex.path && tex.path.includes('textures')) {
                    const match = tex.path.match(/assets[\/\\]([^\/\\]+)[\/\\]textures[\/\\](.+)\.png$/i);
                    if (match) {
                        link = match[1] + ':' + match[2].replace(/\\/g, '/');
                    }
                }
                if (!link) {
                    link = tex.name.replace(/\.png$/i, '');
                }
                model.textures[tex.id] = link;
                // 最初のテクスチャパスをパーティクル用に記録
                if (firstTexturePath === null) {
                    firstTexturePath = link;
                }
            });
            // パーティクルテクスチャを設定（実パスで設定）
            if (firstTexturePath) {
                model.textures.particle = firstTexturePath;
            }
        }

        // GUIライト設定
        if (Project.front_gui_light) {
            model.gui_light = 'front';
        } else {
            model.gui_light = 'side';
        }

        // エレメント座標にdownscaleのみ適用（オフセットはtranslationで適用）
        // 計算式: 中心(8)を基準にスケール → 8 + (v - 8) * downscale
        const correctedElement = {
            ...element,
            from: element.from.map((v, i) => {
                const adjusted = (v - 8) * frameDownscale + 8;
                return clampElementCoord(Math.round(adjusted * 1000) / 1000);
            }),
            to: element.to.map((v, i) => {
                const adjusted = (v - 8) * frameDownscale + 8;
                return clampElementCoord(Math.round(adjusted * 1000) / 1000);
            })
        };

        // エレメント（単一キューブ）
        model.elements = [correctedElement];

        // Display設定（プロジェクトのDisplay設定とFreeRotation変換を組み合わせ）
        const displaySlots = [
            'thirdperson_righthand',
            'thirdperson_lefthand',
            'firstperson_righthand',
            'firstperson_lefthand',
            'gui',
            'head',
            'ground',
            'fixed'
        ];

        model.display = {};
        for (const slot of displaySlots) {
            const slotData = {};

            // プロジェクトのDisplay設定を取得（ベース値）
            let baseRotation = [0, 0, 0];
            let baseTranslation = [0, 0, 0];
            let baseScale = [1, 1, 1];

            if (Project.display_settings && Project.display_settings[slot]) {
                const ds = Project.display_settings[slot];
                if (ds.rotation) baseRotation = [...ds.rotation];
                if (ds.translation) baseTranslation = [...ds.translation];
                if (ds.scale) baseScale = [...ds.scale];
            }

            // FreeRotation本家と同じ方法でdisplay設定を処理
            // キューブの回転をクォータニオンとして取得
            const cubeQuat = new THREE.Quaternion().setFromEuler(
                new THREE.Euler(
                    displayData.rotation[0] * Math.PI / 180,
                    displayData.rotation[1] * Math.PI / 180,
                    displayData.rotation[2] * Math.PI / 180,
                    'XYZ'
                )
            );

            // 位置をVector3として取得（オフセットはDisplay変換後に適用）
            const translation = new THREE.Vector3(
                displayData.translation[0],
                displayData.translation[1],
                displayData.translation[2]
            );

            // スケールをVector3として取得（compensationScale補正を適用）
            const scale = new THREE.Vector3(
                displayData.scale[0] * compensationScale,
                displayData.scale[1] * compensationScale,
                displayData.scale[2] * compensationScale
            );

            // 最終回転用クォータニオン
            let finalQuat = new THREE.Quaternion();

            // Display設定がある場合、FreeRotation本家と同じ方法で変換
            if (Project.display_settings && Project.display_settings[slot]) {
                const ds = Project.display_settings[slot];

                const dscale = new THREE.Vector3().fromArray(ds.scale || [1, 1, 1]);
                const dtranslation = new THREE.Vector3().fromArray(ds.translation || [0, 0, 0]);
                const drotation = new THREE.Quaternion().setFromEuler(
                    new THREE.Euler(
                        (ds.rotation?.[0] || 0) * Math.PI / 180,
                        (ds.rotation?.[1] || 0) * Math.PI / 180,
                        (ds.rotation?.[2] || 0) * Math.PI / 180,
                        'XYZ'
                    )
                );

                // スケール: 乗算
                scale.multiply(dscale);

                // 回転: クォータニオン乗算で合成 (display回転 * キューブ回転)
                finalQuat.multiplyQuaternions(drotation, cubeQuat);

                // 位置変換:
                // 1. display設定のスケールを適用
                translation.multiply(dscale);
                // 2. display設定の回転を適用（位置ベクトルを回転）
                translation.applyQuaternion(drotation);
                // 3. display設定のtranslationを加算
                translation.add(dtranslation);
            } else {
                // Display設定がない場合はキューブの回転をそのまま使用
                finalQuat.copy(cubeQuat);
            }

            // クォータニオンをオイラー角（度）に戻す
            const finalEuler = new THREE.Euler().setFromQuaternion(finalQuat, 'XYZ');
            const finalRotation = [
                finalEuler.x * 180 / Math.PI,
                finalEuler.y * 180 / Math.PI,
                finalEuler.z * 180 / Math.PI
            ].map(v => Math.round(v * 1000) / 1000);

            // translation にオフセットを加算してからクランプ (Minecraft制限: -80～80)
            // オフセットはDisplay変換後に適用
            const finalTranslation = [
                clampDisplayTranslation(translation.x + frameOffset[0]),
                clampDisplayTranslation(translation.y + frameOffset[1]),
                clampDisplayTranslation(translation.z + frameOffset[2])
            ].map(v => Math.round(v * 1000) / 1000);

            // scale を配列に変換してクランプ (Minecraft制限: 0～4)
            const finalScale = [
                clampDisplayScale(scale.x),
                clampDisplayScale(scale.y),
                clampDisplayScale(scale.z)
            ].map(v => Math.round(v * 1000) / 1000);

            if (finalRotation[0] !== 0 || finalRotation[1] !== 0 || finalRotation[2] !== 0) {
                slotData.rotation = finalRotation;
            }

            if (finalTranslation[0] !== 0 || finalTranslation[1] !== 0 || finalTranslation[2] !== 0) {
                slotData.translation = finalTranslation;
            }

            if (finalScale[0] !== 1 || finalScale[1] !== 1 || finalScale[2] !== 1) {
                slotData.scale = finalScale;
            }

            if (Object.keys(slotData).length > 0) {
                model.display[slot] = slotData;
            }
        }

        return model;
    }

    // ============================================
    // MC 26.1 Transformation 対応関数
    // ============================================

    /**
     * パスマッピングを作成（ディレクトリ名を1文字に短縮）
     */
    function createPathMapping(slots) {
        const mapping = {
            handDirs: {
                'right/wide': 'r/w',
                'right/slim': 'r/s',
                'left/wide':  'l/w',
                'left/slim':  'l/s'
            },
            slotMap: {}
        };
        slots.forEach((slot, i) => {
            const slotShort = String.fromCharCode(97 + i);
            const attachments = {};
            const children = getChildGroups(slot);
            children.forEach((att, j) => {
                attachments[att.name] = String.fromCharCode(97 + j);
            });
            mapping.slotMap[slot.name] = { short: slotShort, attachments };
        });
        return mapping;
    }

    /**
     * ベースモデルJSON を生成（MC 26.1 transformation方式用）
     * エレメント座標はそのままコピー（ベイク済みワールド位置の実サイズ）。
     * displayセクションなし。全ての変換はアイテム定義のtransformationで行う。
     */
    function generateBaseModelJson(element, displayData, cube) {
        const model = {};

        if (Project.texture_width !== 16 || Project.texture_height !== 16) {
            model.texture_size = [Project.texture_width, Project.texture_height];
        }

        if (Texture.all.length > 0) {
            model.textures = {};
            let firstTexturePath = null;
            Texture.all.forEach((tex) => {
                let link;
                if (tex.path && tex.path.includes('textures')) {
                    const match = tex.path.match(/assets[\/\\]([^\/\\]+)[\/\\]textures[\/\\](.+)\.png$/i);
                    if (match) link = match[1] + ':' + match[2].replace(/\\/g, '/');
                }
                if (!link) link = tex.name.replace(/\.png$/i, '');
                model.textures[tex.id] = link;
                if (firstTexturePath === null) firstTexturePath = link;
            });
            if (firstTexturePath) model.textures.particle = firstTexturePath;
        }

        model.gui_light = Project.front_gui_light ? 'front' : 'side';

        // ベースモデルのエレメントサイズをキューブのオリジナルfrom/toから直接計算
        // （un-bake方式では極小worldScale時の丸め誤差が拡大されるため）
        let baseElement;
        if (cube) {
            const cubeSize = [
                cube.to[0] - cube.from[0],
                cube.to[1] - cube.from[1],
                cube.to[2] - cube.from[2]
            ];
            const inflate = cube.inflate || 0;
            baseElement = {
                from: [
                    8 - (cubeSize[0] + inflate * 2) / 2,
                    8 - (cubeSize[1] + inflate * 2) / 2,
                    8 - (cubeSize[2] + inflate * 2) / 2
                ].map(v => Math.round(v * 10000000) / 10000000),
                to: [
                    8 + (cubeSize[0] + inflate * 2) / 2,
                    8 + (cubeSize[1] + inflate * 2) / 2,
                    8 + (cubeSize[2] + inflate * 2) / 2
                ].map(v => Math.round(v * 10000000) / 10000000)
            };
        } else {
            // cubeが渡されなかった場合はフォールバック（旧方式）
            const ws = displayData.worldScale || [1, 1, 1];
            const safeWs = ws.map(v => Math.abs(v) < 0.00001 ? 1 : v);
            baseElement = {
                from: element.from.map((v, i) => Math.round((8 + (v - 8) / safeWs[i]) * 10000000) / 10000000),
                to:   element.to.map((v, i)   => Math.round((8 + (v - 8) / safeWs[i]) * 10000000) / 10000000)
            };
        }
        if (element.shade === false) baseElement.shade = false;
        baseElement.faces = element.faces;
        model.elements = [baseElement];

        // MCデフォルトdisplayを打ち消すためにidentity displayを明示設定
        // （displayなし→MCデフォルト(scale=0.68等)が適用されてしまうため）
        const identityDisplay = { rotation: [0, 0, 0], translation: [0, 0, 0], scale: [1, 1, 1] };
        model.display = {
            thirdperson_righthand: identityDisplay,
            thirdperson_lefthand:  identityDisplay,
            firstperson_righthand: identityDisplay,
            firstperson_lefthand:  identityDisplay,
            gui:    identityDisplay,
            head:   identityDisplay,
            ground: identityDisplay,
            fixed:  identityDisplay
        };

        return model;
    }

    /**
     * フレームのdisplayDataからtransformationオブジェクトを計算（MC 26.1用）
     * v1のgenerateFreeRotationModelJsonのdisplay計算と完全に同じロジック。
     * displayスロットごとのtranslation/rotation/scaleをtransformationとして返す。
     *
     * @param {Object} displayData - {rotation, translation, scale, worldScale}
     * @param {string} displaySlot - 'firstperson_righthand' など
     * @returns {Object} {translation, left_rotation, scale}
     */
    function computeTransformationForFrame(displayData, displaySlot = 'firstperson_righthand') {
        // キューブのワールド回転をクォータニオンに変換
        const cubeQuat = new THREE.Quaternion().setFromEuler(
            new THREE.Euler(
                displayData.rotation[0] * Math.PI / 180,
                displayData.rotation[1] * Math.PI / 180,
                displayData.rotation[2] * Math.PI / 180,
                'XYZ'
            )
        );

        // キューブのワールド位置
        const translation = new THREE.Vector3(
            displayData.translation[0],
            displayData.translation[1],
            displayData.translation[2]
        );

        // スケール
        // displayData.scaleは常に[1,1,1]だがworldScaleにアニメーションスケールが入る
        // ベースモデルはframe0のworldScale焼き込み済みなので、フレーム間の差分を適用
        const ws = displayData.worldScale || [1, 1, 1];
        const scale = new THREE.Vector3(
            displayData.scale[0] * ws[0],
            displayData.scale[1] * ws[1],
            displayData.scale[2] * ws[2]
        );

        let finalQuat = new THREE.Quaternion();

        const isLeftHand = displaySlot === 'firstperson_lefthand' || displaySlot === 'thirdperson_lefthand';
        const fallbackSlot = displaySlot === 'firstperson_lefthand'
            ? 'firstperson_righthand'
            : (displaySlot === 'thirdperson_lefthand' ? 'thirdperson_righthand' : null);
        const ds = (Project.display_settings && Project.display_settings[displaySlot])
            || (fallbackSlot && Project.display_settings ? Project.display_settings[fallbackSlot] : null);

        if (ds) {
            // Blockbench/MinecraftのlefthandはX移動・Y/Z回転が左右反転されるため、identity display出力では事前反転して一致させる
            const leftSign = isLeftHand ? -1 : 1;
            const dscale = new THREE.Vector3().fromArray(ds.scale || [1, 1, 1]);
            const dtranslation = new THREE.Vector3(
                (ds.translation?.[0] || 0) * leftSign,
                (ds.translation?.[1] || 0),
                (ds.translation?.[2] || 0)
            );
            const drotation = new THREE.Quaternion().setFromEuler(
                new THREE.Euler(
                    (ds.rotation?.[0] || 0) * Math.PI / 180,
                    (ds.rotation?.[1] || 0) * leftSign * Math.PI / 180,
                    (ds.rotation?.[2] || 0) * leftSign * Math.PI / 180,
                    'XYZ'
                )
            );

            // スケール: 乗算
            scale.multiply(dscale);

            // 回転: display回転 × キューブ回転
            finalQuat.multiplyQuaternions(drotation, cubeQuat);

            // 位置: displayスケール適用 → display回転適用 → displayオフセット加算
            translation.multiply(dscale);
            translation.applyQuaternion(drotation);
            translation.add(dtranslation);
        } else {
            finalQuat.copy(cubeQuat);
        }

        const r = v => Math.round(v * 10000000) / 10000000;

        // ピボット補正:
        // identity displayのためtransformationはpivot=(0,0,0)で適用される。
        // v1のdisplayはpivot=(8,8,8)で動作するため補正が必要。
        // T_trans = T_display + (8,8,8) - R×S×(8,8,8)
        const pivot = new THREE.Vector3(8, 8, 8);
        const rotScaledPivot = pivot.clone().multiply(scale).applyQuaternion(finalQuat);
        translation.add(pivot).sub(rotScaledPivot);

        // transformationのtranslationはblock単位(1unit=1block=16px)のため÷16
        translation.divideScalar(16);

        return {
            translation:    [r(translation.x), r(translation.y), r(translation.z)],
            left_rotation:  [r(finalQuat.x),   r(finalQuat.y),   r(finalQuat.z),   r(finalQuat.w)],
            right_rotation: [0, 0, 0, 1],
            scale:          [r(scale.x),        r(scale.y),        r(scale.z)]
        };
    }

    /**
     * キューブ配列をFreeRotation形式で処理し、個別モデルデータを生成
     * @returns {Array} [{element, displayData, cube}, ...]
     */
    function processCubesForFreeRotation(cubes, transforms) {
        const results = [];
        for (const cube of cubes) {
            const result = bakeCubeForFreeRotation(cube, transforms);
            if (result) {
                results.push({ ...result, cube });
            }
        }
        return results;
    }

    /**
     * ベイク済みのelementから個別モデルJSONを生成（FreeRotation形式）
     * elementにはすでにfrom, to, faces, rotationが含まれている
     * displayセクションに回転と位置を移動させる
     * @param {Object} element - ベイク済みのelement
     * @param {boolean} includeProjectDisplay - プロジェクトのdisplay設定を含めるか
     * @returns {Object} モデルJSON
     */
    function generateFreeRotationModelFromElement(element, includeProjectDisplay = false) {
        const model = {};

        // テクスチャサイズ
        if (Project.texture_width !== 16 || Project.texture_height !== 16) {
            model.texture_size = [Project.texture_width, Project.texture_height];
        }

        // テクスチャ参照
        if (Texture.all.length > 0) {
            model.textures = {};
            Texture.all.forEach((tex) => {
                let link;
                if (tex.path && tex.path.includes('textures')) {
                    const match = tex.path.match(/assets[\/\\]([^\/\\]+)[\/\\]textures[\/\\](.+)\.png$/i);
                    if (match) {
                        link = match[1] + ':' + match[2].replace(/\\/g, '/');
                    }
                }
                if (!link) {
                    link = tex.name.replace(/\.png$/i, '');
                }
                model.textures[tex.id] = link;
            });
        }

        // elementのfrom/toから中心位置を計算
        const cubeCenter = [
            (element.from[0] + element.to[0]) / 2,
            (element.from[1] + element.to[1]) / 2,
            (element.from[2] + element.to[2]) / 2
        ];

        // サイズを計算
        const size = [
            element.to[0] - element.from[0],
            element.to[1] - element.from[1],
            element.to[2] - element.from[2]
        ];

        // キューブを中央（8,8,8）に配置（回転なし）
        const halfSize = [size[0] / 2, size[1] / 2, size[2] / 2];
        const centeredElement = {
            from: [8 - halfSize[0], 8 - halfSize[1], 8 - halfSize[2]].map(v => Math.round(v * 1000) / 1000),
            to: [8 + halfSize[0], 8 + halfSize[1], 8 + halfSize[2]].map(v => Math.round(v * 1000) / 1000)
        };

        // shadeをコピー
        if (element.shade === false) {
            centeredElement.shade = false;
        }

        // facesをコピー（回転なしでそのまま）
        centeredElement.faces = element.faces;

        // 重要: centeredElementには回転を含めない（FreeRotation技術）
        // 回転はdisplayセクションのみで適用する

        model.elements = [centeredElement];

        // elementの回転情報を取得してdisplayに移動
        let rotation = [0, 0, 0];
        let rotationOrigin = [8, 8, 8];  // デフォルトは中央

        if (element.rotation) {
            if (element.rotation.origin) {
                rotationOrigin = [...element.rotation.origin];
            }

            if (element.rotation.x !== undefined) {
                // 複数軸回転形式
                rotation = [
                    element.rotation.x || 0,
                    element.rotation.y || 0,
                    element.rotation.z || 0
                ];
            } else if (element.rotation.axis && element.rotation.angle !== undefined) {
                // 単一軸回転形式
                const axis = element.rotation.axis;
                const angle = element.rotation.angle;
                if (axis === 'x') rotation[0] = angle;
                if (axis === 'y') rotation[1] = angle;
                if (axis === 'z') rotation[2] = angle;
            }
        }

        // FreeRotation技術の核心:
        // Minecraftのdisplay回転はモデル中央（8,8,8）を原点として回転する
        // キューブの実際の位置（cubeCenter）から回転原点（rotationOrigin）への
        // 相対位置を考慮する必要がある

        // translation: キューブ中心からモデル中央(8,8,8)へのオフセット
        // 回転原点を考慮して調整
        const translation = [
            cubeCenter[0] - 8,
            cubeCenter[1] - 8,
            cubeCenter[2] - 8
        ].map(v => Math.round(v * 1000) / 1000);

        // Display設定（全スロットに回転・位置を適用）
        const displaySlots = [
            'thirdperson_righthand',
            'thirdperson_lefthand',
            'firstperson_righthand',
            'firstperson_lefthand',
            'gui',
            'head',
            'ground',
            'fixed'
        ];

        model.display = {};
        for (const slot of displaySlots) {
            const slotData = {};

            // プロジェクトのdisplay設定を取得
            let baseRotation = [0, 0, 0];
            let baseTranslation = [0, 0, 0];
            let baseScale = [1, 1, 1];

            if (includeProjectDisplay && Project.display_settings && Project.display_settings[slot]) {
                const ds = Project.display_settings[slot];
                if (ds.rotation) baseRotation = [...ds.rotation];
                if (ds.translation) baseTranslation = [...ds.translation];
                if (ds.scale) baseScale = [...ds.scale];
            }

            // キューブの回転を追加（displayセクションでは制限なく回転可能）
            const finalRotation = [
                baseRotation[0] + rotation[0],
                baseRotation[1] + rotation[1],
                baseRotation[2] + rotation[2]
            ];

            // キューブのtranslationを追加
            const finalTranslation = [
                baseTranslation[0] + translation[0],
                baseTranslation[1] + translation[1],
                baseTranslation[2] + translation[2]
            ];

            if (finalRotation[0] !== 0 || finalRotation[1] !== 0 || finalRotation[2] !== 0) {
                slotData.rotation = finalRotation;
            }

            if (finalTranslation[0] !== 0 || finalTranslation[1] !== 0 || finalTranslation[2] !== 0) {
                slotData.translation = finalTranslation;
            }

            if (baseScale[0] !== 1 || baseScale[1] !== 1 || baseScale[2] !== 1) {
                slotData.scale = baseScale;
            }

            if (Object.keys(slotData).length > 0) {
                model.display[slot] = slotData;
            }
        }

        return model;
    }

    // ============================================
    // Tier 1〜3 軽量化最適化ヘルパー群 & ブレンド・剛体解析
    // ============================================

    const optRound5 = v => {
        const n = Math.round(v * 100000) / 100000;
        return (n === 0 || Object.is(n, -0)) ? 0 : n;
    };
    const optRound6 = v => {
        const n = Math.round(v * 1000000) / 1000000;
        return (n === 0 || Object.is(n, -0)) ? 0 : n;
    };

    function quatToMat3RowMajor(q) {
        const x = q[0] || 0, y = q[1] || 0, z = q[2] || 0, w = (q[3] !== undefined ? q[3] : 1);
        const xx = x * x, yy = y * y, zz = z * z;
        const xy = x * y, xz = x * z, yz = y * z;
        const wx = w * x, wy = w * y, wz = w * z;
        return [
            1 - 2 * (yy + zz), 2 * (xy - wz),     2 * (xz + wy),
            2 * (xy + wz),     1 - 2 * (xx + zz), 2 * (yz - wx),
            2 * (xz - wy),     2 * (yz + wx),     1 - 2 * (xx + yy)
        ];
    }

    function transformObjToMatrix16Raw(t) {
        if (!t) return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
        if (Array.isArray(t) && t.length === 16) return t.slice();
        const tr = t.translation || [0, 0, 0];
        const lq = t.left_rotation || [0, 0, 0, 1];
        const sc = t.scale || [1, 1, 1];
        const rq = t.right_rotation || [0, 0, 0, 1];

        const RL = quatToMat3RowMajor(lq);
        const sx = sc[0] ?? 1, sy = sc[1] ?? 1, sz = sc[2] ?? 1;
        const L00 = RL[0] * sx, L01 = RL[1] * sy, L02 = RL[2] * sz;
        const L10 = RL[3] * sx, L11 = RL[4] * sy, L12 = RL[5] * sz;
        const L20 = RL[6] * sx, L21 = RL[7] * sy, L22 = RL[8] * sz;

        const hasRight = rq && (Math.abs(rq[0]) > 1e-7 || Math.abs(rq[1]) > 1e-7 || Math.abs(rq[2]) > 1e-7 || Math.abs((rq[3] ?? 1) - 1) > 1e-7);
        if (!hasRight) {
            return [
                L00, L01, L02, tr[0] || 0,
                L10, L11, L12, tr[1] || 0,
                L20, L21, L22, tr[2] || 0,
                0,   0,   0,   1
            ];
        }
        const RR = quatToMat3RowMajor(rq);
        return [
            L00 * RR[0] + L01 * RR[3] + L02 * RR[6], L00 * RR[1] + L01 * RR[4] + L02 * RR[7], L00 * RR[2] + L01 * RR[5] + L02 * RR[8], tr[0] || 0,
            L10 * RR[0] + L11 * RR[3] + L12 * RR[6], L10 * RR[1] + L11 * RR[4] + L12 * RR[7], L10 * RR[2] + L11 * RR[5] + L12 * RR[8], tr[1] || 0,
            L20 * RR[0] + L21 * RR[3] + L22 * RR[6], L20 * RR[1] + L21 * RR[4] + L22 * RR[7], L20 * RR[2] + L21 * RR[5] + L22 * RR[8], tr[2] || 0,
            0, 0, 0, 1
        ];
    }

    function transformObjToMatrix16(t) {
        return transformObjToMatrix16Raw(t).map(optRound6);
    }

    function isIdentityMatrix16(m, eps = 1e-5) {
        if (!Array.isArray(m) || m.length !== 16) return false;
        const id = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
        for (let i = 0; i < 16; i++) {
            if (Math.abs(m[i] - id[i]) > eps) return false;
        }
        return true;
    }

    function mulMatrix16(a, b) {
        const out = new Array(16);
        for (let r = 0; r < 4; r++) {
            const r4 = r * 4;
            const a0 = a[r4], a1 = a[r4 + 1], a2 = a[r4 + 2], a3 = a[r4 + 3];
            out[r4]     = a0 * b[0] + a1 * b[4] + a2 * b[8]  + a3 * b[12];
            out[r4 + 1] = a0 * b[1] + a1 * b[5] + a2 * b[9]  + a3 * b[13];
            out[r4 + 2] = a0 * b[2] + a1 * b[6] + a2 * b[10] + a3 * b[14];
            out[r4 + 3] = a0 * b[3] + a1 * b[7] + a2 * b[11] + a3 * b[15];
        }
        return out;
    }

    function det3OfMatrix16(m) {
        return m[0] * (m[5] * m[10] - m[6] * m[9])
             - m[1] * (m[4] * m[10] - m[6] * m[8])
             + m[2] * (m[4] * m[9]  - m[5] * m[8]);
    }

    function invertAffineMatrix16(m) {
        const a00 = m[0], a01 = m[1], a02 = m[2],  tx = m[3];
        const a10 = m[4], a11 = m[5], a12 = m[6],  ty = m[7];
        const a20 = m[8], a21 = m[9], a22 = m[10], tz = m[11];

        const c00 = a11 * a22 - a12 * a21;
        const c01 = -(a10 * a22 - a12 * a20);
        const c02 = a10 * a21 - a11 * a20;
        const det = a00 * c00 + a01 * c01 + a02 * c02;
        if (Math.abs(det) < 1e-12) return null;
        const invDet = 1.0 / det;

        const b00 = c00 * invDet;
        const b01 = -(a01 * a22 - a02 * a21) * invDet;
        const b02 = (a01 * a12 - a02 * a11) * invDet;
        const b10 = c01 * invDet;
        const b11 = (a00 * a22 - a02 * a20) * invDet;
        const b12 = -(a00 * a12 - a02 * a10) * invDet;
        const b20 = c02 * invDet;
        const b21 = -(a00 * a21 - a01 * a20) * invDet;
        const b22 = (a00 * a11 - a01 * a10) * invDet;

        const itx = -(b00 * tx + b01 * ty + b02 * tz);
        const ity = -(b10 * tx + b11 * ty + b12 * tz);
        const itz = -(b20 * tx + b21 * ty + b22 * tz);
        return [
            b00, b01, b02, itx,
            b10, b11, b12, ity,
            b20, b21, b22, itz,
            0,   0,   0,   1
        ];
    }

    function mat3ToEulerZYXDeg(R) {
        const sy = Math.max(-1, Math.min(1, -R[6]));
        const y = Math.asin(sy);
        let x, z;
        if (Math.abs(sy) < 0.999999) {
            x = Math.atan2(R[7], R[8]);
            z = Math.atan2(R[3], R[0]);
        } else {
            x = Math.atan2(-R[5], R[4]);
            z = 0;
        }
        const rad2deg = 180 / Math.PI;
        return [x * rad2deg, y * rad2deg, z * rad2deg];
    }

    function isPureRigidMatrix16(m, eps = 1e-3) {
        if (!m) return false;
        const det = det3OfMatrix16(m);
        if (Math.abs(det - 1.0) > eps) return false;
        const r00 = m[0], r01 = m[1], r02 = m[2];
        const r10 = m[4], r11 = m[5], r12 = m[6];
        const r20 = m[8], r21 = m[9], r22 = m[10];
        const d00 = r00 * r00 + r10 * r10 + r20 * r20;
        const d11 = r01 * r01 + r11 * r11 + r21 * r21;
        const d22 = r02 * r02 + r12 * r12 + r22 * r22;
        const d01 = r00 * r01 + r10 * r11 + r20 * r21;
        const d02 = r00 * r02 + r10 * r12 + r20 * r22;
        const d12 = r01 * r02 + r11 * r12 + r21 * r22;
        return Math.abs(d00 - 1) <= eps && Math.abs(d11 - 1) <= eps && Math.abs(d22 - 1) <= eps
            && Math.abs(d01) <= eps && Math.abs(d02) <= eps && Math.abs(d12) <= eps;
    }

    function computeCubeLocalBoundsWithRelMat(cubeData, relMat16) {
        const cube = cubeData?.cube;
        const element = cubeData?.element;
        const displayData = cubeData?.displayData || {};
        let w, h, d;
        if (cube) {
            const inf = cube.inflate || 0;
            w = (cube.to[0] - cube.from[0]) + inf * 2;
            h = (cube.to[1] - cube.from[1]) + inf * 2;
            d = (cube.to[2] - cube.from[2]) + inf * 2;
        } else if (element) {
            const ws = displayData.worldScale || [1, 1, 1];
            const safeWs = ws.map(v => Math.abs(v) < 0.00001 ? 1 : v);
            w = (element.to[0] - element.from[0]) / safeWs[0];
            h = (element.to[1] - element.from[1]) / safeWs[1];
            d = (element.to[2] - element.from[2]) / safeWs[2];
        } else {
            return null;
        }
        const ox = 16 * (relMat16[0] * 0.5 + relMat16[1] * 0.5 + relMat16[2]  * 0.5 + relMat16[3]);
        const oy = 16 * (relMat16[4] * 0.5 + relMat16[5] * 0.5 + relMat16[6]  * 0.5 + relMat16[7]);
        const oz = 16 * (relMat16[8] * 0.5 + relMat16[9] * 0.5 + relMat16[10] * 0.5 + relMat16[11]);
        const fx = optRound6(ox - w * 0.5), fy = optRound6(oy - h * 0.5), fz = optRound6(oz - d * 0.5);
        const tx = optRound6(ox + w * 0.5), ty = optRound6(oy + h * 0.5), tz = optRound6(oz + d * 0.5);
        return {
            origin: [optRound6(ox), optRound6(oy), optRound6(oz)],
            from: [fx, fy, fz],
            to: [tx, ty, tz]
        };
    }

    function checkBoundsInMinecraftRange(cubeData, relMat16) {
        const b = computeCubeLocalBoundsWithRelMat(cubeData, relMat16);
        if (!b) return false;
        for (const v of b.from) {
            if (v < -15.95 || v > 31.95) return false;
        }
        for (const v of b.to) {
            if (v < -15.95 || v > 31.95) return false;
        }
        return true;
    }

    function generateMergedRigidBaseModelJson(repCubeData, memberEntries) {
        const repModel = generateBaseModelJson(repCubeData.element, repCubeData.displayData, repCubeData.cube);
        const mergedElements = [];
        for (const entry of memberEntries) {
            const mData = entry.cubeData;
            const relMat16 = entry.relMat16;
            const singleModel = (mData === repCubeData && isIdentityMatrix16(relMat16, 1e-6))
                ? repModel
                : generateBaseModelJson(mData.element, mData.displayData, mData.cube);
            const origElem = singleModel.elements && singleModel.elements[0];
            if (!origElem) continue;
            const b = computeCubeLocalBoundsWithRelMat(mData, relMat16);
            if (!b) continue;
            const newElem = {
                from: b.from,
                to: b.to
            };
            if (origElem.shade === false) newElem.shade = false;

            const R = [
                relMat16[0], relMat16[1], relMat16[2],
                relMat16[4], relMat16[5], relMat16[6],
                relMat16[8], relMat16[9], relMat16[10]
            ];
            const [dx, dy, dz] = mat3ToEulerZYXDeg(R);
            const rx = optRound5(dx), ry = optRound5(dy), rz = optRound5(dz);
            if (Math.abs(rx) > 1e-4 || Math.abs(ry) > 1e-4 || Math.abs(rz) > 1e-4) {
                const rot = { origin: b.origin };
                if (Math.abs(rx) > 1e-4) rot.x = rx;
                if (Math.abs(ry) > 1e-4) rot.y = ry;
                if (Math.abs(rz) > 1e-4) rot.z = rz;
                newElem.rotation = rot;
            }
            newElem.faces = origElem.faces;
            mergedElements.push(newElem);
        }
        repModel.elements = mergedElements;
        return repModel;
    }

    function optimizeItemDefinitionTree(itemDef, options = {}) {
        const useMatrix16 = options.useMatrix16 !== false;
        const stripNs = options.stripMinecraftNamespace !== false;
        const stripMc = s => (stripNs && typeof s === 'string' && s.startsWith('minecraft:')) ? s.slice(10) : s;
        const EMPTY_NODE = { type: stripNs ? 'empty' : 'minecraft:empty' };
        const EMPTY_SIG = JSON.stringify(EMPTY_NODE);

        function cloneShallowNode(n) {
            if (!n || typeof n !== 'object') return n;
            if (Array.isArray(n)) return n.map(cloneShallowNode);
            const out = { ...n };
            if (out.type) out.type = stripMc(out.type);
            if (out.property) out.property = stripMc(out.property);
            if (out.model && typeof out.model === 'object' && out.model.type && out.type === stripMc('minecraft:special')) {
                out.model = { ...out.model, type: stripMc(out.model.type) };
            }
            if (Array.isArray(out.tints)) {
                out.tints = out.tints.map(t => (t && typeof t === 'object' && t.type) ? { ...t, type: stripMc(t.type) } : t);
            }
            if (useMatrix16 && out.transformation && !Array.isArray(out.transformation)) {
                const mat16 = transformObjToMatrix16(out.transformation);
                if (isIdentityMatrix16(mat16)) delete out.transformation;
                else out.transformation = mat16;
            } else if (Array.isArray(out.transformation) && isIdentityMatrix16(out.transformation)) {
                delete out.transformation;
            }
            if (out.type === stripMc('minecraft:range_dispatch') && out.scale === 1) {
                delete out.scale;
            }
            return out;
        }

        function getBranchHeaderInfo(child) {
            if (!child || child.transformation) return null;
            const t = child.type;
            if (t === stripMc('minecraft:select')) {
                const whenKeys = (child.cases || []).map(c => Array.isArray(c.when) ? JSON.stringify(c.when) : String(c.when));
                return {
                    kind: 'select',
                    key: `S|${child.property}|${child.index ?? ''}|${child.fallback ? 1 : 0}|${whenKeys.join('\x01')}`
                };
            }
            if (t === stripMc('minecraft:range_dispatch')) {
                const threshKeys = (child.entries || []).map(e => String(e.threshold));
                return {
                    kind: 'range',
                    key: `R|${child.property}|${child.index ?? ''}|${child.scale ?? 1}|${child.fallback ? 1 : 0}|${threshKeys.join(',')}`
                };
            }
            if (t === stripMc('minecraft:condition')) {
                return {
                    kind: 'condition',
                    key: `C|${child.property}|${child.index ?? ''}`
                };
            }
            return null;
        }

        const sigCache = new WeakMap();
        function getSig(node) {
            if (!node || typeof node !== 'object') return JSON.stringify(node);
            let s = sigCache.get(node);
            if (s === undefined) {
                s = JSON.stringify(node);
                sigCache.set(node, s);
            }
            return s;
        }

        function simplifyNode(rawNode, enableHoist) {
            if (!rawNode || typeof rawNode !== 'object') return rawNode;
            const node = cloneShallowNode(rawNode);
            const typeEmpty = stripMc('minecraft:empty');
            const typeComposite = stripMc('minecraft:composite');
            const typeRange = stripMc('minecraft:range_dispatch');
            const typeSelect = stripMc('minecraft:select');
            const typeCondition = stripMc('minecraft:condition');

            if (node.type === typeComposite) {
                const flatModels = [];
                for (const child of (node.models || [])) {
                    const optChild = simplifyNode(child, enableHoist);
                    if (!optChild || optChild.type === typeEmpty) continue;
                    if (optChild.type === typeComposite && !optChild.transformation && Array.isArray(optChild.models)) {
                        for (const gc of optChild.models) {
                            if (gc && gc.type !== typeEmpty) flatModels.push(gc);
                        }
                    } else {
                        flatModels.push(optChild);
                    }
                }

                let finalModels = flatModels;
                if (enableHoist && !node.transformation && flatModels.length >= 2) {
                    const hoisted = [];
                    let i = 0;
                    while (i < flatModels.length) {
                        const h = getBranchHeaderInfo(flatModels[i]);
                        if (!h) {
                            hoisted.push(flatModels[i]);
                            i++;
                            continue;
                        }
                        let j = i + 1;
                        while (j < flatModels.length) {
                            const hj = getBranchHeaderInfo(flatModels[j]);
                            if (!hj || hj.key !== h.key) break;
                            j++;
                        }
                        if (j - i < 2) {
                            hoisted.push(flatModels[i]);
                            i++;
                            continue;
                        }
                        const run = flatModels.slice(i, j);
                        if (h.kind === 'select') {
                            const first = run[0];
                            const newCases = first.cases.map((c, ci) => ({
                                when: c.when,
                                model: simplifyNode({
                                    type: typeComposite,
                                    models: run.map(r => r.cases[ci].model)
                                }, enableHoist)
                            }));
                            const mergedSel = {
                                type: typeSelect,
                                property: first.property,
                                ...(first.index !== undefined ? { index: first.index } : {}),
                                cases: newCases
                            };
                            if (first.fallback) {
                                mergedSel.fallback = simplifyNode({
                                    type: typeComposite,
                                    models: run.map(r => r.fallback)
                                }, enableHoist);
                            }
                            hoisted.push(simplifyNode(mergedSel, enableHoist));
                        } else if (h.kind === 'condition') {
                            const first = run[0];
                            const mergedCond = {
                                type: typeCondition,
                                property: first.property,
                                ...(first.index !== undefined ? { index: first.index } : {}),
                                on_true: simplifyNode({
                                    type: typeComposite,
                                    models: run.map(r => r.on_true)
                                }, enableHoist),
                                on_false: simplifyNode({
                                    type: typeComposite,
                                    models: run.map(r => r.on_false)
                                }, enableHoist)
                            };
                            hoisted.push(simplifyNode(mergedCond, enableHoist));
                        } else {
                            const first = run[0];
                            const newEntries = first.entries.map((e, ei) => ({
                                threshold: e.threshold,
                                model: simplifyNode({
                                    type: typeComposite,
                                    models: run.map(r => r.entries[ei].model)
                                }, enableHoist)
                            }));
                            const mergedRange = {
                                type: typeRange,
                                property: first.property,
                                ...(first.index !== undefined ? { index: first.index } : {}),
                                ...(first.scale !== undefined && first.scale !== 1 ? { scale: first.scale } : {}),
                                entries: newEntries
                            };
                            if (first.fallback) {
                                mergedRange.fallback = simplifyNode({
                                    type: typeComposite,
                                    models: run.map(r => r.fallback)
                                }, enableHoist);
                            }
                            hoisted.push(simplifyNode(mergedRange, enableHoist));
                        }
                        i = j;
                    }
                    finalModels = hoisted;
                }

                if (finalModels.length === 0) return EMPTY_NODE;
                if (finalModels.length === 1 && !node.transformation) return finalModels[0];
                node.models = finalModels;
                return node;
            }

            if (node.type === typeRange) {
                const rawEntries = Array.isArray(node.entries) ? node.entries : [];
                const optFallback = node.fallback ? simplifyNode(node.fallback, enableHoist) : null;
                const mapped = rawEntries.map(e => ({
                    threshold: e.threshold,
                    model: simplifyNode(e.model, enableHoist)
                })).sort((a, b) => a.threshold - b.threshold);

                const deduped = [];
                if (optFallback) {
                    let prevSig = getSig(optFallback);
                    for (const e of mapped) {
                        const s = getSig(e.model);
                        if (s !== prevSig) {
                            deduped.push(e);
                            prevSig = s;
                        }
                    }
                    if (deduped.length === 0 && !node.transformation) {
                        return optFallback;
                    }
                } else {
                    let prevSig = null;
                    for (let i = 0; i < mapped.length; i++) {
                        const s = getSig(mapped[i].model);
                        if (i === 0 || s !== prevSig) {
                            deduped.push(mapped[i]);
                            prevSig = s;
                        }
                    }
                }
                node.entries = deduped;
                if (optFallback) node.fallback = optFallback;
                else delete node.fallback;
                return node;
            }

            if (node.type === typeSelect) {
                const optFallback = node.fallback ? simplifyNode(node.fallback, enableHoist) : null;
                const fbSig = optFallback ? getSig(optFallback) : null;
                const optCases = [];
                let allEmpty = true;
                for (const c of (node.cases || [])) {
                    const optModel = simplifyNode(c.model, enableHoist);
                    const s = getSig(optModel);
                    if (fbSig !== null && s === fbSig) continue;
                    if (s !== EMPTY_SIG) allEmpty = false;
                    optCases.push({ when: c.when, model: optModel });
                }
                if (optFallback) {
                    if (optCases.length === 0 && !node.transformation) {
                        return optFallback;
                    }
                    node.cases = optCases;
                    node.fallback = optFallback;
                    return node;
                }
                if (allEmpty && !node.transformation && optCases.length <= 1 && (optCases.length === 0 || optCases[0].when === 'default')) {
                    return EMPTY_NODE;
                }
                node.cases = optCases;
                return node;
            }

            if (node.type === typeCondition) {
                const optTrue = node.on_true ? simplifyNode(node.on_true, enableHoist) : EMPTY_NODE;
                const optFalse = node.on_false ? simplifyNode(node.on_false, enableHoist) : EMPTY_NODE;
                if (!node.transformation && getSig(optTrue) === getSig(optFalse)) {
                    return optTrue;
                }
                node.on_true = optTrue;
                node.on_false = optFalse;
                return node;
            }

            return node;
        }

        if (!itemDef || typeof itemDef !== 'object' || !itemDef.model) return itemDef;
        const out = { ...itemDef };
        let optModel = simplifyNode(out.model, false);
        optModel = simplifyNode(optModel, true);
        optModel = simplifyNode(optModel, true);
        out.model = optModel;
        return out;
    }

    function computeRigidGroupSetForCubes(cubesData, keyPrefix, transSampleMaps) {
        const repMap = new Map();
        const mergedKeys = new Set();
        if (!Array.isArray(cubesData) || cubesData.length <= 1) {
            return { repMap, mergedKeys };
        }

        const cubeMatrices = cubesData.map((_, ci) => {
            const tk = `${keyPrefix}/${ci}`;
            const bySample = new Map();
            let firstValidSampleId = null;
            for (let mIdx = 0; mIdx < transSampleMaps.length; mIdx++) {
                const trans = transSampleMaps[mIdx]?.[tk];
                if (!trans) continue;
                const mat = transformObjToMatrix16Raw(trans);
                const det = det3OfMatrix16(mat);
                const sid = String(mIdx);
                bySample.set(sid, { mat, det });
                if (firstValidSampleId === null && Math.abs(det) > 1e-8) {
                    firstValidSampleId = sid;
                }
            }
            return { bySample, firstValidSampleId };
        });

        const buckets = new Map();
        for (let ci = 0; ci < cubesData.length; ci++) {
            if (!cubeMatrices[ci].firstValidSampleId) continue;
            const condKey = JSON.stringify(cubesData[ci]?.conditions || null);
            if (!buckets.has(condKey)) buckets.set(condKey, []);
            buckets.get(condKey).push(ci);
        }

        for (const indices of buckets.values()) {
            const remaining = [...indices];
            while (remaining.length > 0) {
                const repIdx = remaining.shift();
                const repInfo = cubeMatrices[repIdx];
                const repRefSampleId = repInfo.firstValidSampleId;
                const repRef = repInfo.bySample.get(repRefSampleId);
                const repRefInv = repRef ? invertAffineMatrix16(repRef.mat) : null;
                if (!repRefInv) continue;

                const members = [{ cubeIdx: repIdx, cubeData: cubesData[repIdx], relMat16: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] }];
                const stillRemaining = [];

                for (const candIdx of remaining) {
                    const candInfo = cubeMatrices[candIdx];
                    const candRef = candInfo.bySample.get(repRefSampleId);
                    if (!candRef || Math.abs(candRef.det) <= 1e-8) {
                        stillRemaining.push(candIdx);
                        continue;
                    }
                    const relMat0 = mulMatrix16(repRefInv, candRef.mat);
                    if (!isPureRigidMatrix16(relMat0, 1e-3) || !checkBoundsInMinecraftRange(cubesData[candIdx], relMat0)) {
                        stillRemaining.push(candIdx);
                        continue;
                    }

                    let rigidAcrossAll = true;
                    for (const [sid, rSample] of repInfo.bySample.entries()) {
                        const cSample = candInfo.bySample.get(sid);
                        if (!cSample) { rigidAcrossAll = false; break; }
                        if (Math.abs(rSample.det) <= 1e-8 || Math.abs(cSample.det) <= 1e-8) {
                            if ((Math.abs(rSample.det) <= 1e-8) !== (Math.abs(cSample.det) <= 1e-8)) {
                                rigidAcrossAll = false;
                                break;
                            }
                            continue;
                        }
                        const rInv = invertAffineMatrix16(rSample.mat);
                        if (!rInv) { rigidAcrossAll = false; break; }
                        const rel = mulMatrix16(rInv, cSample.mat);
                        for (let k = 0; k < 12; k++) {
                            if (Math.abs(rel[k] - relMat0[k]) > 5e-4) {
                                rigidAcrossAll = false;
                                break;
                            }
                        }
                        if (!rigidAcrossAll) break;
                    }
                    if (rigidAcrossAll) {
                        for (const sid of candInfo.bySample.keys()) {
                            if (!repInfo.bySample.has(sid)) {
                                rigidAcrossAll = false;
                                break;
                            }
                        }
                    }
                    if (rigidAcrossAll) {
                        members.push({ cubeIdx: candIdx, cubeData: cubesData[candIdx], relMat16: relMat0 });
                    } else {
                        stillRemaining.push(candIdx);
                    }
                }

                if (members.length > 1) {
                    const mergedModelJson = generateMergedRigidBaseModelJson(cubesData[repIdx], members);
                    repMap.set(repIdx, {
                        repIdx,
                        memberIndices: members.map(m => m.cubeIdx),
                        mergedModelJson
                    });
                    for (let mi = 1; mi < members.length; mi++) {
                        mergedKeys.add(`${keyPrefix}/${members[mi].cubeIdx}`);
                    }
                }
                remaining.length = 0;
                remaining.push(...stillRemaining);
            }
        }

        return { repMap, mergedKeys };
    }

    function buildRigidMergePlanForItem(animationData, idleFrame0, supportLefthand, handMode, itemId) {
        if (!Array.isArray(animationData) || animationData.length === 0) return null;
        const refFrame0 = idleFrame0 || animationData[0]?.frames?.[0];
        if (!refFrame0) return null;

        const transSampleMaps = [];
        for (const d of animationData) {
            for (const fiStr of Object.keys(d.frameTransformationsMap || {})) {
                if (d.frameTransformationsMap[fiStr]) transSampleMaps.push(d.frameTransformationsMap[fiStr]);
            }
            if (supportLefthand && d.frameTransformationsMap_LH) {
                for (const fiStr of Object.keys(d.frameTransformationsMap_LH)) {
                    if (d.frameTransformationsMap_LH[fiStr]) transSampleMaps.push(d.frameTransformationsMap_LH[fiStr]);
                }
            }
            if (d.frameTransformationsMap_3P) {
                for (const fiStr of Object.keys(d.frameTransformationsMap_3P)) {
                    if (d.frameTransformationsMap_3P[fiStr]) transSampleMaps.push(d.frameTransformationsMap_3P[fiStr]);
                }
            }
            if (supportLefthand && d.frameTransformationsMap_3P_LH) {
                for (const fiStr of Object.keys(d.frameTransformationsMap_3P_LH)) {
                    if (d.frameTransformationsMap_3P_LH[fiStr]) transSampleMaps.push(d.frameTransformationsMap_3P_LH[fiStr]);
                }
            }

            if (d.blendedTransMap) {
                for (const fiStr of Object.keys(d.blendedTransMap)) {
                    const comboMap = d.blendedTransMap[fiStr];
                    if (!comboMap) continue;
                    for (const comboKey of Object.keys(comboMap)) {
                        if (comboMap[comboKey]) transSampleMaps.push(comboMap[comboKey]);
                    }
                }
            }
            if (supportLefthand && d.blendedTransMap_LH) {
                for (const fiStr of Object.keys(d.blendedTransMap_LH)) {
                    const comboMap = d.blendedTransMap_LH[fiStr];
                    if (!comboMap) continue;
                    for (const comboKey of Object.keys(comboMap)) {
                        if (comboMap[comboKey]) transSampleMaps.push(comboMap[comboKey]);
                    }
                }
            }
        }

        if (idleFrame0) {
            const fallbackSlots = ['firstperson_righthand', 'thirdperson_righthand', 'gui', 'fixed', 'ground', 'head'];
            if (supportLefthand) fallbackSlots.push('firstperson_lefthand', 'thirdperson_lefthand');
            for (const slotName of fallbackSlots) {
                transSampleMaps.push(computeFrameTransformations(idleFrame0, slotName, false));
            }
        }

        const itemRes = computeRigidGroupSetForCubes(refFrame0.items || [], 'items', transSampleMaps);
        const mergedHandMemberSet = new Set();
        const handRepMaps = { right: new Map(), left: new Map() };
        let totalOriginalHand = 0;
        let totalMergedHand = 0;

        if (handMode === 'cube' && refFrame0.hand) {
            for (const side of ['right', 'left']) {
                const hCubes = refFrame0.hand[side];
                if (Array.isArray(hCubes) && hCubes.length > 0) {
                    totalOriginalHand += hCubes.length;
                    const hRes = computeRigidGroupSetForCubes(hCubes, `hand/${side}`, transSampleMaps);
                    handRepMaps[side] = hRes.repMap;
                    for (const k of hRes.mergedKeys) mergedHandMemberSet.add(k);
                    totalMergedHand += hRes.mergedKeys.size;
                }
            }
        }

        const origItems = Array.isArray(refFrame0.items) ? refFrame0.items.length : 0;
        const mergedItems = itemRes.mergedKeys.size;
        console.log(`[RigidMerge][${itemId}] items: ${origItems} -> ${origItems - mergedItems} (merged=${mergedItems}), cubeHands: ${totalOriginalHand} -> ${totalOriginalHand - totalMergedHand}`);

        return {
            mergedItemMemberSet: itemRes.mergedKeys,
            itemRepMap: itemRes.repMap,
            mergedHandMemberSet,
            handRepMaps
        };
    }

    // ============================================
    // エクスポート処理
    // ============================================

    /**
     * モデルJSONを生成（Java Block/Item形式）
     */
    function generateModelJson(elements, includeDisplay = true) {
        const model = {};

        // nullのエレメントをフィルタリング
        const validElements = elements.filter(e => e !== null);

        // テクスチャサイズ（16以外の場合のみ）
        if (Project.texture_width !== 16 || Project.texture_height !== 16) {
            model.texture_size = [Project.texture_width, Project.texture_height];
        }

        // テクスチャ参照（Java Block形式）
        if (Texture.all.length > 0) {
            model.textures = {};
            Texture.all.forEach((tex) => {
                // Java形式のテクスチャリンクを生成
                let link;
                if (tex.path && tex.path.includes('textures')) {
                    // パスからリソースパスを抽出
                    const match = tex.path.match(/assets[\/\\]([^\/\\]+)[\/\\]textures[\/\\](.+)\.png$/i);
                    if (match) {
                        link = match[1] + ':' + match[2].replace(/\\/g, '/');
                    }
                }
                if (!link) {
                    // フォールバック: ファイル名のみ
                    link = tex.name.replace(/\.png$/i, '');
                }
                model.textures[tex.id] = link;
            });
        }

        // エレメント
        if (validElements.length > 0) {
            model.elements = validElements;
        }

        // Display設定（Java Block/Item形式）
        if (includeDisplay) {
            const display = {};
            const displaySlots = [
                'thirdperson_righthand',
                'thirdperson_lefthand',
                'firstperson_righthand',
                'firstperson_lefthand',
                'gui',
                'head',
                'ground',
                'fixed'
            ];

            for (const slot of displaySlots) {
                if (Project.display_settings && Project.display_settings[slot]) {
                    const ds = Project.display_settings[slot];
                    const slotData = {};

                    // rotation
                    if (ds.rotation && (ds.rotation[0] !== 0 || ds.rotation[1] !== 0 || ds.rotation[2] !== 0)) {
                        slotData.rotation = [...ds.rotation];
                    }

                    // translation
                    if (ds.translation && (ds.translation[0] !== 0 || ds.translation[1] !== 0 || ds.translation[2] !== 0)) {
                        slotData.translation = [...ds.translation];
                    }

                    // scale
                    if (ds.scale && (ds.scale[0] !== 1 || ds.scale[1] !== 1 || ds.scale[2] !== 1)) {
                        slotData.scale = [...ds.scale];
                    }

                    if (Object.keys(slotData).length > 0) {
                        display[slot] = slotData;
                    }
                }
            }

            if (Object.keys(display).length > 0) {
                model.display = display;
            }
        }

        return model;
    }

    /**
     * 1フレーム分の hand / items transformation マップを生成する共有ヘルパー
     * @param {Object} frame
     * @param {string} displaySlot
     * @param {boolean} includeHand
     * @returns {Object}
     */
    function computeFrameTransformations(frame, displaySlot = 'firstperson_righthand', includeHand = true) {
        const frameTransformations = {};
        if (!frame) return frameTransformations;

        if (includeHand && frame.hand && projectSettings.hand_mode && projectSettings.hand_mode !== 'none') {
            for (const side of ['right', 'left']) {
                const handCubes = frame.hand[side];
                if (handCubes && handCubes.length > 0) {
                    let cubeIndex = 0;
                    for (const cubeData of handCubes) {
                        const transKey = `hand/${side}/${cubeIndex}`;
                        const transformation = computeTransformationForFrame(cubeData.displayData, displaySlot);
                        if (transformation) {
                            frameTransformations[transKey] = transformation;
                        }
                        cubeIndex++;
                    }
                }
            }
        }

        if (frame.items) {
            let cubeIndex = 0;
            for (const cubeData of frame.items) {
                const transKey = `items/${cubeIndex}`;
                const transformation = computeTransformationForFrame(cubeData.displayData, displaySlot);
                if (transformation) {
                    frameTransformations[transKey] = transformation;
                }
                cubeIndex++;
            }
        }

        return frameTransformations;
    }

    /**
     * アイテム定義JSONを生成（新仕様：display_contextで1人称/3人称切り替え）
     * @param {string} namespace - 名前空間 (e.g., 'mymod')
     * @param {string} modelPathPrefix - モデルパスプレフィックス (e.g., 'item/guns')
     * @param {string} itemId - アイテムのID (e.g., 'ak47')
     * @param {string} animationId - アニメーションID (e.g., 'idle')
     * @param {Array} frames - ベイクされたフレームデータ
     * @param {Array} slots - アタッチメントスロット（順序がindexに対応）
     * @param {object} idleFrame0 - idleアニメーションのフレーム0（fallback用）
     * @param {Array} blendLayers - ブレンドレイヤー情報の配列 [{config, frameCount}]
     * @param {Object} leftHandOptions - 左利き対応オプション { supportLefthand, frameTransformationsMap_LH, frameTransformationsMap_3P_LH }
     * @param {Object|null} rigidMergePlan - 剛体統合プラン
     * @param {Object|null} blendedTransMaps - ボーンオーバーレイ方式のブレンド済み変換マップ { rh, lh }
     */
    async function generateItemDefinitionJson(namespace, modelPathPrefix, itemId, animationId, frames, slots, idleFrame0, frameTransformationsMap, pathMapping, frames3P = null, frameTransformationsMap_3P = null, blendLayers = [], leftHandOptions = {}, rigidMergePlan = null, blendedTransMaps = null) {
        // モデルパスのベース（base/なし、短縮パス使用）
        const baseModelPath = `${namespace}:${modelPathPrefix}/${itemId}`;
        const idleBasePath = baseModelPath;
        const mergedItemSet = rigidMergePlan?.mergedItemMemberSet || null;
        const mergedHandSet = rigidMergePlan?.mergedHandMemberSet || null;

        // ========================================
        // ヘルパー: transformationを含むモデルエントリを生成 (specialBase / initialTransform 対応)
        // ========================================
        function makeModelEntry(modelPath, transformation, specialBase = null, initialTransform = null) {
            if (specialBase) {
                let entry = {
                    type: 'minecraft:special',
                    base: specialBase,
                    model: { type: 'minecraft:player_head' }
                };
                if (initialTransform) {
                    entry = {
                        type: 'minecraft:composite',
                        models: [ entry ],
                        transformation: initialTransform
                    };
                }
                if (transformation) {
                    entry = {
                        type: 'minecraft:composite',
                        models: [ entry ],
                        transformation: transformation
                    };
                }
                return entry;
            }

            const entry = { type: 'minecraft:model', model: modelPath };
            if (transformation) entry.transformation = transformation;
            return entry;
        }

        // ========================================
        // ヘルパー: グループ名の汎用条件式 (floats / strings / flags) ラッピング
        // ========================================
        function wrapModelWithConditions(innerModel, conditionNode) {
            if (!conditionNode) return innerModel;
            return applyConditionNode(innerModel, conditionNode);
        }

        function applyConditionNode(innerModel, node) {
            switch (node.type) {
                case 'floats':
                    return applyFloatsCondition(innerModel, node);
                case 'strings':
                    return applyStringsCondition(innerModel, node);
                case 'flags':
                    return applyFlagsCondition(innerModel, node);
                case 'and':
                    return applyAndCondition(innerModel, node);
                case 'or':
                    return applyOrCondition(innerModel, node);
                default:
                    return innerModel;
            }
        }

        function applyFloatsCondition(innerModel, node) {
            const entries = [];
            if (node.negate) {
                if (node.min !== null && node.max !== null) {
                    entries.push({ threshold: node.min, model: { type: 'minecraft:empty' } });
                    entries.push({ threshold: node.max + 1, model: innerModel });
                    return { type: 'minecraft:range_dispatch', property: 'minecraft:custom_model_data', index: node.index, entries, fallback: innerModel, scale: 1.0 };
                } else if (node.min !== null) {
                    entries.push({ threshold: node.min, model: { type: 'minecraft:empty' } });
                    return { type: 'minecraft:range_dispatch', property: 'minecraft:custom_model_data', index: node.index, entries, fallback: innerModel, scale: 1.0 };
                } else {
                    entries.push({ threshold: node.max + 1, model: innerModel });
                    return { type: 'minecraft:range_dispatch', property: 'minecraft:custom_model_data', index: node.index, entries, fallback: { type: 'minecraft:empty' }, scale: 1.0 };
                }
            } else {
                if (node.min !== null && node.max !== null) {
                    entries.push({ threshold: node.min, model: innerModel });
                    entries.push({ threshold: node.max + 1, model: { type: 'minecraft:empty' } });
                    return { type: 'minecraft:range_dispatch', property: 'minecraft:custom_model_data', index: node.index, entries, fallback: { type: 'minecraft:empty' }, scale: 1.0 };
                } else if (node.min !== null) {
                    entries.push({ threshold: node.min, model: innerModel });
                    return { type: 'minecraft:range_dispatch', property: 'minecraft:custom_model_data', index: node.index, entries, fallback: { type: 'minecraft:empty' }, scale: 1.0 };
                } else {
                    entries.push({ threshold: node.max + 1, model: { type: 'minecraft:empty' } });
                    return { type: 'minecraft:range_dispatch', property: 'minecraft:custom_model_data', index: node.index, entries, fallback: innerModel, scale: 1.0 };
                }
            }
        }

        function applyStringsCondition(innerModel, node) {
            if (node.negate) {
                return {
                    type: 'minecraft:select',
                    property: 'minecraft:custom_model_data',
                    index: node.index,
                    cases: [{ when: node.value, model: { type: 'minecraft:empty' } }],
                    fallback: innerModel
                };
            }
            return {
                type: 'minecraft:select',
                property: 'minecraft:custom_model_data',
                index: node.index,
                cases: [{ when: node.value, model: innerModel }],
                fallback: { type: 'minecraft:empty' }
            };
        }

        function applyFlagsCondition(innerModel, node) {
            return {
                type: 'minecraft:condition',
                property: 'minecraft:custom_model_data',
                index: node.index,
                on_true: node.negate ? { type: 'minecraft:empty' } : innerModel,
                on_false: node.negate ? innerModel : { type: 'minecraft:empty' }
            };
        }

        function negateConditionNode(node) {
            switch (node.type) {
                case 'floats':
                case 'strings':
                case 'flags':
                case 'and':
                    return { ...node, negate: !node.negate };
                case 'or':
                    return { type: 'and', conditions: [node], negate: true };
                default:
                    return node;
            }
        }

        function applyAndCondition(innerModel, node) {
            if (node.negate) {
                const negatedGroups = node.conditions.map(cond => negateConditionNode(cond));
                return applyOrCondition(innerModel, { type: 'or', groups: negatedGroups });
            }
            let model = innerModel;
            for (const cond of node.conditions) {
                model = applyConditionNode(model, cond);
            }
            return model;
        }

        function applyOrCondition(innerModel, node) {
            if (node.negate) {
                const negatedConditions = node.groups.map(group => negateConditionNode(group));
                return applyAndCondition(innerModel, { type: 'and', conditions: negatedConditions, negate: false });
            }
            const orModels = node.groups.map(group => applyConditionNode(innerModel, group));
            if (orModels.length === 0) return innerModel;
            if (orModels.length === 1) return orModels[0];
            return { type: 'minecraft:composite', models: orModels };
        }

        // ========================================
        // ヘルパー: player_head腕用 initialTransform 計算
        // ========================================
        function calculateInitialTransform(originalCube, side) {
            if (!originalCube || !originalCube.from || !originalCube.to) return null;

            const inflate = originalCube.inflate || 0;
            const dx = (originalCube.to[0] - originalCube.from[0]) + inflate * 2;
            const dy = (originalCube.to[1] - originalCube.from[1]) + inflate * 2;
            const dz = (originalCube.to[2] - originalCube.from[2]) + inflate * 2;

            let sx = dx / 8.0;
            let sy = dy / 8.0;
            let sz = dz / 8.0;

            if (side === 'right') {
                sx *= 1.02;
                sy *= 1.00;
                sz *= 0.98;
            } else if (side === 'left') {
                sx *= 0.99;
                sy *= 1.02;
                sz *= 1.01;
            }

            const r = v => Math.round(v * 10000000) / 10000000;
            const localYawOffset = -4.5;
            const rotEuler = side === 'left' ? [0, -4.5 - localYawOffset, 180] : [0, 4.5 + localYawOffset, -180];
            const r_rad = rotEuler.map(d => d * Math.PI / 180);
            const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(r_rad[0], r_rad[1], r_rad[2], 'XYZ'));

            const localOffset = new THREE.Vector3(8, 12, 8);
            const pivot = new THREE.Vector3(8, 8, 8).sub(localOffset);
            const s = new THREE.Vector3(sx, sy, sz);

            const rotScaledPivot = pivot.clone().multiply(s).applyQuaternion(quat);
            const targetCenter = new THREE.Vector3(8, 8, 8);
            const baseTrans = targetCenter.clone().sub(rotScaledPivot).divideScalar(16);

            return {
                translation: [r(baseTrans.x), r(baseTrans.y), r(baseTrans.z)],
                left_rotation: [r(quat.x), r(quat.y), r(quat.z), r(quat.w)],
                right_rotation: [0, 0, 0, 1],
                scale: [r(s.x), r(s.y), r(s.z)]
            };
        }

        const supportLefthand = leftHandOptions?.supportLefthand !== undefined
            ? !!leftHandOptions.supportLefthand
            : !!projectSettings.support_lefthand;
        const frameTransformationsMap_LH = leftHandOptions?.frameTransformationsMap_LH || null;
        const frameTransformationsMap_3P_LH = leftHandOptions?.frameTransformationsMap_3P_LH || null;
        const blendedTransMap = blendedTransMaps?.rh || null;
        const blendedTransMap_LH = blendedTransMaps?.lh || null;

        // ブレンドレイヤーを重ねた実効transformationを取得
        function getEffectiveTrans(transKey, mainFrameIdx, blendFramesByLayer, useLeftHand = false) {
            const activeMap = useLeftHand && frameTransformationsMap_LH
                ? frameTransformationsMap_LH
                : frameTransformationsMap;
            const hasActiveBlend = Array.isArray(blendFramesByLayer) && blendFramesByLayer.some(bf => bf > 0);
            if (hasActiveBlend) {
                const comboKey = blendFramesByLayer.join(',');
                const activeBlendMap = useLeftHand && blendedTransMap_LH
                    ? blendedTransMap_LH
                    : blendedTransMap;
                const blended = activeBlendMap?.[mainFrameIdx]?.[comboKey]?.[transKey];
                if (blended) return blended;
            }
            return activeMap[mainFrameIdx]?.[transKey] || null;
        }

        // 一つのフレームのコンポジットモデルを構築（ブレンド状態考慮）
        function buildCompositeForFrame(mainFrameIdx, blendFramesByLayer, useLeftHand = false) {
            const frame = frames[mainFrameIdx];
            const compositeModels = [];

            if (frame.hand && projectSettings.hand_mode && projectSettings.hand_mode !== 'none') {
                const isShaderHand = projectSettings.hand_mode === 'shader';

                const genHandModels = (side) => {
                    const cubes = frame.hand[side];
                    if (!cubes || cubes.length === 0) return null;
                    const models = [];
                    const specialBase = isShaderHand ? `${baseModelPath}/h/${side}_hand` : null;
                    const shortSide = side === 'right' ? 'r' : 'l';

                    for (let ci = 0; ci < cubes.length; ci++) {
                        const transKey  = `hand/${side}/${ci}`;
                        if (!isShaderHand && mergedHandSet && mergedHandSet.has(transKey)) continue;
                        const modelPath = `${baseModelPath}/h/${shortSide}/${ci}`;
                        const transformation = getEffectiveTrans(transKey, mainFrameIdx, blendFramesByLayer, useLeftHand);

                        let initialTransform = null;
                        if (isShaderHand) {
                            const originalCube = frames[0]?.hand?.[side]?.[ci]?.cube;
                            initialTransform = calculateInitialTransform(originalCube, side);
                        }

                        models.push(makeModelEntry(modelPath, transformation, specialBase, initialTransform));
                    }
                    return { type: 'minecraft:composite', models };
                };

                const rightModel = genHandModels('right');
                if (rightModel) compositeModels.push(rightModel);

                const leftModel = genHandModels('left');
                if (leftModel) compositeModels.push(leftModel);
            }

            if (frame.items && frame.items.length > 0) {
                const itemModels = [];
                for (let ci = 0; ci < frame.items.length; ci++) {
                    const transKey = `items/${ci}`;
                    if (mergedItemSet && mergedItemSet.has(transKey)) continue;
                    const modelPath = `${baseModelPath}/${ci}`;
                    const transformation = getEffectiveTrans(transKey, mainFrameIdx, blendFramesByLayer, useLeftHand);
                    let entry = makeModelEntry(modelPath, transformation);
                    const cond = frame.items[ci]?.conditions ?? frames[0]?.items?.[ci]?.conditions;
                    if (cond) entry = wrapModelWithConditions(entry, cond);
                    itemModels.push(entry);
                }
                compositeModels.push({ type: 'minecraft:composite', models: itemModels });
            }

            return { type: 'minecraft:composite', models: compositeModels };
        }

        // ブレンドレイヤーをネストしたフレームモデルを再帰的に構築
        function buildFrameModel(mainFrameIdx, layerIdx, blendFramesByLayer, useLeftHand = false) {
            if (layerIdx >= blendLayers.length) {
                return buildCompositeForFrame(mainFrameIdx, blendFramesByLayer, useLeftHand);
            }
            const layer = blendLayers[layerIdx];
            const entries = [];
            for (let bf = 1; bf < layer.frameCount; bf++) {
                const nextFrames = [...blendFramesByLayer];
                nextFrames[layerIdx] = bf;
                entries.push({ threshold: bf, model: buildFrameModel(mainFrameIdx, layerIdx + 1, nextFrames, useLeftHand) });
            }
            const fallbackFrames = [...blendFramesByLayer];
            fallbackFrames[layerIdx] = 0;
            return {
                type: 'minecraft:range_dispatch',
                property: 'minecraft:custom_model_data',
                index: layer.config.floats_index,
                entries,
                fallback: buildFrameModel(mainFrameIdx, layerIdx + 1, fallbackFrames, useLeftHand)
            };
        }

        // ========================================
        // 1人称視点用のentries生成
        // ========================================
        const initialBlendFrames = new Array(blendLayers.length).fill(0);
        async function buildFirstPersonEntries(useLeftHand = false) {
            const entries = [];
            for (let frameIdx = 0; frameIdx < frames.length; frameIdx++) {
                if (frameIdx % 20 === 0) await delay(0);
                entries.push({
                    threshold: frameIdx,
                    model: buildFrameModel(frameIdx, 0, initialBlendFrames, useLeftHand)
                });
            }
            return entries;
        }
        const firstPersonEntries = await buildFirstPersonEntries(false);
        const firstPersonEntries_LH = supportLefthand ? await buildFirstPersonEntries(true) : null;

        // ========================================
        // 各display context用のfallbackモデル生成ヘルパー
        // idleFrame0のdisplayDataから各context用のtransformationを再計算
        // ========================================
        function buildFallbackForSlot(displaySlot) {
            const contextModels = [];

            if (idleFrame0 && idleFrame0.items && idleFrame0.items.length > 0) {
                const itemModels = [];
                for (let cubeIdx = 0; cubeIdx < idleFrame0.items.length; cubeIdx++) {
                    if (mergedItemSet && mergedItemSet.has(`items/${cubeIdx}`)) continue;
                    const modelPath = `${idleBasePath}/${cubeIdx}`;
                    const transformation = computeTransformationForFrame(idleFrame0.items[cubeIdx].displayData, displaySlot);
                    let entry = makeModelEntry(modelPath, transformation);
                    const cond = idleFrame0.items[cubeIdx]?.conditions;
                    if (cond) entry = wrapModelWithConditions(entry, cond);
                    itemModels.push(entry);
                }
                contextModels.push({
                    type: 'minecraft:composite',
                    models: itemModels
                });
            }

            return {
                type: 'minecraft:composite',
                models: [
                    {
                        type: 'minecraft:range_dispatch',
                        property: 'minecraft:custom_model_data',
                        index: 0,
                        entries: [
                            {
                                threshold: 0,
                                model: {
                                    type: 'minecraft:composite',
                                    models: contextModels
                                }
                            }
                        ]
                    }
                ]
            };
        }

        // ========================================
        // 3人称用エントリ生成
        // ========================================
        async function buildThirdPersonModel(transMap3P, fallbackSlot) {
            if (frames3P && transMap3P) {
                const entries3P = [];
                for (let frameIdx = 0; frameIdx < frames3P.length; frameIdx++) {
                    if (frameIdx % 20 === 0) await delay(0);
                    const frame = frames3P[frameIdx];
                    const compositeModels = [];

                    if (frame && frame.items && frame.items.length > 0) {
                        const itemModels = [];
                        for (let cubeIdx = 0; cubeIdx < frame.items.length; cubeIdx++) {
                            const transKey = `items/${cubeIdx}`;
                            if (mergedItemSet && mergedItemSet.has(transKey)) continue;
                            const modelPath = `${baseModelPath}/${cubeIdx}`;
                            const transformation = transMap3P[frameIdx]?.[transKey] || null;
                            let entry = makeModelEntry(modelPath, transformation);
                            const cond = frame.items[cubeIdx]?.conditions ?? idleFrame0?.items?.[cubeIdx]?.conditions;
                            if (cond) entry = wrapModelWithConditions(entry, cond);
                            itemModels.push(entry);
                        }
                        compositeModels.push({
                            type: 'minecraft:composite',
                            models: itemModels
                        });
                    }

                    entries3P.push({
                        threshold: frameIdx,
                        model: {
                            type: 'minecraft:composite',
                            models: compositeModels
                        }
                    });
                }
                return {
                    type: 'minecraft:range_dispatch',
                    property: 'minecraft:custom_model_data',
                    index: 0,
                    entries: entries3P
                };
            }
            return buildFallbackForSlot(fallbackSlot);
        }

        const thirdPersonModel = await buildThirdPersonModel(frameTransformationsMap_3P, 'thirdperson_righthand');
        const thirdPersonModel_LH = supportLefthand
            ? await buildThirdPersonModel(frameTransformationsMap_3P_LH, 'thirdperson_lefthand')
            : null;

        // 最終的なアイテム定義JSON
        // display_context別にtransformationを分ける
        const cases = [];
        if (supportLefthand) {
            cases.push(
                {
                    when: 'firstperson_righthand',
                    model: {
                        type: 'minecraft:range_dispatch',
                        property: 'minecraft:custom_model_data',
                        index: 0,
                        entries: firstPersonEntries
                    }
                },
                {
                    when: 'firstperson_lefthand',
                    model: {
                        type: 'minecraft:range_dispatch',
                        property: 'minecraft:custom_model_data',
                        index: 0,
                        entries: firstPersonEntries_LH
                    }
                },
                {
                    when: 'thirdperson_righthand',
                    model: thirdPersonModel
                },
                {
                    when: 'thirdperson_lefthand',
                    model: thirdPersonModel_LH
                }
            );
        } else {
            cases.push(
                {
                    when: ['firstperson_righthand', 'firstperson_lefthand'],
                    model: {
                        type: 'minecraft:range_dispatch',
                        property: 'minecraft:custom_model_data',
                        index: 0,
                        entries: firstPersonEntries
                    }
                },
                {
                    when: ['thirdperson_righthand', 'thirdperson_lefthand'],
                    model: thirdPersonModel
                }
            );
        }
        cases.push(
            {
                when: 'gui',
                model: buildFallbackForSlot('gui')
            },
            {
                when: 'fixed',
                model: buildFallbackForSlot('fixed')
            },
            {
                when: 'ground',
                model: buildFallbackForSlot('ground')
            },
            {
                when: 'head',
                model: buildFallbackForSlot('head')
            }
        );

        const itemDefinition = {
            model: {
                type: 'minecraft:select',
                property: 'minecraft:display_context',
                cases
            }
        };

        // スワップ時のアニメーション設定（OFFの場合のみ明示的に出力して無効化する）
        if (!projectSettings.hand_animation_on_swap) {
            itemDefinition.hand_animation_on_swap = false;
            itemDefinition.swap_animation_scale = 0;
        }

        return optimizeItemDefinitionTree(itemDefinition, {
            useMatrix16: true,
            stripMinecraftNamespace: true
        });
    }

    /**
     * ディレクトリを削除して再作成
     */
    async function ensureCleanDirectory(dirPath) {
        const fs = require('fs');
        const path = require('path');

        if (fs.existsSync(dirPath)) {
            // 既存ファイルを削除
            const files = fs.readdirSync(dirPath);
            for (const file of files) {
                const filePath = path.join(dirPath, file);
                const stat = fs.statSync(filePath);
                if (stat.isDirectory()) {
                    await ensureCleanDirectory(filePath);
                    fs.rmdirSync(filePath);
                } else {
                    fs.unlinkSync(filePath);
                }
            }
        } else {
            fs.mkdirSync(dirPath, { recursive: true });
        }
    }

    /**
     * ファイルを書き込み
     */
    function writeJsonFile(filePath, content, isRawText = false) {
        const fs = require('fs');
        const path = require('path');

        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        // RawTextまたはJSON
        if (isRawText) {
            fs.writeFileSync(filePath, content, 'utf8');
        } else {
            fs.writeFileSync(filePath, JSON.stringify(content), 'utf8');
        }
    }

    /**
     * メインエクスポート処理
     */
    async function performExport() {
        const path = require('path');
        const fs = require('fs');

        // Edit画面に切り替え（Paint/Display/Animationタブから安全に出力するため）
        if (Modes.id !== 'edit') {
            Modes.options.edit.select();
            // Blockbenchの状態が安定するまで待機
            await delay(200);
        }

        // エクスポート警告をリセット
        exportWarnings = [];

        // バリデーション
        const validation = validateModelStructure();
        if (!validation.valid) {
            Blockbench.showMessageBox({
                title: t('export.error.title'),
                message: t('export.error.model_structure') + validation.errors.join('\n'),
                icon: 'error'
            });
            return;
        }

        // 設定チェック
        if (!projectSettings.item_id || !projectSettings.pack_mcmeta_path) {
            Blockbench.showMessageBox({
                title: t('export.error.title'),
                message: t('export.error.settings'),
                icon: 'warning'
            });
            return;
        }


        // pack.mcmetaからリソースパックのルートを取得
        const packRoot = path.dirname(projectSettings.pack_mcmeta_path);
        const assetsDir = path.join(packRoot, 'assets', projectSettings.namespace);
        const models_dir = path.join(assetsDir, 'models');
        const items_dir = path.join(assetsDir, 'items');

        // 設定が空の場合、ブレンド対象以外のアニメーションを全てデフォルトでエクスポート対象とする
        if (!projectSettings.animations_to_export || projectSettings.animations_to_export.length === 0) {
            const blendAnimIds = new Set(
                (Array.isArray(projectSettings.blend_animations) ? projectSettings.blend_animations : [])
                    .map(b => b.animation_id).filter(Boolean)
            );
            projectSettings.animations_to_export = Animator.animations.map(a => a.name).filter(n => !blendAnimIds.has(n));
        }

        // エクスポート対象チェック
        if (!projectSettings.animations_to_export || projectSettings.animations_to_export.length === 0) {
            Blockbench.showMessageBox({
                title: t('export.error.title'),
                message: t('export.error.no_anims'),
                icon: 'warning'
            });
            return;
        }

        // 未保存のテクスチャを保存
        const unsavedTextures = Texture.all.filter(tex => !tex.saved && tex.path);
        if (unsavedTextures.length > 0) {
            console.log(`Saving ${unsavedTextures.length} unsaved textures...`);
            for (const tex of unsavedTextures) {
                try {
                    await tex.save();
                } catch (e) {
                    console.warn(`Failed to save texture ${tex.name}:`, e);
                }
            }
        }

        // パスのないテクスチャ（新規作成されてまだ保存されていないもの）は保存ダイアログを開く
        const newTextures = Texture.all.filter(tex => !tex.path);
        if (newTextures.length > 0) {
            Blockbench.showMessageBox({
                title: t('export.error.unsaved_tex.title'),
                message: t('export.error.unsaved_tex', { count: newTextures.length }),
                icon: 'warning'
            });
            return;
        }

        console.log("Toi's Item Animator - Starting export with settings:", projectSettings);
        try {

        const rootGroup = findGroupByName('root');
        const slots = getChildGroups(rootGroup).filter(g => g.name !== 'hand');

        let exportedCount = 0;
        let totalFilesToWrite = 0;
        const allFilesToWrite = [];
        const animationData = [];

        // 事前処理用プログレスダイアログを作成
        const prepDialog = new Dialog({
            id: 'export_prep',
            title: t('export.prep.title', { item_id: projectSettings.item_id }),
            lines: [
                `<div style="padding: 20px; min-width: 400px;">
                    <div id="prep_message" style="text-align: center; font-size: 14px; margin-bottom: 12px;">${t('export.prep.preparing')}</div>
                    <div style="background: #333; border-radius: 4px; height: 8px; overflow: hidden; margin-bottom: 8px;">
                        <div id="prep_progress_bar" style="background: #4CAF50; height: 100%; width: 0%; transition: width 0.15s ease;"></div>
                    </div>
                    <div id="prep_detail" style="text-align: center; font-size: 12px; color: #999;"></div>
                </div>`
            ],
            buttons: [],
            cancel_on_click_outside: false
        });
        prepDialog.show();

        const updatePrepProgress = (msg, detail, progress) => {
            const msgEl = document.getElementById('prep_message');
            const detailEl = document.getElementById('prep_detail');
            const barEl = document.getElementById('prep_progress_bar');
            if (msgEl) msgEl.textContent = msg;
            if (detailEl) detailEl.textContent = detail || '';
            if (barEl) barEl.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        };

        let animIndex = 0;

        const animationsToExport = projectSettings.animations_to_export;

            // v2: item_id直下のディレクトリをクリーンアップ（base/なし）
            const baseModelDir = path.join(
                models_dir,
                projectSettings.model_path_prefix,
                projectSettings.item_id
            );
            await ensureCleanDirectory(baseModelDir);

            // パスマッピングを作成（ディレクトリ名短縮用）
            const pathMapping = createPathMapping(slots);

            // ブレンド用アニメーションのボーンローカル差分を事前サンプリング（ユニーク1回ずつ）
            const blendDeltaCache = new Map();
            const uniqueBlendIds = new Set();
            for (const animName of animationsToExport) {
                for (const bc of getBlendAnimationsForMain(animName)) {
                    if (bc?.animation_id) uniqueBlendIds.add(bc.animation_id);
                }
            }
            for (const blendId of uniqueBlendIds) {
                const blendAnim = Animator.animations.find(a => a.name === blendId);
                if (!blendAnim) {
                    console.warn(`[Blend] Animation "${blendId}" not found, skipping.`);
                    continue;
                }
                updatePrepProgress(
                    t('export.prep.blend_baking', { name: projectSettings.item_id, blend_id: blendId }),
                    projectSettings.item_id,
                    0
                );
                await delay(5);
                const sample = await sampleBlendBoneDeltas(blendAnim, projectSettings.fps_constant);
                blendDeltaCache.set(blendId, sample);
                console.log(`[Blend] Sampled bone deltas for "${blendId}": ${sample.frameCount} frames, ${sample.affectedGroups.length} bone(s)`);
            }

            const totalAnims = animationsToExport.length;
            let animProcessed = 0;

            for (const animName of animationsToExport) {
            const animProgress = (animProcessed / totalAnims) * 100;
            updatePrepProgress(
                t('export.prep.anim_processing', { name: animName }),
                t('export.prep.anim_count', { current: animProcessed + 1, total: totalAnims }),
                animProgress
            );
            await delay(10);

            const animation = Animator.animations.find(a => a.name === animName);
            if (!animation) {
                console.log(`Animation "${animName}" not found, skipping...`);
                animIndex++;
                continue;
            }

            console.log(`Exporting animation: ${animName}`);

            // このアニメーションに適用されるブレンドレイヤーを取得
            const blendConfigs = getBlendAnimationsForMain(animName);
            const blendLayerSamples = [];
            for (const bc of blendConfigs) {
                const sample = blendDeltaCache.get(bc.animation_id);
                if (sample) {
                    blendLayerSamples.push({
                        config: bc,
                        frameCount: sample.frameCount,
                        frameDeltas: sample.frameDeltas,
                        affectedGroups: sample.affectedGroups
                    });
                }
            }
            const blendLayers = blendLayerSamples.map(s => ({
                config: s.config,
                frameCount: s.frameCount
            }));

            const supportLefthand = !!projectSettings.support_lefthand;
            const hasBlends = blendLayerSamples.length > 0;
            const blendedTransMap = hasBlends ? {} : null;
            const blendedTransMap_LH = (hasBlends && supportLefthand) ? {} : null;
            const exportCubes = hasBlends ? collectExportCubes(rootGroup, projectSettings.hand_mode || 'none') : null;

            // アニメーションをベイク（ブレンドがある場合は各フレームのボーン階層上でオーバーレイも同時ベイク）
            updatePrepProgress(
                t('export.prep.anim_baking', { name: animName }),
                t('export.prep.anim_count', { current: animProcessed + 1, total: totalAnims }),
                animProgress
            );
            await delay(5);
            const frames = await bakeAnimation(
                animation,
                projectSettings.fps_constant,
                hasBlends ? async (fi) => {
                    const { rhByCombo, lhByCombo } = await bakeBlendedTransformationsForFrame(
                        rootGroup,
                        exportCubes,
                        blendLayerSamples,
                        supportLefthand
                    );
                    blendedTransMap[fi] = rhByCombo;
                    if (supportLefthand) {
                        blendedTransMap_LH[fi] = lhByCombo;
                    }
                } : null
            );
            console.log(`Baked ${frames.length} frames for animation "${animName}"`);

            // ========================================
            // Phase 1: 全フレームのtransformationデータを計算
            // ========================================
            const frameTransformationsMap = {};  // frameIdx -> { transKey -> transformationObject }
            const frameTransformationsMap_LH = supportLefthand ? {} : null;

            for (let frameIndex = 0; frameIndex < frames.length; frameIndex++) {
                // UI更新（10フレームごと）
                if (frameIndex % 10 === 0) {
                    const frameProgress = animProgress + ((frameIndex / frames.length) / totalAnims) * 100;
                    updatePrepProgress(
                        t('export.prep.trans_calc', { name: animName }),
                        t('export.prep.frame_count', { current: frameIndex + 1, total: frames.length }),
                        frameProgress
                    );
                    await delay(1);
                }
                const frame = frames[frameIndex];
                frameTransformationsMap[frameIndex] = computeFrameTransformations(frame, 'firstperson_righthand', true);
                if (supportLefthand) {
                    frameTransformationsMap_LH[frameIndex] = computeFrameTransformations(frame, 'firstperson_lefthand', true);
                }
            }

            // ========================================
            // 3人称用ベイク（thirdperson_animationsに含まれる場合のみ）
            // ========================================
            let frames3P = null;
            let frameTransformationsMap_3P = null;
            let frameTransformationsMap_3P_LH = null;

            const thirdpersonAnims = Array.isArray(projectSettings.thirdperson_animations)
                ? projectSettings.thirdperson_animations : [];

            if (thirdpersonAnims.includes(animName)) {
                updatePrepProgress(
                    t('export.prep.tp3_baking', { name: animName }),
                    t('export.prep.anim_count', { current: animProcessed + 1, total: totalAnims }),
                    animProgress
                );
                await delay(5);

                frames3P = await bakeAnimation_3P(animation, projectSettings.fps_constant);
                console.log(`Baked ${frames3P.length} frames (3P) for animation "${animName}"`);

                frameTransformationsMap_3P = {};
                frameTransformationsMap_3P_LH = supportLefthand ? {} : null;
                for (let frameIndex = 0; frameIndex < frames3P.length; frameIndex++) {
                    const frame3P = frames3P[frameIndex];
                    frameTransformationsMap_3P[frameIndex] = computeFrameTransformations(frame3P, 'thirdperson_righthand', false);
                    if (supportLefthand) {
                        frameTransformationsMap_3P_LH[frameIndex] = computeFrameTransformations(frame3P, 'thirdperson_lefthand', false);
                    }
                }
            }

            // アニメーションデータを保存（Phase 3のアイテム定義生成用）
            animationData.push({
                animName,
                frames,
                slots,
                frameTransformationsMap,
                frameTransformationsMap_LH,
                frames3P,
                frameTransformationsMap_3P,
                frameTransformationsMap_3P_LH,
                blendLayers,
                blendedTransMap,
                blendedTransMap_LH
            });

            console.log(`Prepared ${Object.keys(frameTransformationsMap).length} frame transformations for animation "${animName}"`);
            animIndex++;
            animProcessed++;
        }

        // idleアニメーションのフレーム0を1回だけ取得（剛体統合解析 + fallback用）
        let cachedIdleFrame0 = null;
        const bakedIdleData = animationData.find(d => d.animName === 'idle');
        if (bakedIdleData && Array.isArray(bakedIdleData.frames) && bakedIdleData.frames.length > 0) {
            cachedIdleFrame0 = bakedIdleData.frames[0];
        } else {
            const idleAnimation = Animator.animations.find(a => a.name === 'idle');
            if (idleAnimation) {
                const idleFrames = await bakeAnimation(idleAnimation, projectSettings.fps_constant);
                if (idleFrames.length > 0) {
                    cachedIdleFrame0 = idleFrames[0];
                }
            }
        }

        // Tier 3: 全アニメーション・全視点・ブレンドを通じた剛体統合プラン構築
        updatePrepProgress(t('export.prep.rigid_merge'), projectSettings.item_id, 98);
        await delay(5);
        const rigidMergePlan = buildRigidMergePlanForItem(
            animationData,
            cachedIdleFrame0,
            !!projectSettings.support_lefthand,
            projectSettings.hand_mode || 'none',
            projectSettings.item_id
        );

        // ========================================
        // Phase 0 (統合後): ベースモデル & 腕・シェーダーファイル生成
        // ========================================
        const baseModelGenerated = new Set();
        const modelSourceFrames = [
            ...(cachedIdleFrame0 ? [cachedIdleFrame0] : []),
            ...animationData.map(d => d.frames?.[0]).filter(Boolean)
        ];

        for (const frame0 of modelSourceFrames) {
            if (frame0.hand && projectSettings.hand_mode && projectSettings.hand_mode !== 'none') {
                if (projectSettings.hand_mode === 'shader') {
                    const handDir = path.join(baseModelDir, 'h');
                    const makeEmptyHandDisplayModel = () => ({
                        format_version: "1.21.11",
                        credit: "Made with Toi's Item Animator",
                        textures: { particle: "block/soul_sand" },
                        display: {
                            thirdperson_righthand: { scale: [0, 0, 0] },
                            thirdperson_lefthand: { scale: [0, 0, 0] },
                            firstperson_righthand: { rotation: [0, 0, 0], translation: [0, 0, 0], scale: [1, 1, 1] },
                            firstperson_lefthand: { rotation: [0, 0, 0], translation: [0, 0, 0], scale: [1, 1, 1] },
                            ground: { scale: [0, 0, 0] },
                            gui: { scale: [0, 0, 0] },
                            fixed: { scale: [0, 0, 0] }
                        }
                    });

                    if (!baseModelGenerated.has('vanilla_hand_right')) {
                        allFilesToWrite.push({ path: path.join(handDir, 'right_hand.json'), content: makeEmptyHandDisplayModel(), name: 'h/right_hand' });
                        baseModelGenerated.add('vanilla_hand_right');
                    }
                    if (!baseModelGenerated.has('vanilla_hand_left')) {
                        allFilesToWrite.push({ path: path.join(handDir, 'left_hand.json'), content: makeEmptyHandDisplayModel(), name: 'h/left_hand' });
                        baseModelGenerated.add('vanilla_hand_left');
                    }

                    const resourcePackDir = path.dirname(projectSettings.pack_mcmeta_path);
                    const shadersDir = path.join(resourcePackDir, 'assets', 'minecraft', 'shaders', 'core');
                    if (!baseModelGenerated.has('vanilla_shader_files')) {
                        const overwriteShaders = !!projectSettings.overwrite_vanilla_shaders;
                        const shaderFiles = [
                            { fileName: 'entity.fsh', content: SHADER_26_3_FSH, name: 'shaders/core/entity.fsh' },
                            { fileName: 'entity.vsh', content: SHADER_26_3_VSH, name: 'shaders/core/entity.vsh' }
                        ];
                        for (const sf of shaderFiles) {
                            const shaderPath = path.join(shadersDir, sf.fileName);
                            if (overwriteShaders || !fs.existsSync(shaderPath)) {
                                allFilesToWrite.push({ path: shaderPath, content: sf.content, name: sf.name, isRawText: true });
                            } else {
                                console.log(`Skipping existing shader file (overwrite disabled): ${shaderPath}`);
                            }
                        }
                        baseModelGenerated.add('vanilla_shader_files');
                    }
                } else if (projectSettings.hand_mode === 'cube') {
                    const handTypes = [
                        { key: 'right', short: 'r' },
                        { key: 'left',  short: 'l' }
                    ];
                    for (const handType of handTypes) {
                        const handCubes = frame0.hand[handType.key];
                        if (handCubes && handCubes.length > 0) {
                            const handDir = path.join(baseModelDir, 'h', handType.short);
                            const handRepMap = rigidMergePlan?.handRepMaps?.[handType.key] || null;
                            for (let cubeIndex = 0; cubeIndex < handCubes.length; cubeIndex++) {
                                const modelKey = `hand/${handType.key}/${cubeIndex}`;
                                if (baseModelGenerated.has(modelKey)) continue;
                                baseModelGenerated.add(modelKey);
                                if (rigidMergePlan?.mergedHandMemberSet?.has(modelKey)) continue;
                                const cubeData = handCubes[cubeIndex];
                                const mergeGroup = handRepMap ? handRepMap.get(cubeIndex) : null;
                                const baseModel = mergeGroup
                                    ? mergeGroup.mergedModelJson
                                    : generateBaseModelJson(cubeData.element, cubeData.displayData, cubeData.cube);
                                allFilesToWrite.push({
                                    path: path.join(handDir, `${cubeIndex}.json`),
                                    content: baseModel,
                                    name: `h/${handType.short}/${cubeIndex}`
                                });
                            }
                        }
                    }
                }
            }

            if (frame0.items) {
                const itemRepMap = rigidMergePlan?.itemRepMap || null;
                for (let cubeIndex = 0; cubeIndex < frame0.items.length; cubeIndex++) {
                    const modelKey = `items/${cubeIndex}`;
                    if (baseModelGenerated.has(modelKey)) continue;
                    baseModelGenerated.add(modelKey);
                    if (rigidMergePlan?.mergedItemMemberSet?.has(modelKey)) continue;
                    const cubeData = frame0.items[cubeIndex];
                    const mergeGroup = itemRepMap ? itemRepMap.get(cubeIndex) : null;
                    const baseModel = mergeGroup
                        ? mergeGroup.mergedModelJson
                        : generateBaseModelJson(cubeData.element, cubeData.displayData, cubeData.cube);
                    allFilesToWrite.push({
                        path: path.join(baseModelDir, `${cubeIndex}.json`),
                        content: baseModel,
                        name: `${cubeIndex}`
                    });
                }
            }
        }
        totalFilesToWrite = allFilesToWrite.length;


        // 事前処理ダイアログを閉じる
        prepDialog.close();
        // ========================================
        // Phase 2: プログレスダイアログを表示してバッチ出力
        // ========================================
        const progressDialog = createProgressDialog(
            t('export.progress.title', { item_id: projectSettings.item_id }),
            totalFilesToWrite
        );
        const vue = progressDialog.content_vue;

        // フォルダを先に作成
        vue.message = t('export.progress.creating_dirs');
        await delay(10);

        const createdDirs = new Set();
        for (const file of allFilesToWrite) {
            const dir = path.dirname(file.path);
            if (!createdDirs.has(dir)) {
                if (!fs.existsSync(dir)) {
                    fs.mkdirSync(dir, { recursive: true });
                }
                createdDirs.add(dir);
            }
        }

        // バッチ処理でファイル出力
        // 速度設定に基づいてバッチサイズと遅延を計算
        let batchSize, delayMs;
        if (projectSettings.export_speed_mode === 'custom') {
            // カスタム: 秒間ファイル数から計算
            // 例: 1000ファイル/秒 → 100ファイルごとに100ms遅延
            const filesPerSecond = projectSettings.export_files_per_second || 1000;
            batchSize = Math.max(50, Math.floor(filesPerSecond / 10));
            delayMs = 100; // 100ms × 10回 = 1秒
        } else {
            // 無制限: 高速設定
            batchSize = 200;
            delayMs = 1;
        }

        console.log(`Export speed: ${projectSettings.export_speed_mode}, batch=${batchSize}, delay=${delayMs}ms`);
        const success = await writeFilesBatch(allFilesToWrite, vue, batchSize, delayMs);

        if (!success) {
            // キャンセルされた場合
            progressDialog.close();
            Blockbench.showQuickMessage(t('export.cancelled'), 2000);
            console.log("Toi's Item Animator - Export cancelled by user.");
            return;
        }

        // ========================================
        // Phase 3: アイテムモデル定義ファイルを生成
        // ========================================
        vue.message = t('export.progress.generating_defs');
        await delay(10);

        const totalPhase3 = animationData.length;
        let phase3Idx = 0;

        for (const data of animationData) {
            const {
                animName, frames, slots,
                frameTransformationsMap, frameTransformationsMap_LH,
                frames3P, frameTransformationsMap_3P, frameTransformationsMap_3P_LH,
                blendLayers, blendedTransMap, blendedTransMap_LH
            } = data;

            vue.message = t('export.progress.generating_progress', { name: animName, current: phase3Idx + 1, total: totalPhase3 });
            await delay(5);
            console.log(`[Phase3][${animName}] Building item definition JSON... frames=${frames.length}`);

            const hasPrefix = projectSettings.item_path_prefix && projectSettings.item_path_prefix.trim().length > 0;
            const itemOutputDir = hasPrefix
                ? path.join(items_dir, projectSettings.item_path_prefix.trim(), projectSettings.item_id)
                : path.join(items_dir, projectSettings.item_id);
            if (!fs.existsSync(itemOutputDir)) {
                fs.mkdirSync(itemOutputDir, { recursive: true });
            }

            // アイテム定義JSON生成
            console.log(`[Phase3][${animName}] Calling generateItemDefinitionJson...`);
            const itemDefinitionJson = await generateItemDefinitionJson(
                projectSettings.namespace || 'minecraft',
                projectSettings.model_path_prefix || 'item',
                projectSettings.item_id,
                animName,
                frames,
                slots,
                cachedIdleFrame0,
                frameTransformationsMap,
                pathMapping,
                frames3P,
                frameTransformationsMap_3P,
                blendLayers || [],
                {
                    supportLefthand: !!projectSettings.support_lefthand,
                    frameTransformationsMap_LH,
                    frameTransformationsMap_3P_LH
                },
                rigidMergePlan,
                {
                    rh: blendedTransMap,
                    lh: blendedTransMap_LH
                }
            );
            console.log(`[Phase3][${animName}] generateItemDefinitionJson done. Writing file...`);

            writeJsonFile(
                path.join(itemOutputDir, `${animName}.json`),
                itemDefinitionJson
            );
            console.log(`[Phase3][${animName}] Done.`);

            exportedCount++;
            phase3Idx++;
        }

        progressDialog.close();

        // 今回のエクスポート成功結果を保存
        projectSettings.last_export_results = animationData.map(data => ({
            animName: data.animName,
            frameCount: data.frames.length,
            tp3FrameCount: Array.isArray(data.frames3P) ? data.frames3P.length : 0,
            blendAnimations: (data.blendLayers || []).map(l => l.config?.animation_id).filter(Boolean)
        }));
        projectSettings.last_export_time = new Date().toLocaleString(getCurrentLang() === 'ja' ? 'ja-JP' : 'en-US');
        saveCurrentProjectSettings();

        // 完了メッセージをダイアログで表示
        const uniqueWarnings = [...new Set(exportWarnings)];

        // 推奨スケール警告を抽出
        const scaleMatchStr = getCurrentLang() === 'ja' ? '推奨最大スケール' : 'Recommended max scale';
        const scaleRecommendations = uniqueWarnings.filter(w => w.includes(scaleMatchStr));
        const otherWarnings = uniqueWarnings.filter(w => !w.includes(scaleMatchStr));

        // フレーム数サマリーを生成
        const frameSummaryLines = animationData.map(data => {
            let line = t('export.summary.frame_line', { name: data.animName, frames: data.frames.length });
            if (Array.isArray(data.frames3P) && data.frames3P.length > 0) {
                line += t('export.summary.tp3_part', { frames: data.frames3P.length });
            }
            if (Array.isArray(data.blendLayers) && data.blendLayers.length > 0) {
                line += t('export.summary.blend_part', { count: data.blendLayers.length });
            }
            return line;
        });
        const frameSummaryText = frameSummaryLines.join('\n');

        let successText = t('export.complete.desc', { count: exportedCount, files: totalFilesToWrite.toLocaleString() });

        if (uniqueWarnings.length > 0) {
            // 警告ありの場合はカスタムダイアログ
            // 推奨スケール情報
            let scaleInfo = '';
            if (scaleRecommendations.length > 0) {
                scaleInfo = scaleRecommendations.map(w => {
                    const regex = getCurrentLang() === 'ja'
                        ? /\[(.+?)\].*推奨最大スケール: ([\d.]+)/
                        : /\[(.+?)\].*Recommended max scale: ([\d.]+)/;
                    const match = w.match(regex);
                    if (match) {
                        return getCurrentLang() === 'ja'
                            ? `[${match[1]}] 推奨最大スケール: ${match[2]}`
                            : `[${match[1]}] Recommended max scale: ${match[2]}`;
                    }
                    return w;
                }).join('\n');
            }

            // その他の警告
            const warningsHtml = otherWarnings.length > 0
                ? otherWarnings.map(w => `<div style="padding: 2px 0; border-bottom: 1px solid #333;">${w}</div>`).join('')
                : `<div>${t('export.complete.no_clamp_warnings')}</div>`;

            const resultDialog = new Dialog({
                id: 'tois_item_export_result',
                title: t('export.complete.title_warnings'),
                width: 700,
                lines: [
                    `<div style="margin-bottom: 15px; font-size: 14px;">${successText}</div>`,
                    `<div style="margin-bottom: 10px; font-weight: bold;">${t('export.complete.frames')}</div>`,
                    `<div style="margin-bottom: 15px; padding: 10px; background: #1e2a1e; border-radius: 5px; font-family: monospace; white-space: pre-wrap; font-size: 12px;">${frameSummaryText}</div>`,
                    scaleInfo ? `<div style="margin-bottom: 15px; padding: 10px; background: #2a3a2a; border-radius: 5px; font-family: monospace; white-space: pre-wrap;">${scaleInfo}</div>` : '',
                    `<div style="margin-bottom: 5px; font-weight: bold;">${t('export.complete.clamp_warnings', { count: otherWarnings.length })}</div>`,
                    `<div style="max-height: 200px; overflow-y: auto; background: #1a1a1a; padding: 10px; border-radius: 5px; font-size: 12px;">${warningsHtml}</div>`,
                    `<div style="margin-top: 10px; font-size: 11px; color: #888;">${t('export.complete.console_detail')}</div>`
                ],
                buttons: ['OK']
            });
            resultDialog.show();

            console.log("Toi's Item Animator - Export warnings:", uniqueWarnings);
        } else {
            // 警告なし - フレーム数サマリー付き
            const resultDialog = new Dialog({
                id: 'tois_item_export_result',
                title: t('export.complete.title'),
                width: 600,
                lines: [
                    `<div style="margin-bottom: 15px; font-size: 14px;">${successText}</div>`,
                    `<div style="margin-bottom: 10px; font-weight: bold;">${t('export.complete.frames')}</div>`,
                    `<div style="padding: 10px; background: #1e2a1e; border-radius: 5px; font-family: monospace; white-space: pre-wrap; font-size: 12px;">${frameSummaryText}</div>`
                ],
                buttons: ['OK']
            });
            resultDialog.show();
        }

        console.log(`Toi's Item Animator - Export complete. ${exportedCount} animations, ${totalFilesToWrite} files exported.`);
        } catch (e) {
            if (typeof prepDialog !== 'undefined') prepDialog.close();
            if (typeof progressDialog !== 'undefined' && progressDialog.close) progressDialog.close();
            console.error('Export Error:', e);
            Blockbench.showMessageBox({
                title: 'Export Error',
                message: 'An error occurred during export:\n' + (e.stack || e.message || e),
                icon: 'error'
            });
        }
    }

    // ============================================
    // 設定ダイアログヘルパー
    // ============================================

    // 設定ダイアログの参照（サブダイアログで保存後に表示を更新するため）
    let settingsDialogRef = null;

    function getAnimSelectorInfoText() {
        const exportList = Array.isArray(projectSettings.animations_to_export) && projectSettings.animations_to_export.length > 0
            ? projectSettings.animations_to_export.join(', ')
            : t('settings.anim_info.none');
        const tp3List = Array.isArray(projectSettings.thirdperson_animations) && projectSettings.thirdperson_animations.length > 0
            ? projectSettings.thirdperson_animations.join(', ')
            : t('settings.anim_info.empty');
        return t('settings.anim_info.export', { exportList }) + '\n\n' + t('settings.anim_info.tp3', { tp3List });
    }

    function refreshSettingsAnimInfo() {
        if (!settingsDialogRef) return;
        const newText = getAnimSelectorInfoText();
        try {
            if (settingsDialogRef.content_vue?.form?.anim_selector_info) {
                settingsDialogRef.content_vue.form.anim_selector_info.text = newText;
            }
        } catch (e) {}
        try {
            const bar = document.getElementById('form_bar_anim_selector_info');
            if (bar) {
                const p = bar.querySelector('p.form_text, p, span');
                if (p) p.textContent = newText;
            }
        } catch (e) {}
    }

    // ?ボタンクリックでOKダイアログを表示するインターセプター
    function setupSettingsHelpDialogs() {
        setTimeout(() => {
            // BlockbenchのダイアログDOMを取得（最後に開いた.dialogを対象）
            const dlgEl = (() => {
                const all = document.querySelectorAll('.dialog');
                return all[all.length - 1] || null;
            })();
            if (!dlgEl) return;

            // 全ての説明付き要素に属性でマーク（title属性は除去してブラウザ標準ツールチップを抑制）
            dlgEl.querySelectorAll('[title]').forEach(el => {
                // input/select/button/textarea本体は除外
                if (['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(el.tagName)) return;

                const desc = el.getAttribute('title');
                if (!desc || desc.length < 8) return;

                // input/select/textareaを含む親コンテナは除外
                // （フォームバー全体にtitleが付いている場合に誤マークしないため）
                if (el.querySelector('input, select, textarea')) return;

                // テキストに "?" を含む要素のみ対象とする
                // ─ Blockbenchの?ボタンは必ず"?"というテキストを持つ
                // ─ フィールドのラベル文字（"FPS"、"GUIライト"等）には"?"が入らないので除外できる
                // ─ tagNameでLABELを除外しない（Blockbenchが<label class="tool">?</label>を使う場合に対応）
                if (!/[?？]/.test(el.textContent || '')) return;

                const bar = el.closest('[id^="form_bar_"], .form_bar, .form_group');
                const lbl = bar?.querySelector('label, .form_label')?.textContent?.trim() || t('help.fallback_label');

                el.dataset.toisHelpDesc  = desc;
                el.dataset.toisHelpLabel = lbl;
                el.removeAttribute('title');
                el.style.cursor = 'pointer';
            });

            // windowレベルのキャプチャリスナー
            // → イベント伝播の最初（Blockbenchの通知ハンドラーより確実に先）に発火
            const captureHandler = e => {
                // ダイアログが閉じられていたらクリーンアップ
                if (!dlgEl.isConnected) {
                    window.removeEventListener('click', captureHandler, true);
                    return;
                }
                // このダイアログ内のクリックのみ処理
                if (!dlgEl.contains(e.target)) return;
                // input/select/button等は素通り
                if (e.target.closest('input, select, textarea, button, [role="button"]')) return;
                // ?マーク済み要素かチェック
                const helpEl = e.target.closest('[data-tois-help-desc]');
                if (!helpEl) return;

                // Blockbenchの通知・その他全ハンドラーをキャンセル
                e.stopImmediatePropagation();
                e.preventDefault();

                new Dialog({
                    id: 'tois_help_popup',
                    title: helpEl.dataset.toisHelpLabel,
                    lines: [`<div style="line-height:1.9;white-space:pre-line;padding:4px 2px;">${helpEl.dataset.toisHelpDesc}</div>`],
                    buttons: ['OK']
                }).show();
            };
            window.addEventListener('click', captureHandler, true);
        }, 200);
    }


    // ============================================
    // 設定ダイアログ
    // ============================================

    function showSettingsDialog() {
        const dialog = new Dialog({
            id: 'tois_item_settings',
            title: t('settings.dialog.title'),
            width: 560,
            form: {
                // === 基本設定 ===
                section_basic: { type: 'info', text: t('settings.section.basic') },

                item_id: {
                    label: t('settings.item_id.label'),
                    type: 'text',
                    value: projectSettings.item_id || Project.name.toLowerCase().replace(/\s+/g, '_'),
                    description: t('settings.item_id.desc')
                },
                namespace: {
                    label: t('settings.namespace.label'),
                    type: 'text',
                    value: projectSettings.namespace || 'minecraft',
                    description: t('settings.namespace.desc')
                },

                // ─── パス設定 ────────────────────
                section_prefix: {
                    type: 'info',
                    text: t('settings.section.paths')
                },
                model_path_prefix: {
                    label: t('settings.model_path.label'),
                    type: 'text',
                    value: projectSettings.model_path_prefix || 'item',
                    description: t('settings.model_path.desc')
                },
                item_path_prefix: {
                    label: t('settings.item_path.label'),
                    type: 'text',
                    value: projectSettings.item_path_prefix || '',
                    description: t('settings.item_path.desc')
                },

                // ─── リソースパック ─────────────────
                section_paths: { type: 'info', text: t('settings.section.resourcepack') },

                pack_mcmeta_path: {
                    label: t('settings.pack_mcmeta.label'),
                    type: 'file',
                    value: projectSettings.pack_mcmeta_path,
                    description: t('settings.pack_mcmeta.desc'),
                    extensions: ['mcmeta']
                },

                // ─── エクスポートするアニメーション ─────────────
                section_export: { type: 'info', text: t('settings.section.export_anims') },

                anim_selector_info: {
                    type: 'info',
                    text: getAnimSelectorInfoText() + t('settings.anim_info.note')
                },
                open_anim_selector: {
                    type: 'buttons',
                    buttons: [t('settings.open_anim_selector.btn')],
                    click(index) { openAnimationSelectorEditor(); }
                },
                // ─── 腕・バージョン設定 ──────────────────
                section_hand: {
                    type: 'info',
                    text: t('settings.section.hand')
                },
                export_version: {
                    label: t('settings.version.label'),
                    type: 'select',
                    value: projectSettings.export_version || '26.3',
                    options: {
                        '26.2': t('settings.version.26_2'),
                        '26.3': t('settings.version.26_3')
                    },
                    description: t('settings.version.desc')
                },
                hand_mode: {
                    label: t('settings.hand_mode.label'),
                    type: 'select',
                    value: projectSettings.hand_mode || 'none',
                    options: {
                        none: t('settings.hand_mode.none'),
                        cube: t('settings.hand_mode.cube'),
                        shader: t('settings.hand_mode.shader')
                    },
                    description: t('settings.hand_mode.desc')
                },
                overwrite_vanilla_shaders: {
                    label: t('settings.overwrite_shaders.label'),
                    type: 'checkbox',
                    value: !!projectSettings.overwrite_vanilla_shaders,
                    description: t('settings.overwrite_shaders.desc')
                },

                // ─── アニメーション設定 ──────────────────
                section_anim: { type: 'info', text: t('settings.section.anim') },

                fps_constant: {
                    label: t('settings.fps.label'),
                    type: 'number',
                    value: projectSettings.fps_constant,
                    min: 1,
                    max: 60,
                    description: t('settings.fps.desc')
                },
                hand_animation_on_swap: {
                    label: t('settings.swap.label'),
                    type: 'checkbox',
                    value: projectSettings.hand_animation_on_swap,
                    description: t('settings.swap.desc')
                },

                // ─── 表示設定 ─────────────────────
                section_display: { type: 'info', text: t('settings.section.display') },

                gui_light: {
                    label: t('settings.gui_light.label'),
                    type: 'select',
                    value: Project.front_gui_light ? 'front' : 'side',
                    options: {
                        side: t('settings.gui_light.side'),
                        front: t('settings.gui_light.front')
                    },
                    description: t('settings.gui_light.desc')
                },
                support_lefthand: {
                    label: t('settings.support_lefthand.label'),
                    type: 'checkbox',
                    value: !!projectSettings.support_lefthand,
                    description: t('settings.support_lefthand.desc')
                },

                // ─── アニメーションブレンディング ───────────────
                section_blend: { type: 'info', text: t('settings.section.blend') },

                open_blend_editor: {
                    label: t('settings.blend_editor.label'),
                    type: 'buttons',
                    buttons: [t('settings.blend_editor.btn')],
                    description: t('settings.blend_editor.desc'),
                    click(index) { openBlendAnimationEditor(); }
                },

                // ─── 高度な設定 ─────────────────────
                section_advanced: { type: 'info', text: t('settings.section.advanced') },

                export_speed_mode: {
                    label: t('settings.speed_mode.label'),
                    type: 'select',
                    value: projectSettings.export_speed_mode || 'unlimited',
                    options: {
                        unlimited: t('settings.speed_mode.unlimited'),
                        custom: t('settings.speed_mode.custom')
                    },
                    description: t('settings.speed_mode.desc')
                },
                export_files_per_second: {
                    label: t('settings.files_per_sec.label'),
                    type: 'number',
                    value: projectSettings.export_files_per_second || 1000,
                    min: 100,
                    max: 10000,
                    step: 100,
                    description: t('settings.files_per_sec.desc')
                },

            },
            onConfirm(formResult) {
                projectSettings.item_id                 = formResult.item_id;
                projectSettings.namespace               = formResult.namespace;
                projectSettings.model_path_prefix       = formResult.model_path_prefix;
                projectSettings.item_path_prefix        = formResult.item_path_prefix;
                projectSettings.pack_mcmeta_path        = formResult.pack_mcmeta_path;
                projectSettings.export_version            = formResult.export_version;
                projectSettings.hand_mode                 = formResult.hand_mode;
                projectSettings.overwrite_vanilla_shaders = !!formResult.overwrite_vanilla_shaders;
                projectSettings.fps_constant              = formResult.fps_constant;
                projectSettings.hand_animation_on_swap  = formResult.hand_animation_on_swap;
                projectSettings.support_lefthand        = !!formResult.support_lefthand;
                projectSettings.export_speed_mode       = formResult.export_speed_mode;
                projectSettings.export_files_per_second = formResult.export_files_per_second;

                // GUIライト設定をプロジェクトに適用
                Project.front_gui_light = (formResult.gui_light === 'front');

                // プロジェクト設定をMapにも保存（プロジェクト切替時に失われないように）
                saveCurrentProjectSettings();

                dialog.hide();
            }
        });

        settingsDialogRef = dialog;
        dialog.show();
        setupSettingsHelpDialogs();
    }

    // ============================================
    // アニメーション選択エディタ（エクスポート + 3人称）
    // ============================================
    function openAnimationSelectorEditor() {
        // ブレンディングが設定されているアニメーションはリストから除外する
        const blendAnimIds = new Set(
            (Array.isArray(projectSettings.blend_animations) ? projectSettings.blend_animations : [])
                .map(b => b.animation_id).filter(Boolean)
        );
        const availableAnims = Animator.animations.map(a => a.name).filter(n => !blendAnimIds.has(n));
        const exportSet    = new Set(Array.isArray(projectSettings.animations_to_export) ? projectSettings.animations_to_export : availableAnims);
        const tp3Set       = new Set(Array.isArray(projectSettings.thirdperson_animations)  ? projectSettings.thirdperson_animations  : []);

        // DOMから現在の選択状態を収集
        function collectFromDOM() {
            const toExport = [];
            const tp3      = [];
            document.querySelectorAll('#ase-tbody tr.ase-row').forEach(row => {
                const name    = row.dataset.animName;
                const expChk  = row.querySelector('.ase-exp-chk');
                const tp3Chk  = row.querySelector('.ase-tp3-chk');
                if (!name || !expChk) return;
                if (expChk.checked) toExport.push(name);
                if (tp3Chk && tp3Chk.checked) tp3.push(name);
            });
            return { toExport, tp3 };
        }

        const rows = availableAnims.map(name => {
            const expChecked = exportSet.has(name);
            const tp3Checked = tp3Set.has(name);
            return `
                <tr class="ase-row" data-anim-name="${name}" style="border-top:1px solid var(--color-border);">
                    <td style="padding:6px 10px; vertical-align:middle;">${name}</td>
                    <td style="padding:6px 10px; vertical-align:middle; text-align:center;">
                        <input type="checkbox" class="ase-exp-chk" ${expChecked ? 'checked' : ''}>
                    </td>
                    <td style="padding:6px 10px; vertical-align:middle; text-align:center;">
                        <input type="checkbox" class="ase-tp3-chk" ${tp3Checked ? 'checked' : ''}>
                    </td>
                </tr>`;
        }).join('');

        const emptyMsg = availableAnims.length === 0
            ? `<tr><td colspan="3" style="text-align:center;padding:20px;color:var(--color-text-subtle);font-size:12px;">${t('ase.empty')}</td></tr>`
            : '';

        const dialogHtml = `
            <style>
                #ase-wrap table { width:100%; border-collapse:collapse; }
                #ase-wrap th { padding:7px 10px; background:var(--color-back); font-size:12px; font-weight:bold; text-align:left; border-bottom:2px solid var(--color-border); }
                #ase-wrap th.center { text-align:center; }
                #ase-hint { margin-top:10px; font-size:11px; color:var(--color-text-subtle); line-height:1.6; padding:6px 8px; border-left:3px solid var(--color-border); }
                #ase-actions { margin-bottom:8px; display:flex; gap:8px; }
                #ase-actions button { padding:3px 10px; border-radius:3px; cursor:pointer; background:var(--color-back); color:var(--color-text); border:1px solid var(--color-border); font-size:12px; }
                #ase-actions button:hover { background:var(--color-selected); }
            </style>
            <div id="ase-wrap">
                <div id="ase-actions">
                    <button id="ase-all-exp">${t('ase.btn.all_export')}</button>
                    <button id="ase-none-exp">${t('ase.btn.none_export')}</button>
                </div>
                <table>
                    <thead><tr>
                        <th style="width:55%">${t('ase.col.name')}</th>
                        <th class="center" style="width:22%">${t('ase.col.export')}</th>
                        <th class="center" style="width:23%">${t('ase.col.tp3')}</th>
                    </tr></thead>
                    <tbody id="ase-tbody">${rows}${emptyMsg}</tbody>
                </table>
                <div id="ase-hint">
                    ${t('ase.hint.export')}<br>
                    ${t('ase.hint.tp3')}
                </div>
            </div>
        `;

        const aseDialog = new Dialog({
            id: 'tois_item_anim_selector',
            title: t('ase.dialog.title'),
            width: 520,
            lines: [dialogHtml],
            buttons: [t('ase.btn.cancel'), t('ase.btn.save')],
            onButton(btnIndex) {
                if (btnIndex === 1) {
                    const { toExport, tp3 } = collectFromDOM();
                    projectSettings.animations_to_export  = toExport;
                    projectSettings.thirdperson_animations = tp3;
                    saveCurrentProjectSettings();
                    Blockbench.showQuickMessage(t('ase.saved'), 2000);
                    refreshSettingsAnimInfo();
                }
            }
        });
        aseDialog.show();

        // show()後にイベントを設定
        setTimeout(() => {
            document.getElementById('ase-all-exp')?.addEventListener('click', () => {
                document.querySelectorAll('#ase-tbody .ase-exp-chk').forEach(cb => cb.checked = true);
            });
            document.getElementById('ase-none-exp')?.addEventListener('click', () => {
                document.querySelectorAll('#ase-tbody .ase-exp-chk').forEach(cb => cb.checked = false);
            });
        }, 50);
    }

    // ============================================
    // アニメーションブレンディング設定エディタ（直感的UI）
    // ============================================
    function openBlendAnimationEditor() {
        const allAnims = Animator.animations.map(a => a.name);
        // ドロップダウン選択肢（ブレンディングするアニメーション自身）は全アニメーション
        const availableAnims = allAnims;
        // 適用先（合成先）リストはブレンドアニメーション自身を除外
        const blendAnimIds = new Set(
            (Array.isArray(projectSettings.blend_animations) ? projectSettings.blend_animations : [])
                .map(b => b.animation_id).filter(Boolean)
        );
        const applyTargetAnims = allAnims.filter(n => !blendAnimIds.has(n));

        // DOMから現在の入力値を収集
        function collectFromDOM() {
            const result = [];
            document.querySelectorAll('#bia-tbody tr.bia-row').forEach(row => {
                const animSel = row.querySelector('.bia-anim-sel');
                const idxInp  = row.querySelector('.bia-idx-inp');
                const allChk  = row.querySelector('.bia-all-chk');
                if (!animSel) return;
                let applyTo;
                if (allChk && allChk.checked) {
                    applyTo = ['*'];
                } else {
                    applyTo = [];
                    row.querySelectorAll('.bia-apply-cb:checked').forEach(cb => applyTo.push(cb.dataset.anim));
                }
                result.push({
                    animation_id: animSel.value,
                    floats_index: parseInt(idxInp?.value ?? '2') || 0,
                    apply_to: applyTo
                });
            });
            return result;
        }

        // 行要素を生成
        function createRow(entry) {
            const isAll     = Array.isArray(entry.apply_to) && entry.apply_to.includes('*');
            const applyList = Array.isArray(entry.apply_to) ? entry.apply_to : [];
            const tr = document.createElement('tr');
            tr.className = 'bia-row';
            tr.style.cssText = 'border-top:1px solid var(--color-border);';

            // アニメーション名ドロップダウン
            const tdAnim = document.createElement('td');
            tdAnim.style.cssText = 'padding:6px 8px; vertical-align:middle;';
            const animSel = document.createElement('select');
            animSel.className = 'bia-anim-sel';
            animSel.style.cssText = 'width:100%; background:var(--color-back); color:var(--color-text); border:1px solid var(--color-border); padding:4px; border-radius:3px;';
            if (availableAnims.length === 0) {
                const opt = document.createElement('option');
                opt.value = entry.animation_id || '';
                opt.textContent = entry.animation_id || t('bia.no_anim_option');
                animSel.appendChild(opt);
            } else {
                availableAnims.forEach(n => {
                    const opt = document.createElement('option');
                    opt.value = n; opt.textContent = n;
                    if (n === entry.animation_id) opt.selected = true;
                    animSel.appendChild(opt);
                });
            }
            tdAnim.appendChild(animSel);

            // floats index
            const tdIdx = document.createElement('td');
            tdIdx.style.cssText = 'padding:6px 8px; vertical-align:middle; text-align:center;';
            const idxInp = document.createElement('input');
            idxInp.className = 'bia-idx-inp';
            idxInp.type = 'number'; idxInp.min = '0'; idxInp.max = '32';
            idxInp.value = entry.floats_index ?? 2;
            idxInp.style.cssText = 'width:56px; background:var(--color-back); color:var(--color-text); border:1px solid var(--color-border); padding:4px; border-radius:3px; text-align:center;';
            tdIdx.appendChild(idxInp);

            // 適用先チェックボックス
            const tdApply = document.createElement('td');
            tdApply.style.cssText = 'padding:6px 8px; vertical-align:top;';

            // "全て" チェック
            const allLabel = document.createElement('label');
            allLabel.style.cssText = 'display:flex; align-items:center; gap:5px; margin-bottom:4px; cursor:pointer; font-size:12px; font-weight:bold;';
            const allChk = document.createElement('input');
            allChk.type = 'checkbox'; allChk.className = 'bia-all-chk'; allChk.checked = isAll;
            allLabel.appendChild(allChk);
            allLabel.appendChild(document.createTextNode(t('bia.all_anims')));
            tdApply.appendChild(allLabel);

            // 個別チェックボックス
            const cbContainer = document.createElement('div');
            cbContainer.className = 'bia-cb-container';
            cbContainer.style.cssText = 'max-height:110px; overflow-y:auto; padding-left:4px; ' + (isAll ? 'display:none;' : '');
            if (applyTargetAnims.length === 0) {
                const hint = document.createElement('div');
                hint.style.cssText = 'font-size:11px; color:var(--color-text-subtle); padding:2px;';
                hint.textContent = t('bia.no_anims');
                cbContainer.appendChild(hint);
            } else {
                applyTargetAnims.forEach(anim => {
                    const lbl = document.createElement('label');
                    lbl.style.cssText = 'display:flex; align-items:center; gap:4px; font-size:12px; cursor:pointer; padding:2px 0;';
                    const cb = document.createElement('input');
                    cb.type = 'checkbox'; cb.className = 'bia-apply-cb'; cb.dataset.anim = anim;
                    cb.checked = isAll || applyList.includes(anim);
                    cb.disabled = isAll;
                    lbl.appendChild(cb);
                    lbl.appendChild(document.createTextNode(anim));
                    cbContainer.appendChild(lbl);
                });
            }
            tdApply.appendChild(cbContainer);

            // "全て" ON/OFFで個別CBを切り替え
            allChk.addEventListener('change', () => {
                if (allChk.checked) {
                    cbContainer.style.display = 'none';
                    cbContainer.querySelectorAll('.bia-apply-cb').forEach(cb => { cb.disabled = true; cb.checked = true; });
                } else {
                    cbContainer.style.display = '';
                    cbContainer.querySelectorAll('.bia-apply-cb').forEach(cb => { cb.disabled = false; });
                }
            });

            // 削除ボタン
            const tdRemove = document.createElement('td');
            tdRemove.style.cssText = 'padding:6px 8px; vertical-align:middle; text-align:center;';
            const removeBtn = document.createElement('button');
            removeBtn.textContent = '✕';
            removeBtn.title = t('bia.remove.title');
            removeBtn.style.cssText = 'background:none; border:1px solid var(--color-error,#e74); color:var(--color-error,#e74); border-radius:3px; cursor:pointer; padding:2px 8px; font-size:13px;';
            removeBtn.addEventListener('click', () => tr.remove());
            tdRemove.appendChild(removeBtn);

            tr.appendChild(tdAnim);
            tr.appendChild(tdIdx);
            tr.appendChild(tdApply);
            tr.appendChild(tdRemove);
            return tr;
        }

        // テーブルを再描画
        function renderAll(data) {
            const tbody = document.getElementById('bia-tbody');
            if (!tbody) return;
            tbody.innerHTML = '';
            if (data.length === 0) {
                const tr = document.createElement('tr');
                tr.innerHTML = `<td colspan="4" style="text-align:center;padding:20px;color:var(--color-text-subtle);font-size:12px;">${t('bia.no_blend')}</td>`;
                tbody.appendChild(tr);
            } else {
                data.forEach(entry => tbody.appendChild(createRow(entry)));
            }
        }

        const dialogHtml = `
            <style>
                #bia-wrap table { width:100%; border-collapse:collapse; }
                #bia-wrap th { padding:6px 8px; background:var(--color-back); font-size:12px; font-weight:bold; text-align:left; border-bottom:2px solid var(--color-border); }
                #bia-add-btn { margin-top:10px; padding:5px 16px; border-radius:4px; cursor:pointer; background:var(--color-back); color:var(--color-text); border:1px solid var(--color-border); font-size:13px; }
                #bia-add-btn:hover { background:var(--color-selected); }
                #bia-hint { margin-top:10px; font-size:11px; color:var(--color-text-subtle); line-height:1.6; padding:6px 8px; border-left:3px solid var(--color-border); }
            </style>
            <div id="bia-wrap">
                <table>
                    <thead><tr>
                        <th style="width:30%">${t('bia.col.blend_name')}</th>
                        <th style="width:13%;text-align:center;">${t('bia.col.floats_index')}</th>
                        <th style="width:47%">${t('bia.col.apply_to')}</th>
                        <th style="width:10%"></th>
                    </tr></thead>
                    <tbody id="bia-tbody"></tbody>
                </table>
                <button id="bia-add-btn">${t('bia.btn.add')}</button>
                <div id="bia-hint">
                    ${t('bia.hint')}
                </div>
            </div>
        `;

        const blendDialog = new Dialog({
            id: 'tois_item_blend_editor_v2',
            title: t('bia.dialog.title'),
            width: 700,
            lines: [dialogHtml],
            buttons: [t('bia.btn.cancel'), t('bia.btn.save')],
            onButton(btnIndex) {
                if (btnIndex === 1) {
                    const finalData = collectFromDOM();
                    projectSettings.blend_animations = finalData;
                    saveCurrentProjectSettings();
                    Blockbench.showQuickMessage(t('bia.saved'), 2000);
                }
            }
        });
        blendDialog.show();

        // show()後にDOMを設定
        setTimeout(() => {
            const initialData = JSON.parse(JSON.stringify(projectSettings.blend_animations || []));
            renderAll(initialData);
            document.getElementById('bia-add-btn')?.addEventListener('click', () => {
                const current = collectFromDOM();
                current.push({
                    animation_id: availableAnims[0] || '',
                    floats_index: 2,
                    apply_to: ['*']
                });
                renderAll(current);
            });
        }, 50);
    }

    // ============================================
    // 統合「情報・ヘルプ」ダイアログ & 出力結果確認ダイアログ
    // ============================================

    function showInfoHelpDialog() {
        const isJa = getCurrentLang() === 'ja';
        const panels = isJa ? {
            overview: `
                <h2 style="margin-top:0;">Toi's Item Animator v2.0.0</h2>
                <p>Minecraft 26.2 / 26.3 向けに、角度制限なしのアニメーション、ブレンド、条件付き表示に対応したアイテムモデルをリソースパックへ出力します。</p>
                <h3>必須のモデル構造</h3>
                <ul>
                    <li>最上位グループ名: <code>root</code></li>
                    <li>必須アニメーション: <code>idle</code>（3人称OFF時の静止ポーズやフォールバック基準として使用）</li>
                    <li>腕モデル（任意）: <code>root/hand/right_hand</code>、<code>left_hand</code>（メニュー「腕リグを生成」で自動作成できます）</li>
                </ul>
                <h3>Minecraft 内での再生方法</h3>
                <ol>
                    <li><strong>出力設定</strong> から Item ID / 名前空間 / <code>pack.mcmeta</code> を設定し、<strong>出力</strong> を実行します。</li>
                    <li>アイテムの <code>item_model</code> コンポーネントを <code>名前空間:アイテム定義パス/アイテムID/アニメーション名</code> に設定します（アイテム定義パスが空欄のときは <code>名前空間:アイテムID/アニメーション名</code>）。</li>
                    <li><code>custom_model_data.floats[0]</code> にフレーム番号（0, 1, 2...）を順番に指定するとアニメーションが再生されます。</li>
                </ol>
                <pre style="background:var(--color-back);padding:10px;border-radius:4px;overflow-x:auto;border:1px solid var(--color-border);">/give @s stick[item_model="myproject:weapon/my_sword/swing",custom_model_data={floats:[0]}]</pre>
            `,
            conditions: `
                <h2 style="margin-top:0;">グループ名 表示条件式</h2>
                <p>グループ名の後ろに <code>[条件式]</code> を付けると、Minecraft の <code>custom_model_data</code> の値に応じてパーツの表示／非表示を切り替えられます。</p>
                <h3>1. floats / strings / flags 条件</h3>
                <pre style="background:var(--color-back);padding:10px;border-radius:4px;overflow-x:auto;border:1px solid var(--color-border);">floats.インデックス=値        → 完全一致（例: blade[floats.2=1]）
floats.インデックス=最小..最大  → 範囲指定（例: blade[floats.2=1..5]）
floats.インデックス=最小..     → 最小以上（例: blade[floats.2=3..]）
floats.インデックス=..最大     → 最大以下（例: blade[floats.2=..2]）
strings.インデックス=文字列    → 文字列一致（例: aura[strings.1=fire]）
flags.インデックス            → フラグON時表示（例: glow[flags.0]）</pre>
                <h3>2. 否定・AND・OR・組み合わせ</h3>
                <pre style="background:var(--color-back);padding:10px;border-radius:4px;overflow-x:auto;border:1px solid var(--color-border);">否定 (!):          part[!floats.2=0] / part[!strings.1=none] / part[!flags.0]
AND (, 区切り):    part[floats.2=1..3, flags.0]
OR ([[ ][ ]]):     part[[strings.1=fire][strings.1=ice]]
グループ否定 (![]): part[![floats.2=1, flags.0]]</pre>
                <p style="font-size:11px;color:var(--color-subtle_text);">※ <code>[bezier.start.*]</code> / <code>[bezier.end.*]</code> / <code>[bezier.handle.*]</code> / <code>[bezier.curve=*]</code> は Bezier IK 用のタグなので条件式エラーにはなりません。</p>
            `,
            features: `
                <h2 style="margin-top:0;">機能・軽量化</h2>
                <h3>自動軽量化（MC 26.2 / 26.3）</h3>
                <ul>
                    <li><strong>モデルの自動まとめ</strong>: 一緒に動くパーツを自動で 1 つのモデルファイルにまとめ、出力ファイル数を減らします（通常キューブ腕にも対応）。</li>
                    <li><strong>JSON の軽量化</strong>: 変化のないフレームや重複する記述を自動で整理・省略し、アイテム定義ファイルのサイズを抑えます。</li>
                </ul>
                <h3>主な機能</h3>
                <ul>
                    <li><strong>腕モデルの出力</strong>: 「なし」「通常のキューブモデル」「バニラシェーダー腕（26.3専用・プレイヤーのスキンを表示）」から選べます。「既存シェーダーを上書き」を OFF にしておけば、既存のシェーダーファイルを消さずに残せます。</li>
                    <li><strong>3人称再生・左利き対応</strong>: アニメーションごとに 3人称での再生を ON/OFF できます。左利き対応を ON にすると、左手用の Display 設定を使った出力に切り替わります。</li>
                    <li><strong>アニメーションブレンディング</strong>: <code>custom_model_data.floats</code> の別インデックスを使って、別のアニメーションを重ねて再生できます。</li>
                    <li><strong>保存時の警告・出力履歴</strong>: キーフレームが空のアニメーションがある状態で保存すると警告を出します。メニューの「出力結果を確認」から、直前のエクスポート結果（フレーム数）も見返せます。</li>
                </ul>
            `,
            bezier: `
                <h2 style="margin-top:0;">ベジェ曲線 IK（Bezier Curve IK）</h2>
                <p>指定したベジェ曲線の軌道に沿って鎖・コード・マントなどの連続したパーツを並べ、キーフレームとしてベイクします。</p>
                <h3>グループ構成と手順</h3>
                <ol>
                    <li><code>[bezier.start.ID]</code> グループを作成し、曲線の始点でキーフレームを打ちます（同じIDにつき1つ）。</li>
                    <li><code>[bezier.end.ID]</code> グループを作成し、曲線の終点でキーフレームを打ちます（同じIDにつき1つ）。</li>
                    <li>必要に応じて <code>[bezier.handle.ID]</code> グループで制御点を作成します（複数可）。</li>
                    <li><code>[bezier.curve=ID]</code> グループを作成し、曲線に沿わせたい関節グループを順番に中に入れます。</li>
                    <li>アニメーションを選択した状態でメニューの <strong>Bake Bezier Curve</strong> を実行します（やり直す場合は <strong>Clear Bezier Curve</strong>）。</li>
                </ol>
                <h3>綺麗に繋げるコツと仕様</h3>
                <ul>
                    <li><strong>パーツを一直線に並べる</strong>: Edit画面の初期状態ではパーツを一列に並べ、各関節グループのピボットを次のパーツとの繋ぎ目に置いてください。</li>
                    <li><strong>たるみ・隙間の調整</strong>: 始点〜終点がパーツの合計長より短いときはハンドル側へ自然に曲がり、届かないほど離れているときは引き伸ばさず等間隔で並びます。</li>
                    <li><strong>補助キューブの除外</strong>: <code>start / end / handle</code> 内の補助用キューブは、エクスポート時には自動で除外されます。</li>
                </ul>
            `
        } : {
            overview: `
                <h2 style="margin-top:0;">Overview — Toi's Item Animator v2.0.0</h2>
                <p>Exports custom item models with free-angle animations, blending, and conditional visibility to Minecraft 26.2 / 26.3 resource packs.</p>
                <h3>Required Model Structure</h3>
                <ul>
                    <li>Top-level group: <code>root</code></li>
                    <li>Required animation: <code>idle</code> (used as fallback and static pose when 3rd-person playback is OFF)</li>
                    <li>Arm rig (optional): <code>root/hand/right_hand</code>, <code>left_hand</code> (can be generated via "Generate Arm Rig")</li>
                </ul>
                <h3>Playing Animations In-Game</h3>
                <ol>
                    <li>Set Item ID, Namespace, and <code>pack.mcmeta</code> in <strong>Export Settings</strong>, then run <strong>Export</strong>.</li>
                    <li>Set the item's <code>item_model</code> component to <code>namespace:item_path/item_id/anim_name</code> (or <code>namespace:item_id/anim_name</code> if Item Definition Path is empty).</li>
                    <li>Update <code>custom_model_data.floats[0]</code> with frame numbers (0, 1, 2...) in sequence to play the animation.</li>
                </ol>
                <pre style="background:var(--color-back);padding:10px;border-radius:4px;overflow-x:auto;border:1px solid var(--color-border);">/give @s stick[item_model="myproject:weapon/my_sword/swing",custom_model_data={floats:[0]}]</pre>
            `,
            conditions: `
                <h2 style="margin-top:0;">Group Visibility Conditions</h2>
                <p>Append <code>[condition]</code> to any group name under <code>root</code> to toggle its visibility based on <code>custom_model_data</code> values.</p>
                <h3>1. floats / strings / flags</h3>
                <pre style="background:var(--color-back);padding:10px;border-radius:4px;overflow-x:auto;border:1px solid var(--color-border);">floats.index=value       → Exact match (e.g. blade[floats.2=1])
floats.index=min..max    → Inclusive range (e.g. blade[floats.2=1..5])
floats.index=min..       → Greater or equal (e.g. blade[floats.2=3..])
floats.index=..max       → Less or equal (e.g. blade[floats.2=..2])
strings.index=value      → String match (e.g. aura[strings.1=fire])
flags.index              → Boolean flag true (e.g. glow[flags.0])</pre>
                <h3>2. Negation, AND, OR &amp; Nesting</h3>
                <pre style="background:var(--color-back);padding:10px;border-radius:4px;overflow-x:auto;border:1px solid var(--color-border);">Negation (!):       part[!floats.2=0] / part[!strings.1=none] / part[!flags.0]
AND (comma):        part[floats.2=1..3, flags.0]
OR ([[ ][ ]]):      part[[strings.1=fire][strings.1=ice]]
Block negation (![]): part[![floats.2=1, flags.0]]</pre>
                <p style="font-size:11px;color:var(--color-subtle_text);">Note: <code>[bezier.start.*]</code>, <code>[bezier.end.*]</code>, <code>[bezier.handle.*]</code>, and <code>[bezier.curve=*]</code> are reserved for Bezier IK and skipped by condition validation.</p>
            `,
            features: `
                <h2 style="margin-top:0;">Features &amp; Automatic Optimization</h2>
                <h3>Resource Pack Optimization (MC 26.2 / 26.3)</h3>
                <ul>
                    <li><strong>Automatic Model Merging</strong>: Parts that move together are automatically combined into a single model file to reduce total output files (works with standard cube arm models as well).</li>
                    <li><strong>JSON Size Optimization</strong>: Unchanged frames and redundant entries are automatically simplified or omitted to keep item definition files compact.</li>
                </ul>
                <h3>Main Features</h3>
                <ul>
                    <li><strong>Arm Model Export</strong>: Choose None, Standard Cube Model, or Vanilla Hand Shader (26.3 only, renders the player's own skin). Turn off "Overwrite Existing Shaders" to keep existing shader files untouched.</li>
                    <li><strong>3rd-Person &amp; Offhand Support</strong>: Toggle 3rd-person playback per animation, and enable separate left-hand outputs using left-hand Display settings.</li>
                    <li><strong>Animation Blending</strong>: Layer extra animations over main animations using separate <code>custom_model_data.floats</code> indices.</li>
                    <li><strong>Save Warnings &amp; Export History</strong>: Warns when saving a project with empty animations, and lets you review frame counts from the last export via "View Export Results".</li>
                </ul>
            `,
            bezier: `
                <h2 style="margin-top:0;">Bezier Curve IK</h2>
                <p>Automatically arranges connected parts (such as chains, cables, or capes) along a Bezier curve and bakes them into keyframes.</p>
                <h3>Setup &amp; Usage</h3>
                <ol>
                    <li>Create one <code>[bezier.start.ID]</code> group and animate the curve start point.</li>
                    <li>Create one <code>[bezier.end.ID]</code> group and animate the curve end point.</li>
                    <li>Optionally create one or more <code>[bezier.handle.ID]</code> groups as control points.</li>
                    <li>Create a <code>[bezier.curve=ID]</code> group and place the joint subgroups inside in outliner order.</li>
                    <li>Select the target animation and run <strong>Bake Bezier Curve</strong> (or <strong>Clear Bezier Curve</strong> to reset).</li>
                </ol>
                <h3>Tips &amp; Behavior</h3>
                <ul>
                    <li><strong>Align Parts in a Row</strong>: Place segments in a straight line in Edit mode, with each subgroup's pivot positioned at the joint connecting to the next segment.</li>
                    <li><strong>Automatic Slack &amp; Spacing</strong>: When endpoints are closer than total chain length, segments bend naturally toward handles; when farther apart, they space evenly without stretching.</li>
                    <li><strong>Guide Cubes Excluded</strong>: Cubes inside <code>start / end / handle</code> groups are automatically excluded on export.</li>
                </ul>
            `
        };

        const html = `
            <style>
                #tia-info-help-tabs { display:flex; gap:6px; border-bottom:2px solid var(--color-border); padding-bottom:8px; margin-bottom:12px; flex-wrap:wrap; }
                .tia-help-tab { padding:5px 12px; border-radius:4px; cursor:pointer; background:var(--color-back); color:var(--color-text); border:1px solid var(--color-border); font-size:12px; font-weight:bold; }
                .tia-help-tab.active { background:var(--color-accent); color:#fff; border-color:var(--color-accent); }
                #tia-info-help-body { max-height:60vh; overflow-y:auto; font-size:13px; line-height:1.65; padding-right:4px; }
                .tia-help-panel { display:none; }
                .tia-help-panel.active { display:block; }
                #tia-info-help-body h3 { margin-top:14px; margin-bottom:6px; border-bottom:1px solid var(--color-border); padding-bottom:3px; }
                #tia-info-help-body code { background:var(--color-back); padding:1px 4px; border-radius:3px; }
            </style>
            <div id="tia-info-help">
                <div id="tia-info-help-tabs">
                    <button class="tia-help-tab active" data-tab="overview">${t('info_help.tab.overview')}</button>
                    <button class="tia-help-tab" data-tab="conditions">${t('info_help.tab.conditions')}</button>
                    <button class="tia-help-tab" data-tab="features">${t('info_help.tab.features')}</button>
                    <button class="tia-help-tab" data-tab="bezier">${t('info_help.tab.bezier')}</button>
                </div>
                <div id="tia-info-help-body">
                    <div class="tia-help-panel active" data-panel="overview">${panels.overview}</div>
                    <div class="tia-help-panel" data-panel="conditions">${panels.conditions}</div>
                    <div class="tia-help-panel" data-panel="features">${panels.features}</div>
                    <div class="tia-help-panel" data-panel="bezier">${panels.bezier}</div>
                </div>
            </div>
        `;

        new Dialog({
            id: 'tois_item_info_help',
            title: t('info_help.dialog.title'),
            width: 720,
            lines: [html],
            buttons: [t('info_help.close')]
        }).show();

        setTimeout(() => {
            const root = document.getElementById('tia-info-help');
            if (!root) return;
            const tabs = root.querySelectorAll('.tia-help-tab');
            const panelEls = root.querySelectorAll('.tia-help-panel');
            tabs.forEach(btn => {
                btn.addEventListener('click', () => {
                    const target = btn.dataset.tab;
                    tabs.forEach(b => b.classList.toggle('active', b === btn));
                    panelEls.forEach(p => p.classList.toggle('active', p.dataset.panel === target));
                });
            });
        }, 30);
    }

    function showExportResultsDialog() {
        const results = projectSettings.last_export_results;
        const time = projectSettings.last_export_time;

        if (!Array.isArray(results) || results.length === 0) {
            Blockbench.showMessageBox({
                title: t('results.empty.title'),
                message: t('results.empty.msg'),
                icon: 'warning'
            });
            return;
        }

        const lines = results.map(data => {
            let line = `• <strong>${data.animName}</strong>: ${data.frameCount}${t('results.frame_unit')}`;
            if (data.tp3FrameCount > 0) {
                line += t('results.tp3_tag', { count: data.tp3FrameCount });
            }
            if (Array.isArray(data.blendAnimations) && data.blendAnimations.length > 0) {
                line += t('results.blend_tag', { names: data.blendAnimations.join(', ') });
            }
            return `<div style="margin-bottom:6px; font-size:13px; font-family:monospace;">${line}</div>`;
        }).join('');

        const html = `
            <div style="padding:10px;">
                <div style="margin-bottom:12px; font-size:12px; color:var(--color-subtle_text);">
                    ${t('results.last_time', { time: time || t('results.unknown_time') })}
                </div>
                <div style="background:var(--color-back); padding:12px; border-radius:5px; max-height:300px; overflow-y:auto; border:1px solid var(--color-border);">
                    ${lines}
                </div>
            </div>
        `;

        new Dialog({
            id: 'tois_item_export_results_dialog',
            title: t('results.dialog.title'),
            width: 500,
            lines: [html],
            buttons: [t('results.close')]
        }).show();
    }

    // ============================================
    // メニュー表示制御
    // ============================================

    function updateMenuVisibility() {
        if (!menu || !menu.label) return;

        // このフォーマットが選択されている場合のみ表示
        if (Format && Format.id === FORMAT_ID) {
            menu.label.style.display = '';
        } else {
            menu.label.style.display = 'none';
        }
    }

    // ============================================
    // プラグイン登録
    // ============================================

    Plugin.register(PLUGIN_ID, {
        title: "Toi's Item Animator",
        author: 'Toi',
        description: 'Export custom item models with frame-based animations for Minecraft 26.2 / 26.3',
        icon: 'sports_esports',
        version: '2.0.0',
        variant: 'desktop',
        min_version: '5.0.0',
        await_loading: true,

        onload() {
            // .bbmodel保存時に設定を追加するイベントリスナー
            Blockbench.on('save_project', (e) => {
                if (Format && Format.id === FORMAT_ID && e.model) {
                    e.model.tois_item_settings = JSON.parse(JSON.stringify(projectSettings));
                    // Mapにも同期保存
                    saveCurrentProjectSettings();

                    // キーフレーム消失検知ガード
                    try {
                        if (typeof Animation !== 'undefined' && Animation.all && Animation.all.length > 0) {
                            const emptyAnims = [];
                            Animation.all.forEach(anim => {
                                let kfCount = 0;
                                if (anim.animators) {
                                    for (const uuid in anim.animators) {
                                        const ba = anim.animators[uuid];
                                        if (ba && ba.keyframes) kfCount += ba.keyframes.length;
                                        if (ba && ba.channels) {
                                            for (const ch in ba.channels) {
                                                if (Array.isArray(ba[ch])) kfCount += ba[ch].length;
                                            }
                                        }
                                    }
                                }
                                if (kfCount === 0 && anim.length > 0) {
                                    emptyAnims.push(anim.name);
                                }
                            });
                            if (emptyAnims.length > 0) {
                                console.warn('[Tois Item Animator] Warning: Animations with 0 keyframes detected on save:', emptyAnims);
                                Blockbench.showMessageBox({
                                    title: t('save.empty_kf.title'),
                                    icon: 'warning',
                                    message: t('save.empty_kf.msg', { anims: emptyAnims.join('\n• ') })
                                });
                            }
                        }
                    } catch (err) {
                        console.error('Error in keyframe safety check on save:', err);
                    }
                }
            });

            // .bbmodel読み込み時に設定を復元するイベントリスナー
            Blockbench.on('load_project', (e) => {
                if (e.model && e.model.tois_item_settings) {
                    const settings = e.model.tois_item_settings;
                    projectSettings = {
                        ...getDefaultSettings(),
                        ...settings
                    };
                } else {
                    projectSettings = getDefaultSettings();
                }
                // 新しいプロジェクトの設定をMapに保存
                saveCurrentProjectSettings();
            });

            // プロジェクト切替時に設定を保存/復元するイベントリスナー
            Blockbench.on('select_project', (e) => {
                // 前のプロジェクトの設定をMapに保存（未保存の変更を保持）
                if (lastActiveProjectId) {
                    saveSettingsForProject(lastActiveProjectId);
                }
                // 切替先のプロジェクトの設定を復元
                const newProjectId = getCurrentProjectId();
                restoreProjectSettings(newProjectId);
                lastActiveProjectId = newProjectId;
            });

            // プロジェクト終了時にMapから設定を削除
            Blockbench.on('close_project', (e) => {
                const id = getCurrentProjectId();
                if (id) {
                    projectSettingsMap.delete(id);
                }
            });


            // カスタムフォーマット（Java Block/Item準拠の設定）
            format = new ModelFormat(FORMAT_ID, {
                id: FORMAT_ID,
                name: "Toi's Item Animator",
                description: 'Custom item model format with frame-based animation export (Minecraft 26.2 / 26.3)',
                icon: 'sports_esports',
                category: 'minecraft',
                target: 'Minecraft: Java Edition',

                // ===== 基本設定 =====
                show_on_start_screen: true,

                // ===== UV・テクスチャ設定 =====
                box_uv: false,
                optional_box_uv: true,
                single_texture: false,
                per_texture_uv_size: false,
                uv_rotation: true,
                animated_textures: true,
                texture_folder: true,
                select_texture_for_particles: true,
                texture_mcmeta: true,

                // ===== キューブ・回転設定 =====
                rotate_cubes: true,
                rotation_limit: false,  // 1.21.11+ は制限なし
                rotation_snap: false,
                integer_size: false,

                // ===== Java Edition固有設定 =====
                java_face_properties: true,
                java_cube_shading_properties: true,
                cullfaces: true,
                vertex_color_ambient_occlusion: true,
                render_sides: 'front',

                // ===== グループ・ボーン設定 =====
                bone_rig: true,
                centered_grid: true,

                // ===== 識別子設定 =====
                model_identifier: false,
                parent_model_id: true,

                // ===== モード有効化 =====
                edit_mode: true,
                paint_mode: true,
                display_mode: true,
                animation_mode: true,

                // ===== その他 =====
                locators: true,
                canvas_limit: false,
                bone_binding_expression: false,
                animation_files: false,
                pbr: true,

                // ===== モデルプロパティ（GUI Light設定用） =====
                model_properties: ['front_gui_light'],

                // ===== フォーマットページ =====
                format_page: {
                    content: [
                        { type: 'h3', text: t('format.title') },
                        { text: t('format.desc') }
                    ]
                }
            });

            // グループ名の重複を許可（bone_rigのデフォルト挙動を上書き）
            // Blockbenchはbone_rig:trueのフォーマットでunique_name:trueを強制するが、
            // このプラグインではグループ名の重複が必要な場合があるため無効化する
            groupBehaviorOverride = Group.addBehaviorOverride({
                condition: { formats: [FORMAT_ID] },
                priority: 10,  // bone_rigのデフォルト(priority:0)より高い優先度
                behavior: { unique_name: false }
            });

            // 設定アクション
            bakeBezierAction = new Action('bake_bezier_curve', {
                name: t('action.bezier_bake.name'),
                icon: 'timeline',
                description: t('action.bezier_bake.desc'),
                category: 'animation',
                condition: () => Format && Format.id === FORMAT_ID,
                click: function() {
                    bakeBezierCurve();
                }
            });
            MenuBar.addAction(bakeBezierAction, 'animation');

            clearBezierAction = new Action('clear_bezier_curve', {
                name: t('action.bezier_clear.name'),
                icon: 'clear_all',
                description: t('action.bezier_clear.desc'),
                category: 'animation',
                condition: () => Format && Format.id === FORMAT_ID,
                click: function() {
                    clearBezierCurve();
                }
            });
            MenuBar.addAction(clearBezierAction, 'animation');

            settingsAction = new Action('tois_item_settings', {
                name: t('action.settings.name'),
                description: t('action.settings.desc'),
                icon: 'settings',
                click: showSettingsDialog
            });

            // 腕リグ生成アクション
            createArmRigAction = new Action('tois_item_create_arm_rig', {
                name: t('arm_rig.action.name'),
                description: t('arm_rig.action.desc'),
                icon: 'accessibility_new',
                condition: () => Format && Format.id === FORMAT_ID,
                click: function() {
                    createHandRig();
                }
            });

            // 出力結果確認アクション
            exportResultsAction = new Action('tois_item_export_results', {
                name: t('action.export_results.name'),
                description: t('action.export_results.desc'),
                icon: 'assessment',
                click: showExportResultsDialog
            });

            // 統合「情報・ヘルプ」アクション
            infoHelpAction = new Action('tois_item_info_help', {
                name: t('action.info_help.name'),
                description: t('action.info_help.desc'),
                icon: 'info',
                click: showInfoHelpDialog
            });

            // エクスポートアクション
            exportAction = new Action('tois_item_export', {
                name: t('action.export.name'),
                description: t('action.export.desc'),
                icon: 'file_download',
                click: performExport
            });

            // カスタムトップメニューを作成
            menu = new BarMenu('tois_item', [settingsAction, createArmRigAction, bakeBezierAction, clearBezierAction, exportResultsAction, infoHelpAction, exportAction], {
                condition: () => Format && Format.id === FORMAT_ID,
                name: "Toi's Item Animator"
            });

            // メニューバーに label を追加（helpの前に挿入）
            const menuBarElement = document.getElementById('menu_bar');
            const helpMenuLabel = MenuBar.menus.help?.label;
            if (menuBarElement && helpMenuLabel) {
                menuBarElement.insertBefore(menu.label, helpMenuLabel);
            } else if (menuBarElement) {
                menuBarElement.appendChild(menu.label);
            }

            // フォーマット切り替え時にメニューの表示/非表示を制御
            Blockbench.on('select_project', updateMenuVisibility);
            Blockbench.on('close_project', updateMenuVisibility);
            updateMenuVisibility();
        },

        onunload() {
            // イベントリスナーを削除
            Blockbench.removeListener('select_project', updateMenuVisibility);
            Blockbench.removeListener('close_project', updateMenuVisibility);
            Blockbench.removeListener('save_project');
            Blockbench.removeListener('load_project');

            // メニューを削除（label の削除と MenuBar.menus からの削除を含む）
            if (menu) {
                menu.delete();
                menu = null;
            }

            // グループ名重複許可のオーバーライドを削除
            if (groupBehaviorOverride) groupBehaviorOverride.delete();

            if (format) format.delete();
            if (settingsAction) settingsAction.delete();
            if (createArmRigAction) createArmRigAction.delete();
            if (bakeBezierAction) bakeBezierAction.delete();
            if (clearBezierAction) clearBezierAction.delete();
            if (exportResultsAction) exportResultsAction.delete();
            if (infoHelpAction) infoHelpAction.delete();
            if (exportAction) exportAction.delete();
        }
    });

})();
