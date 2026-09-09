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
            'settings.item_id.desc'            : 'リソースパック内でのアイテム識別子。アイテムモデル定義ファイル/モデルファイルのフォルダ名に使われます。小文字・アンダースコアのみ使用可能。',
            'settings.namespace.label'         : '名前空間',
            'settings.namespace.desc'          : 'モデルを出力するリソースパックの名前空間。',
            'settings.section.paths'           : '**パス設定**',
            'settings.model_path.label'        : 'モデルパス',
            'settings.model_path.desc'         : 'モデルファイルの出力先。assets/名前空間/models/モデルパス/アイテムID/ に出力されます。weapon/sword のように階層も指定できます。',
            'settings.item_path.label'         : 'アイテムモデル定義パス',
            'settings.item_path.desc'          : 'アイテムモデル定義ファイルの出力先。assets/名前空間/items/アイテムモデル定義パス/アイテムID/ に出力されます。itemsフォルダ直下に設定する場合は省略してください。',
            'settings.section.resourcepack'    : '**リソースパック**',
            'settings.pack_mcmeta.label'       : 'pack.mcmeta',
            'settings.pack_mcmeta.desc'        : 'リソースパックの pack.mcmeta ファイルを選択してください。\nこのファイルと同じ階層にある assets/ フォルダ内にすべてのファイルが出力されます。',
            'settings.section.export_anims'    : '**エクスポートするアニメーション**',
            'settings.anim_info.note'          : '\n\n※ この表示は設定画面を開き直すと最新の状態に更新されます。',
            'settings.open_anim_selector.btn'  : 'アニメーションを選択・設定',
            'settings.section.anim'            : '**アニメーション設定**',
            'settings.fps.label'               : 'FPS',
            'settings.fps.desc'                : 'アニメーションを何フレーム/秒に分割して出力するかを指定します。\n高いほど動きが滑らかになりますが、出力ファイル数・サイズが増加します。\n推奨: 20～30。',
            'settings.swap.label'              : 'スワップ時の手の振り',
            'settings.swap.desc'               : 'ONにすると、アイテムを切り替えた際にバニラの「手を下げて上げる」アニメーションが再生されます。\n通常は OFF にして、このプラグインで手の動きを完全に制御します。',
            'settings.slim_wide.label'         : 'Wide/Slim 自動切替 (floats[1])',
            'settings.slim_wide.desc'          : 'ONにすると、スキンの腕タイプ（Steve/Alex）に応じて手のモデルを自動切替します。\ncustom_model_data の floats[1] を使用します。\nOFFにすると常にWideモデルのみ使用し、floats[1] をアニメーションブレンディング等の別用途に開放できます。',
            'settings.section.display'         : '**表示設定**',
            'settings.gui_light.label'         : 'GUIライト',
            'settings.gui_light.side'          : 'Side（横から照らす・デフォルト）',
            'settings.gui_light.front'         : 'Front（正面から均一に照らす）',
            'settings.gui_light.desc'          : 'インベントリなどのGUI上での光源の位置。',
            'settings.section.blend'           : '**アニメーションブレンディング**',
            'settings.blend_editor.label'      : 'アニメーションブレンディング',
            'settings.blend_editor.btn'        : '設定を編集',
            'settings.blend_editor.desc'       : '複数のアニメーションを、カスタムモデルデータのfloatsの複数のインデックスにそれぞれ割り当てることで、アニメーションをブレンドして再生する機能です。アニメーションの長さによってはアイテムモデル定義ファイルが極端に肥大化しやすいことには注意してください。',
            'settings.section.advanced'        : '**高度な設定**',
            'settings.speed_mode.label'        : '出力速度',
            'settings.speed_mode.unlimited'    : '無制限（最速）',
            'settings.speed_mode.custom'       : 'カスタム（秒間ファイル数を指定）',
            'settings.speed_mode.desc'         : '出力速度を制限してBlockbenchのフリーズを防ぎます。\nアニメーション数やFPSが多い場合、「無制限」ではUIが固まることがあります。\nフリーズする場合は「カスタム」を選択し、秒間ファイル数を下げてください。',
            'settings.files_per_sec.label'     : '1秒間の出力ファイル制限',
            'settings.files_per_sec.desc'      : '1秒間に出力される最大のファイル数を設定します。値が大きいほど速く完了しますが、負荷が大きくなります。環境によって調整してください。',
            // ── アニメーション選択ダイアログ ──
            'ase.dialog.title'       : 'エクスポートアニメーション設定',
            'ase.col.name'           : 'アニメーション名',
            'ase.col.export'         : 'エクスポート',
            'ase.col.tp3'            : '3人称再生',
            'ase.btn.all_export'     : '☑ エクスポート全選択',
            'ase.btn.none_export'    : '☐ エクスポート全解除',
            'ase.empty'              : 'アニメーションがありません。Blockbenchでアニメーションを作成してください。',
            'ase.hint.export'        : '✅ <b>エクスポート</b>: アイテム定義を生成するアニメーション',
            'ase.hint.tp3'           : '🎥 <b>3人称再生</b>: 3人称視点でもフレームアニメーションを再生する（OFFの場合はidle frame0の静止状態）',
            'ase.btn.cancel'         : 'キャンセル',
            'ase.btn.save'           : '保存',
            'ase.saved'              : 'アニメーション設定を保存しました',
            // ── ブレンディング設定ダイアログ ──
            'bia.dialog.title'       : 'アニメーションブレンディング設定',
            'bia.col.blend_name'     : 'アニメーションブレンディング名',
            'bia.col.floats_index'   : 'floats index',
            'bia.col.apply_to'       : '適用先アニメーション',
            'bia.all_anims'          : '全てのアニメーション (*)',
            'bia.no_anims'           : '（アニメーションがありません）',
            'bia.no_blend'           : 'アニメーションブレンディングがありません。「+ 追加」で追加してください。',
            'bia.no_anim_option'     : '（アニメーションなし）',
            'bia.btn.add'            : '＋ ブレンドを追加',
            'bia.btn.remove'         : '✕',
            'bia.remove.title'       : '削除',
            'bia.hint'               : '一つのアニメーションに、複数のアニメーションを合成して再生できるようにします。<br>合成されるアニメーションはそれぞれ独立した custom model data の floats のインデックスを持ち、それぞれの値に応じて、現在再生されているアニメーションに加算される形でそれぞれのアニメーションが再生されます。',
            'bia.btn.cancel'         : 'キャンセル',
            'bia.btn.save'           : '保存',
            'bia.saved'              : 'アニメーションブレンディング設定を保存しました',
            // ── エクスポートメッセージ ──
            'export.error.title'           : 'エクスポートエラー',
            'export.error.model_structure' : 'モデル構造に問題があります:\n\n',
            'export.error.settings'        : '出力設定が完了していません。「出力設定」を開いてpack.mcmetaを選択してください。',
            'export.error.no_anims'        : 'エクスポート対象のアニメーションが選択されていません。',
            'export.error.unsaved_tex.title': '未保存のテクスチャ',
            'export.error.unsaved_tex'     : '{count}個のテクスチャがまだ保存されていません。\n先にテクスチャを保存してからエクスポートしてください。',
            'export.cancelled'             : 'エクスポートがキャンセルされました',
            // ── メニューアクション ──
            'action.settings.name'  : '出力設定',
            'action.settings.desc'  : 'エクスポート設定を開く',
            'action.export.name'    : '出力',
            'action.export.desc'    : 'モデルをエクスポート',
            // ── エクスポート処理中 ──
            'export.prep.title'                : '事前処理中: {item_id}',
            'export.prep.preparing'            : '準備中...',
            'export.prep.anim_processing'      : 'アニメーション "{name}" の事前処理中...',
            'export.prep.anim_baking'          : '"{name}" のベイク中...',
            'export.prep.trans_calc'           : '"{name}" のtransformation計算中...',
            'export.prep.blend_baking'         : '"{name}" ブレンド「{blend_id}」のベイク中...',
            'export.prep.tp3_baking'           : '"{name}" の3人称用ベイク中...',
            'export.progress.title'            : 'エクスポート中: {item_id}',
            'export.progress.creating_dirs'    : 'フォルダを作成中...',
            'export.progress.generating_defs'  : 'アイテムモデル定義ファイルを生成中...',
            'export.progress.generating_progress': 'アイテム定義を生成中: {name} ({current}/{total})',
            'export.complete.title'            : 'エクスポート完了',
            'export.complete.title_warnings'   : 'エクスポート完了（警告あり）',
            'export.complete.desc'             : '{count}個のアニメーション（{files}ファイル）をエクスポートしました。',
            'export.complete.frames'           : 'フレーム数:',
            'export.complete.clamp_warnings'   : '{count}件のクランプ警告:',
            'export.complete.console_detail'   : '詳細はコンソール (Ctrl+Shift+I) を確認してください',
            'export.summary.frame_line'        : '• {name}: {frames}フレーム',
            'export.prep.anim_count'           : '{current} / {total} アニメーション',
            'export.prep.frame_count'          : 'フレーム {current} / {total}',
            'export.complete.no_clamp_warnings': '（クランプ警告なし）',
            // ── フォーマットページ ──
            'format.title'                     : 'フォーマット情報',
            'format.desc'                      : '* フレームベースのアニメーションエクスポートに対応\n* Minecraft 1.21.11+ のアイテム定義形式をサポート\n* Java Block/Item の全機能を継承',
            // ── クランプ警告 ──
            'clamp.warning.downscale'          : 'ダウンスケール補正が限界({max}倍)を超えています: 必要={need}倍',
            'clamp.warning.offset'             : '{axis}軸オフセットが限界(±80)を超えています: {val}',
            // ── 設定インフォ ──
            'settings.anim_info.export'        : 'エクスポート: {exportList}',
            'settings.anim_info.tp3'           : '3人称再生: {tp3List}',
            'settings.anim_info.none'          : '（未設定 — プロジェクト内の全アニメーション）',
            'settings.anim_info.empty'         : 'なし',
        },
        en: {
            // ── Settings dialog ──
            'settings.dialog.title'            : "Toi's Item Animator - Export Settings",
            'settings.section.basic'           : '**Basic Settings**',
            'settings.item_id.label'           : 'Item ID',
            'settings.item_id.desc'            : 'Item identifier in the resource pack. Used as the folder name for model files and item model definition files. Only lowercase letters and underscores are allowed.',
            'settings.namespace.label'         : 'Namespace',
            'settings.namespace.desc'          : 'The namespace of the resource pack to export models into.',
            'settings.section.paths'           : '**Path Settings**',
            'settings.model_path.label'        : 'Model Path',
            'settings.model_path.desc'         : 'Output path for model files. Files are exported to assets/namespace/models/ModelPath/ItemID/. Hierarchical paths like weapon/sword are supported.',
            'settings.item_path.label'         : 'Item Model Definition Path',
            'settings.item_path.desc'          : 'Output path for item model definition files. Files are exported to assets/namespace/items/ItemPath/ItemID/. Leave blank to output directly under the items folder.',
            'settings.section.resourcepack'    : '**Resource Pack**',
            'settings.pack_mcmeta.label'       : 'pack.mcmeta',
            'settings.pack_mcmeta.desc'        : 'Select the pack.mcmeta file of the resource pack.\nAll files will be exported into the assets/ folder located next to this file.',
            'settings.section.export_anims'    : '**Export Animations**',
            'settings.anim_info.note'          : '\n\n※ This list updates when you reopen the settings dialog.',
            'settings.open_anim_selector.btn'  : 'Select / Configure Animations',
            'settings.section.anim'            : '**Animation Settings**',
            'settings.fps.label'               : 'FPS',
            'settings.fps.desc'                : 'Specifies how many frames per second the animation is split into for export.\nHigher values produce smoother motion but increase the number and size of output files.\nRecommended: 20–30.',
            'settings.swap.label'              : 'Hand Swing on Swap',
            'settings.swap.desc'               : 'When ON, the vanilla hand-lowering animation plays when switching items.\nIt is usually better to turn this OFF and fully control hand motion with this plugin.',
            'settings.slim_wide.label'         : 'Wide/Slim Auto-switch (floats[1])',
            'settings.slim_wide.desc'          : 'When ON, the hand model automatically switches based on the skin arm type (Steve/Alex).\nUses custom_model_data floats[1].\nWhen OFF, only the Wide model is used, freeing floats[1] for other uses such as animation blending.',
            'settings.section.display'         : '**Display Settings**',
            'settings.gui_light.label'         : 'GUI Light',
            'settings.gui_light.side'          : 'Side (default)',
            'settings.gui_light.front'         : 'Front (uniform illumination)',
            'settings.gui_light.desc'          : 'Lighting direction on GUI screens such as the inventory.',
            'settings.section.blend'           : '**Animation Blending**',
            'settings.blend_editor.label'      : 'Animation Blending',
            'settings.blend_editor.btn'        : 'Edit Settings',
            'settings.blend_editor.desc'       : 'A feature that blends multiple animations by assigning each to a separate index of custom_model_data floats. Note that item model definition files can become very large depending on animation length.',
            'settings.section.advanced'        : '**Advanced Settings**',
            'settings.speed_mode.label'        : 'Export Speed',
            'settings.speed_mode.unlimited'    : 'Unlimited (fastest)',
            'settings.speed_mode.custom'       : 'Custom (specify files per second)',
            'settings.speed_mode.desc'         : 'Limits export speed to prevent Blockbench from freezing.\nIf the UI freezes with many animations or high FPS, select Custom and reduce the file limit.\nChoose Custom and lower the value if Blockbench freezes.',
            'settings.files_per_sec.label'     : 'Max Files per Second',
            'settings.files_per_sec.desc'      : 'Sets the maximum number of files exported per second. Higher values finish faster but increase load. Adjust according to your environment.',
            // ── Animation selector dialog ──
            'ase.dialog.title'       : 'Export Animation Settings',
            'ase.col.name'           : 'Animation Name',
            'ase.col.export'         : 'Export',
            'ase.col.tp3'            : '3rd Person',
            'ase.btn.all_export'     : '☑ Select All (Export)',
            'ase.btn.none_export'    : '☐ Deselect All (Export)',
            'ase.empty'              : 'No animations found. Please create animations in Blockbench.',
            'ase.hint.export'        : '✅ <b>Export</b>: Animations for which item definitions are generated',
            'ase.hint.tp3'           : '🎥 <b>3rd Person</b>: Play frame animation in third-person view (when OFF, shows idle frame 0)',
            'ase.btn.cancel'         : 'Cancel',
            'ase.btn.save'           : 'Save',
            'ase.saved'              : 'Animation settings saved',
            // ── Blending editor dialog ──
            'bia.dialog.title'       : 'Animation Blending Settings',
            'bia.col.blend_name'     : 'Blend Animation Name',
            'bia.col.floats_index'   : 'floats index',
            'bia.col.apply_to'       : 'Apply To',
            'bia.all_anims'          : 'All animations (*)',
            'bia.no_anims'           : '(No animations)',
            'bia.no_blend'           : 'No animation blending configured. Click "+ Add" to add one.',
            'bia.no_anim_option'     : '(No animations)',
            'bia.btn.add'            : '+ Add Blend',
            'bia.btn.remove'         : '✕',
            'bia.remove.title'       : 'Remove',
            'bia.hint'               : 'Allows multiple animations to be composited onto a single animation.<br>Each composited animation has its own independent index in custom_model_data floats, and is added on top of the currently playing animation based on the corresponding value.',
            'bia.btn.cancel'         : 'Cancel',
            'bia.btn.save'           : 'Save',
            'bia.saved'              : 'Animation blending settings saved',
            // ── Export messages ──
            'export.error.title'           : 'Export Error',
            'export.error.model_structure' : 'Model structure has issues:\n\n',
            'export.error.settings'        : 'Export settings are incomplete. Please open "Export Settings" and select a pack.mcmeta file.',
            'export.error.no_anims'        : 'No animations are selected for export.',
            'export.error.unsaved_tex.title': 'Unsaved Textures',
            'export.error.unsaved_tex'     : '{count} texture(s) have not been saved yet.\nPlease save all textures before exporting.',
            'export.cancelled'             : 'Export cancelled',
            // ── Menu actions ──
            'action.settings.name'  : 'Export Settings',
            'action.settings.desc'  : 'Open export settings',
            'action.export.name'    : 'Export',
            'action.export.desc'    : 'Export the model',
            // ── Exporting Process ──
            'export.prep.title'                : 'Preprocessing: {item_id}',
            'export.prep.preparing'            : 'Preparing...',
            'export.prep.anim_processing'      : 'Preprocessing animation "{name}"...',
            'export.prep.anim_baking'          : 'Baking "{name}"...',
            'export.prep.trans_calc'           : 'Calculating transformations for "{name}"...',
            'export.prep.blend_baking'         : 'Baking blend "{blend_id}" for "{name}"...',
            'export.prep.tp3_baking'           : 'Baking 3rd person for "{name}"...',
            'export.progress.title'            : 'Exporting: {item_id}',
            'export.progress.creating_dirs'    : 'Creating directories...',
            'export.progress.generating_defs'  : 'Generating item model definition files...',
            'export.progress.generating_progress': 'Generating item definition: {name} ({current}/{total})',
            'export.complete.title'            : 'Export Complete',
            'export.complete.title_warnings'   : 'Export Complete (with warnings)',
            'export.complete.desc'             : 'Exported {count} animation(s) ({files} files).',
            'export.complete.frames'           : 'Frames:',
            'export.complete.clamp_warnings'   : '{count} clamp warning(s):',
            'export.complete.console_detail'   : 'Check the console (Ctrl+Shift+I) for details',
            'export.summary.frame_line'        : '• {name}: {frames} frames',
            'export.prep.anim_count'           : '{current} / {total} animation(s)',
            'export.prep.frame_count'          : 'Frame {current} / {total}',
            'export.complete.no_clamp_warnings': '(No clamp warnings)',
            // ── Format Page ──
            'format.title'                     : 'Format Information',
            'format.desc'                      : '* Supports frame-based animation export\n* Supports Minecraft 1.21.11+ item definition format\n* Inherits all features of Java Block/Item',
            // ── Clamp Warnings ──
            'clamp.warning.downscale'          : 'Downscale correction exceeds limit ({max}x): Required = {need}x',
            'clamp.warning.offset'             : '{axis}-axis offset exceeds limit (±80): {val}',
            // ── Settings Info ──
            'settings.anim_info.export'        : 'Export: {exportList}',
            'settings.anim_info.tp3'           : '3rd Person: {tp3List}',
            'settings.anim_info.none'          : '(Not configured - All animations in project)',
            'settings.anim_info.empty'         : 'None',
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
            thirdperson_animations: [],
            use_slim_wide_switching: true,
            blend_animations: []
        };
    }

    // 現在のプロジェクトの設定（参照用）
    let projectSettings = getDefaultSettings();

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
                warnings.push(`ダウンスケール補正が限界(${MAX_DISPLAY_SCALE}倍)を超えています: 必要=${compensationScale.toFixed(2)}倍`);
            }
        }

        // オフセットがdisplay.translationの範囲を超える場合の警告
        for (let i = 0; i < 3; i++) {
            if (Math.abs(offset[i]) > 80) {
                const axis = ['X', 'Y', 'Z'][i];
                warnings.push(`${axis}軸オフセットが限界(±80)を超えています: ${offset[i].toFixed(2)}`);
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
    // バリデーション
    // ============================================

    function validateModelStructure() {
        const errors = [];

        // root グループチェック
        const rootGroup = findGroupByName('root');
        if (!rootGroup) {
            errors.push('「root」グループが見つかりません。');
            return { valid: false, errors };
        }

        // idle アニメーションチェック
        const hasIdle = Animator.animations.some(anim => anim.name === 'idle');
        if (!hasIdle) {
            errors.push('「idle」アニメーションが見つかりません。');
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
                    message: '準備中...',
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
                                {{ cancelled ? 'キャンセル中...' : 'キャンセル' }}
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
            writeJsonFile(file.path, file.content);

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
    function bakeAnimation(animation, fps) {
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
        }

        return frames;
    }

    /**
     * 3人称用アニメーションベイク
     * rootグループの移動・回転を無視してフレームデータを生成
     */
    function bakeAnimation_3P(animation, fps) {
        const frames = [];
        const duration = animation.length;
        const frameCount = Math.ceil(duration * fps);

        animation.select();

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

        // t=0でのrootの位置・回転を「基準」として保存
        // 各フレームではrootをこの基準位置に固定し、アニメーションによる移動・回転のみ除去する
        const rootGroup = findGroupByName('root');
        const rootRestPosition = rootGroup?.mesh
            ? rootGroup.mesh.position.clone()
            : new THREE.Vector3(0, 0, 0);
        const rootRestRotation = rootGroup?.mesh
            ? new THREE.Euler().copy(rootGroup.mesh.rotation)
            : new THREE.Euler(0, 0, 0);
        const rootRestScale = rootGroup?.mesh
            ? rootGroup.mesh.scale.clone()
            : new THREE.Vector3(1, 1, 1);

        for (let i = 0; i <= frameCount; i++) {
            const time = Math.min(i / fps, duration);
            frames.push(bakeFrameWithMeshAPI_3P(time, rootRestPosition, rootRestRotation, rootRestScale));
        }

        return frames;
    }

    /**
     * 3人称用: 特定時間のフレームをベイク
     * Animator.preview()後にrootグループのposition/rotationをt=0基準値に固定し
     * 子要素のワールド行列を再計算することでrootのアニメーション変換を除去する
     * @param {number} time - ベイクするアニメーション時間
     * @param {THREE.Vector3} rootRestPosition - rootのt=0位置（基準）
     * @param {THREE.Euler} rootRestRotation - rootのt=0回転（基準）
     * @param {THREE.Vector3} rootRestScale - rootのt=0スケール（基準）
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
            // 全子孫のワールド行列を再計算
            rootGroup.mesh.updateMatrixWorld(true);
        }

        // items のみ収集（3人称では手モデル不要）
        const frameData = { items: [] };

        const handGroup = findGroupByName('hand', rootGroup.children);
        const armSearchParent = handGroup || rootGroup;
        const rightArm = findGroupByName('right_arm', armSearchParent.children);
        const leftArm = findGroupByName('left_arm', armSearchParent.children);

        for (const child of rootGroup.children) {
            if (child === handGroup || child === rightArm || child === leftArm) continue;

            if (child instanceof Group && child.visibility) {
                frameData.items.push(...bakeCubesWithMeshAPI(getAllCubesInGroup(child)));
            } else if (child instanceof Cube && child.visibility && child.export !== false) {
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
                right_wide: null,
                right_slim: null,
                left_wide: null,
                left_slim: null
            },
            items: []
        };

        // 腕（right_arm / left_arm）の取得。handグループの下、またはroot直下から探す。
        const handGroup = findGroupByName('hand', rootGroup.children);
        const armSearchParent = handGroup || rootGroup;
        const rightArm = findGroupByName('right_arm', armSearchParent.children);
        const leftArm = findGroupByName('left_arm', armSearchParent.children);

        if (rightArm) {
            const wide = findGroupByName('wide', rightArm.children);
            const slim = findGroupByName('slim', rightArm.children);
            if (wide) frameData.hand.right_wide = bakeCubesWithMeshAPI(getAllCubesInGroup(wide));
            if (slim) frameData.hand.right_slim = bakeCubesWithMeshAPI(getAllCubesInGroup(slim));
        }
        if (leftArm) {
            const wide = findGroupByName('wide', leftArm.children);
            const slim = findGroupByName('slim', leftArm.children);
            if (wide) frameData.hand.left_wide = bakeCubesWithMeshAPI(getAllCubesInGroup(wide));
            if (slim) frameData.hand.left_slim = bakeCubesWithMeshAPI(getAllCubesInGroup(slim));
        }

        // それ以外の全てのキューブを "items" にまとめる
        for (const child of rootGroup.children) {
            if (child === handGroup || child === rightArm || child === leftArm) continue;
            
            if (child instanceof Group && child.visibility) {
                frameData.items.push(...bakeCubesWithMeshAPI(getAllCubesInGroup(child)));
            } else if (child instanceof Cube && child.visibility && child.export !== false) {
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
     * @returns {Array} FreeRotation形式のデータ配列（cube参照含む）
     */
    function bakeCubesWithMeshAPI(cubes) {
        const results = [];

        for (const cube of cubes) {
            if (cube.export === false) continue;

            const result = bakeCubeWithMeshAPI(cube);
            if (result) {
                // 独立アニメーション対象判定用にcube参照を追加
                result.cube = cube;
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

        if (Project.display_settings && Project.display_settings[displaySlot]) {
            const ds = Project.display_settings[displaySlot];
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
     * アイテム定義JSONを生成（新仕様：display_contextで1人称/3人称切り替え）
     * @param {string} namespace - 名前空間 (e.g., 'mymod')
     * @param {string} modelPathPrefix - モデルパスプレフィックス (e.g., 'item/guns')
     * @param {string} itemId - アイテムのID (e.g., 'ak47')
     * @param {string} animationId - アニメーションID (e.g., 'idle')
     * @param {Array} frames - ベイクされたフレームデータ
     * @param {Array} slots - アタッチメントスロット（順序がindexに対応）
     * @param {object} idleFrame0 - idleアニメーションのフレーム0（fallback用）
     * @param {Array} blendLayers - ブレンドレイヤー情報の配列 [{config, frameCount, frameTransMap, neutralTransMap}]
     */
    async function generateItemDefinitionJson(namespace, modelPathPrefix, itemId, animationId, frames, slots, idleFrame0, frameTransformationsMap, pathMapping, frames3P = null, frameTransformationsMap_3P = null, blendLayers = []) {
        // モデルパスのベース（base/なし、短縮パス使用）
        const baseModelPath = `${namespace}:${modelPathPrefix}/${itemId}`;
        const idleBasePath = baseModelPath;

        // ========================================
        // ヘルパー: transformationを含むモデルエントリを生成
        // ========================================
        function makeModelEntry(modelPath, transformation) {
            const entry = { type: 'minecraft:model', model: modelPath };
            if (transformation) entry.transformation = transformation;
            return entry;
        }

        // ========================================
        // ブレンドヘルパー: 加算的ブレンド (main + deltaから計算)
        // delta = blend - neutral， result = main + delta
        // ========================================
        function blendTransAdditive(mainT, blendT, neutralT) {
            if (!mainT) return null;
            if (!blendT || !neutralT) return mainT;
            const r = v => Math.round(v * 10000000) / 10000000;

            // Translation: main + (blend - neutral)
            const translation = [
                r(mainT.translation[0] + blendT.translation[0] - neutralT.translation[0]),
                r(mainT.translation[1] + blendT.translation[1] - neutralT.translation[1]),
                r(mainT.translation[2] + blendT.translation[2] - neutralT.translation[2])
            ];

            // Rotation: 加算的クォータニオン delta = blend * inverse(neutral)、result = delta * main
            const mainQ    = new THREE.Quaternion(mainT.left_rotation[0],    mainT.left_rotation[1],    mainT.left_rotation[2],    mainT.left_rotation[3]);
            const blendQ   = new THREE.Quaternion(blendT.left_rotation[0],   blendT.left_rotation[1],   blendT.left_rotation[2],   blendT.left_rotation[3]);
            const neutralQ = new THREE.Quaternion(neutralT.left_rotation[0], neutralT.left_rotation[1], neutralT.left_rotation[2], neutralT.left_rotation[3]);
            const deltaQ   = blendQ.clone().multiply(neutralQ.clone().invert());
            const resultQ  = deltaQ.clone().multiply(mainQ);

            // Scale: main * (blend / neutral)
            const scale = [
                r(neutralT.scale[0] !== 0 ? mainT.scale[0] * blendT.scale[0] / neutralT.scale[0] : mainT.scale[0]),
                r(neutralT.scale[1] !== 0 ? mainT.scale[1] * blendT.scale[1] / neutralT.scale[1] : mainT.scale[1]),
                r(neutralT.scale[2] !== 0 ? mainT.scale[2] * blendT.scale[2] / neutralT.scale[2] : mainT.scale[2])
            ];

            return {
                translation,
                left_rotation:  [r(resultQ.x), r(resultQ.y), r(resultQ.z), r(resultQ.w)],
                right_rotation: [0, 0, 0, 1],
                scale
            };
        }

        // ブレンドレイヤーを重ねた実効transformationを取得
        function getEffectiveTrans(transKey, mainFrameIdx, blendFramesByLayer) {
            let trans = frameTransformationsMap[mainFrameIdx]?.[transKey] || null;
            for (let li = 0; li < blendFramesByLayer.length; li++) {
                const bf = blendFramesByLayer[li];
                if (bf === 0) continue;
                const layer   = blendLayers[li];
                const blendT   = layer.frameTransMap[bf]?.[transKey] || null;
                const neutralT = layer.neutralTransMap?.[transKey]   || null;
                trans = blendTransAdditive(trans, blendT, neutralT);
            }
            return trans;
        }

        // 一つのフレームのコンポジットモデルを構築（ブレンド状態考慮）
        function buildCompositeForFrame(mainFrameIdx, blendFramesByLayer) {
            const frame = frames[mainFrameIdx];
            const compositeModels = [];

            if (frame.hand) {
                const genHandModels = (handType, sidePath, shortSidePath) => {
                    const cubes = frame.hand[handType];
                    if (!cubes || cubes.length === 0) return null;
                    const models = [];
                    for (let ci = 0; ci < cubes.length; ci++) {
                        const modelPath = `${baseModelPath}/h/${shortSidePath}/${ci}`;
                        const transKey  = `hand/${sidePath}/${ci}`;
                        const transformation = getEffectiveTrans(transKey, mainFrameIdx, blendFramesByLayer);
                        models.push(makeModelEntry(modelPath, transformation));
                    }
                    return { type: 'minecraft:composite', models };
                };

                const rightWideModel = genHandModels('right_wide', 'right/wide', 'r/w');
                const rightSlimModel = projectSettings.use_slim_wide_switching
                    ? genHandModels('right_slim', 'right/slim', 'r/s') : null;
                if (rightWideModel || rightSlimModel) {
                    if (projectSettings.use_slim_wide_switching && rightSlimModel) {
                        compositeModels.push({
                            type: 'minecraft:range_dispatch', property: 'minecraft:custom_model_data', index: 1,
                            entries: [{ threshold: 1, model: rightSlimModel }],
                            fallback: rightWideModel || rightSlimModel
                        });
                    } else {
                        compositeModels.push(rightWideModel || rightSlimModel);
                    }
                }

                const leftWideModel = genHandModels('left_wide', 'left/wide', 'l/w');
                const leftSlimModel = projectSettings.use_slim_wide_switching
                    ? genHandModels('left_slim', 'left/slim', 'l/s') : null;
                if (leftWideModel || leftSlimModel) {
                    if (projectSettings.use_slim_wide_switching && leftSlimModel) {
                        compositeModels.push({
                            type: 'minecraft:range_dispatch', property: 'minecraft:custom_model_data', index: 1,
                            entries: [{ threshold: 1, model: leftSlimModel }],
                            fallback: leftWideModel || leftSlimModel
                        });
                    } else {
                        compositeModels.push(leftWideModel || leftSlimModel);
                    }
                }
            }

            if (frame.items && frame.items.length > 0) {
                const itemModels = [];
                for (let ci = 0; ci < frame.items.length; ci++) {
                    const modelPath = `${baseModelPath}/${ci}`;
                    const transKey  = `items/${ci}`;
                    const transformation = getEffectiveTrans(transKey, mainFrameIdx, blendFramesByLayer);
                    itemModels.push(makeModelEntry(modelPath, transformation));
                }
                compositeModels.push({ type: 'minecraft:composite', models: itemModels });
            }

            return { type: 'minecraft:composite', models: compositeModels };
        }

        // ブレンドレイヤーをネストしたフレームモデルを再帰的に構築
        function buildFrameModel(mainFrameIdx, layerIdx, blendFramesByLayer) {
            if (layerIdx >= blendLayers.length) {
                return buildCompositeForFrame(mainFrameIdx, blendFramesByLayer);
            }
            const layer = blendLayers[layerIdx];
            const entries = [];
            for (let bf = 1; bf < layer.frameCount; bf++) {
                const nextFrames = [...blendFramesByLayer];
                nextFrames[layerIdx] = bf;
                entries.push({ threshold: bf, model: buildFrameModel(mainFrameIdx, layerIdx + 1, nextFrames) });
            }
            const fallbackFrames = [...blendFramesByLayer];
            fallbackFrames[layerIdx] = 0;
            return {
                type: 'minecraft:range_dispatch',
                property: 'minecraft:custom_model_data',
                index: layer.config.floats_index,
                entries,
                fallback: buildFrameModel(mainFrameIdx, layerIdx + 1, fallbackFrames)
            };
        }

        // ========================================
        // 1人称視点用のentries生成
        // ========================================
        const firstPersonEntries = [];
        const initialBlendFrames = new Array(blendLayers.length).fill(0);

        for (let frameIdx = 0; frameIdx < frames.length; frameIdx++) {
            if (frameIdx % 20 === 0) await delay(0);
            firstPersonEntries.push({
                threshold: frameIdx,
                model: buildFrameModel(frameIdx, 0, initialBlendFrames)
            });
        }

        // ========================================
        // 各display context用のfallbackモデル生成ヘルパー
        // idleFrame0のdisplayDataから各context用のtransformationを再計算
        // ========================================
        function buildFallbackForSlot(displaySlot) {
            const contextModels = [];

            if (idleFrame0 && idleFrame0.items && idleFrame0.items.length > 0) {
                const itemModels = [];
                for (let cubeIdx = 0; cubeIdx < idleFrame0.items.length; cubeIdx++) {
                    const modelPath = `${idleBasePath}/${cubeIdx}`;
                    const transformation = computeTransformationForFrame(idleFrame0.items[cubeIdx].displayData, displaySlot);
                    itemModels.push(makeModelEntry(modelPath, transformation));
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
        let thirdPersonModel;
        if (frames3P && frameTransformationsMap_3P) {
            // frames3Pがある → フレームアニメーション
            const thirdPersonEntries = [];
            for (let frameIdx = 0; frameIdx < frames3P.length; frameIdx++) {
                // UIスレッドをブロックしないよう定期的に yield
                if (frameIdx % 20 === 0) await delay(0);
                const frame = frames3P[frameIdx];
                const compositeModels = [];

                if (frame && frame.items && frame.items.length > 0) {
                    const itemModels = [];
                    for (let cubeIdx = 0; cubeIdx < frame.items.length; cubeIdx++) {
                        const modelPath = `${baseModelPath}/${cubeIdx}`;
                        const transKey = `items/${cubeIdx}`;
                        const transformation = frameTransformationsMap_3P[frameIdx]?.[transKey] || null;
                        itemModels.push(makeModelEntry(modelPath, transformation));
                    }
                    compositeModels.push({
                        type: 'minecraft:composite',
                        models: itemModels
                    });
                }

                thirdPersonEntries.push({
                    threshold: frameIdx,
                    model: {
                        type: 'minecraft:composite',
                        models: compositeModels
                    }
                });
            }
            thirdPersonModel = {
                type: 'minecraft:range_dispatch',
                property: 'minecraft:custom_model_data',
                index: 0,
                entries: thirdPersonEntries
            };
        } else {
            // frames3Pがない → idle frame0の静止画（従来動作）
            thirdPersonModel = buildFallbackForSlot('thirdperson_righthand');
        }

        // 最終的なアイテム定義JSON
        // display_context別にtransformationを分ける
        const itemDefinition = {
            model: {
                type: 'minecraft:select',
                property: 'minecraft:display_context',
                cases: [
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
                    },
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
                ]
            }
        };

        // スワップ時のアニメーション設定（OFFの場合のみ明示的に出力して無効化する）
        if (!projectSettings.hand_animation_on_swap) {
            itemDefinition.hand_animation_on_swap = false;
            itemDefinition.swap_animation_scale = 0;
        }

        return itemDefinition;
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
    function writeJsonFile(filePath, content) {
        const fs = require('fs');
        const path = require('path');

        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        // Minify
        fs.writeFileSync(filePath, JSON.stringify(content));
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

        const totalAnims = animationsToExport.length;
        let animProcessed = 0;
        const baseModelGenerated = new Set(); // ベースモデルの重複生成防止用（全アニメーションで共有）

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

            // filesToWriteをアニメーションごとに初期化
            const filesToWrite = [];

            // アニメーションをベイク
            updatePrepProgress(
                t('export.prep.anim_baking', { name: animName }),
                t('export.prep.anim_count', { current: animProcessed + 1, total: totalAnims }),
                animProgress
            );
            await delay(5);
            const frames = bakeAnimation(animation, projectSettings.fps_constant);
            console.log(`Baked ${frames.length} frames for animation "${animName}"`);

            // ========================================
            // Phase 0: ベースモデルファイルをフレーム0から生成（初回のみ）
            // ========================================
            const frame0 = frames[0];

            if (frame0.hand) {
                const handTypes = [
                    { key: 'right_wide', dir: 'right/wide', short: 'r/w' },
                    { key: 'right_slim', dir: 'right/slim', short: 'r/s' },
                    { key: 'left_wide',  dir: 'left/wide',  short: 'l/w' },
                    { key: 'left_slim',  dir: 'left/slim',  short: 'l/s' }
                ];

                for (const handType of handTypes) {
                    const handCubes = frame0.hand[handType.key];
                    if (handCubes && handCubes.length > 0) {
                        const handDir = path.join(baseModelDir, 'h', ...handType.short.split('/'));
                        let cubeIndex = 0;
                        for (const cubeData of handCubes) {
                            const modelKey = `hand/${handType.dir}/${cubeIndex}`;
                            if (!baseModelGenerated.has(modelKey)) {
                                const baseModel = generateBaseModelJson(cubeData.element, cubeData.displayData, cubeData.cube);
                                filesToWrite.push({
                                    path: path.join(handDir, `${cubeIndex}.json`),
                                    content: baseModel,
                                    name: `h/${handType.short}/${cubeIndex}`
                                });
                                baseModelGenerated.add(modelKey);
                            }
                            cubeIndex++;
                        }
                    }
                }
            }

            if (frame0.items) {
                let cubeIndex = 0;
                for (const cubeData of frame0.items) {
                    const modelKey = `items/${cubeIndex}`;
                    if (!baseModelGenerated.has(modelKey)) {
                        const baseModel = generateBaseModelJson(cubeData.element, cubeData.displayData, cubeData.cube);
                        filesToWrite.push({
                            path: path.join(baseModelDir, `${cubeIndex}.json`),
                            content: baseModel,
                            name: `${cubeIndex}`
                        });
                        baseModelGenerated.add(modelKey);
                    }
                    cubeIndex++;
                }
            }

            // ========================================
            // Phase 1: 全フレームのtransformationデータを計算
            // ========================================
            const frameTransformationsMap = {};  // frameIdx -> { transKey -> transformationObject }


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
                const frameTransformations = {};

                // hand モデルのtransformation計算
                if (frame.hand) {
                    const handTypes = [
                        { key: 'right_wide', dir: 'right/wide' },
                        { key: 'right_slim', dir: 'right/slim' },
                        { key: 'left_wide', dir: 'left/wide' },
                        { key: 'left_slim', dir: 'left/slim' }
                    ];

                    for (const handType of handTypes) {
                        const handCubes = frame.hand[handType.key];
                        if (handCubes && handCubes.length > 0) {
                            let cubeIndex = 0;
                            for (const cubeData of handCubes) {
                                const transKey = `hand/${handType.dir}/${cubeIndex}`;
                                const transformation = computeTransformationForFrame(cubeData.displayData);
                                if (transformation) {
                                    frameTransformations[transKey] = transformation;
                                }
                                cubeIndex++;
                            }
                        }
                    }
                }

                // アイテムモデルのtransformation計算
                if (frame.items) {
                    let cubeIndex = 0;
                    for (const cubeData of frame.items) {
                        const transKey = `items/${cubeIndex}`;
                        const transformation = computeTransformationForFrame(cubeData.displayData);
                        if (transformation) {
                            frameTransformations[transKey] = transformation;
                        }
                        cubeIndex++;
                    }
                }

                frameTransformationsMap[frameIndex] = frameTransformations;
            }

            totalFilesToWrite += filesToWrite.length;
            allFilesToWrite.push(...filesToWrite);

            // ========================================
            // Phase 1.5: アニメーションブレンディングのベイクとtransformation計算
            // ========================================
            const blendConfigs = getBlendAnimationsForMain(animName);
            const blendLayers = [];

            for (const bc of blendConfigs) {
                updatePrepProgress(
                    t('export.prep.blend_baking', { name: animName, blend_id: bc.animation_id }),
                    t('export.prep.anim_count', { current: animProcessed + 1, total: totalAnims }),
                    animProgress
                );
                await delay(5);

                const blendAnim = Animator.animations.find(a => a.name === bc.animation_id);
                if (!blendAnim) {
                    console.warn(`[Blend] Animation "${bc.animation_id}" not found, skipping.`);
                    continue;
                }

                const blendFrames = bakeAnimation(blendAnim, projectSettings.fps_constant);
                console.log(`[Blend] "${bc.animation_id}": ${blendFrames.length} frames`);

                // 各ブレンドフレームのtransformationを計算
                const blendFrameTransMap = {};
                for (let fi = 0; fi < blendFrames.length; fi++) {
                    const bf = blendFrames[fi];
                    const bft = {};

                    if (bf.hand) {
                        const handTypes = [
                            { key: 'right_wide', dir: 'right/wide' },
                            { key: 'right_slim', dir: 'right/slim' },
                            { key: 'left_wide',  dir: 'left/wide'  },
                            { key: 'left_slim',  dir: 'left/slim'  }
                        ];
                        for (const ht of handTypes) {
                            const hcubes = bf.hand[ht.key];
                            if (hcubes && hcubes.length > 0) {
                                let ci = 0;
                                for (const cd of hcubes) {
                                    const tk = `hand/${ht.dir}/${ci}`;
                                    const t = computeTransformationForFrame(cd.displayData);
                                    if (t) bft[tk] = t;
                                    ci++;
                                }
                            }
                        }
                    }

                    if (bf.items) {
                        let ci = 0;
                        for (const cd of bf.items) {
                            const tk = `items/${ci}`;
                            const t = computeTransformationForFrame(cd.displayData);
                            if (t) bft[tk] = t;
                            ci++;
                        }
                    }

                    blendFrameTransMap[fi] = bft;
                }

                blendLayers.push({
                    config: bc,
                    frameCount: blendFrames.length,
                    frameTransMap: blendFrameTransMap,
                    neutralTransMap: blendFrameTransMap[0] || {}
                });
            }

            // ========================================
            // 3人称用ベイク（thirdperson_animationsに含まれる場合のみ）
            // ========================================
            let frames3P = null;
            let frameTransformationsMap_3P = null;

            const thirdpersonAnims = Array.isArray(projectSettings.thirdperson_animations)
                ? projectSettings.thirdperson_animations : [];

            if (thirdpersonAnims.includes(animName)) {
                updatePrepProgress(
                    t('export.prep.tp3_baking', { name: animName }),
                    t('export.prep.anim_count', { current: animProcessed + 1, total: totalAnims }),
                    animProgress
                );
                await delay(5);

                frames3P = bakeAnimation_3P(animation, projectSettings.fps_constant);
                console.log(`Baked ${frames3P.length} frames (3P) for animation "${animName}"`);

                frameTransformationsMap_3P = {};
                for (let frameIndex = 0; frameIndex < frames3P.length; frameIndex++) {
                    const frame3P = frames3P[frameIndex];
                    const frameTransformations3P = {};

                    if (frame3P && frame3P.items) {
                        let cubeIndex = 0;
                        for (const cubeData of frame3P.items) {
                            const transKey = `items/${cubeIndex}`;
                            const transformation = computeTransformationForFrame(
                                cubeData.displayData, 'thirdperson_righthand'
                            );
                            if (transformation) {
                                frameTransformations3P[transKey] = transformation;
                            }
                            cubeIndex++;
                        }
                    }
                    frameTransformationsMap_3P[frameIndex] = frameTransformations3P;
                }
            }

            // アニメーションデータを保存（Phase 3のアイテム定義生成用）
            animationData.push({
                animName,
                frames,
                slots,
                frameTransformationsMap,
                frames3P,
                frameTransformationsMap_3P,
                blendLayers
            });

            console.log(`Prepared ${filesToWrite.length} base model files + ${Object.keys(frameTransformationsMap).length} frame transformations for animation "${animName}"`);
            animIndex++;
            animProcessed++;
        }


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

        // idleアニメーションのフレーム0を取得（fallback用）- ループ外で1回だけベイク
        let idleFrame0 = null;
        {
            console.log('[Phase3] Baking idle frame0...');
            const idleAnimation = Animator.animations.find(a => a.name === 'idle');
            if (idleAnimation) {
                const idleFrames = bakeAnimation(idleAnimation, projectSettings.fps_constant);
                if (idleFrames.length > 0) {
                    idleFrame0 = idleFrames[0];
                }
                console.log(`[Phase3] idle baked: ${idleFrames.length} frames`);
            } else {
                console.log('[Phase3] No idle animation found');
            }
        }
        await delay(10);

        const totalPhase3 = animationData.length;
        let phase3Idx = 0;

        for (const data of animationData) {
            const { animName, frames, slots, frameTransformationsMap, frames3P, frameTransformationsMap_3P, blendLayers } = data;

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
                idleFrame0,
                frameTransformationsMap,
                pathMapping,
                frames3P,
                frameTransformationsMap_3P,
                blendLayers || []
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

        // 完了メッセージをダイアログで表示
        const uniqueWarnings = [...new Set(exportWarnings)];

        // 推奨スケール警告を抽出
        const scaleMatchStr = getCurrentLang() === 'ja' ? '推奨最大スケール' : 'Recommended max scale';
        const scaleRecommendations = uniqueWarnings.filter(w => w.includes(scaleMatchStr));
        const otherWarnings = uniqueWarnings.filter(w => !w.includes(scaleMatchStr));

        // フレーム数サマリーを生成
        const frameSummaryLines = animationData.map(data => {
            const line = t('export.summary.frame_line', { name: data.animName, frames: data.frames.length });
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
                const lbl = bar?.querySelector('label, .form_label')?.textContent?.trim() || 'ヘルプ';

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
                use_slim_wide_switching: {
                    label: t('settings.slim_wide.label'),
                    type: 'checkbox',
                    value: projectSettings.use_slim_wide_switching !== false,
                    description: t('settings.slim_wide.desc')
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
                projectSettings.fps_constant            = formResult.fps_constant;
                projectSettings.hand_animation_on_swap  = formResult.hand_animation_on_swap;
                projectSettings.use_slim_wide_switching = formResult.use_slim_wide_switching;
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
        description: 'Export gun models with frame-based animations for Minecraft 1.21.11+',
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
                description: 'Item model format with frame-based animation export',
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
            settingsAction = new Action('tois_item_settings', {
                name: t('action.settings.name'),
                description: t('action.settings.desc'),
                icon: 'settings',
                click: showSettingsDialog
            });

            // エクスポートアクション
            exportAction = new Action('tois_item_export', {
                name: t('action.export.name'),
                description: t('action.export.desc'),
                icon: 'file_download',
                click: performExport
            });

            // カスタムトップメニューを作成
            // BarMenuコンストラクタは自動的に:
            // 1. MenuBar.menus[id] に登録
            // 2. this.label (DOM要素) を作成
            // 3. クリックイベントを設定
            menu = new BarMenu('tois_item', [settingsAction, exportAction], {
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
            if (exportAction) exportAction.delete();
        }
    });

})();
