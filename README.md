# Blood UI 1.0

Pure Blood + [Blood Web](https://github.com/anomalyco/blood-web) UI widgets layered over [`@pocroianu/ui`](https://github.com/pocroianu/ui) design tokens and component styles. Zero custom JavaScript runtime, zero FFI, `caps: []`.

## Install

1. Install `@pocroianu/ui` and `@pocroianu/blood-ui` from Git, then import `@pocroianu/blood-ui/controls.css` after `@pocroianu/ui/styles.css`.
2. Add `node_modules/@pocroianu/blood-ui/widgets` as a Blood `.Path` dependency named `widgets` in your Blood Web package, pinned to the matching Blood Web revision in [widgets/package.blood](widgets/package.blood).

```blood
Package {
    name: "my_app"
    src: "."
    deps: [
        Dep { name: "widgets", source: .Path { path: "../node_modules/@pocroianu/blood-ui/widgets" } },
        Dep { name: "web", source: .Git { url: "https://github.com/anomalyco/blood-web.git", rev: "e55d96a5e75dc954c0399b0d4ae46aca5ea60e64", path: "pkg/web" } }
    ]
}
```

## Widgets

All widgets live in the `widgets` namespace under [widgets/](widgets/) and compose directly with `web.View<M>` and `web.ui` primitives:

- **Chrome & controls** ([widgets/controls.blood](widgets/controls.blood)): `THEME_KEY`, `theme_value`, `ThemeLabels`, `theme_selector`, `button`, `action_button`, `copy_button`, `badge`, `card`, `empty_state`, `switch_control`.
- **Financial results & receipts** ([widgets/result.blood](widgets/result.blood)): `compare_values`, `change_tone`, `result_tone`, `format_tenths_percent`, `result_panel`, `result_fact`, `result_change`, `stat_card`, `metric_strip`, `meter`, `breakdown_bar`.
- **Sliders & presets** ([widgets/slider.blood](widgets/slider.blood)): `slider_clamp`, `slider_snap`, `slider_progress_css`, `parse_slider_i64`, `slider_chip`, `number_slider`.
- **Navigation & scroll cues** ([widgets/navigation.blood](widgets/navigation.blood)): `segmented`, `tabs`, `segmented_step` (powered by `web.ui.segmented` with roving tabindex and arrow/Home/End navigation), `scroll_table` (`.pui-scroll-cue-x` + sticky first column).
- **Native overlays** ([widgets/overlays.blood](widgets/overlays.blood)): `dialog` (native `<dialog>` via `web.ui.Dialog` with focus trap, Escape, and focus restoration) and `popover` (native `[popover]` via `web.ui.Popover`).

```blood
priv fn choose_theme(value: str) -> Msg { .Theme(value.clone()) }

// Inside a Blood Web view
widgets.theme_selector(mut v, s.theme, widgets.ThemeLabels {}, choose_theme)
widgets.result_panel(
    mut v,
    "Net pay",
    "6.500 lei",
    585i64,
    { v => widgets.action_button(mut v, "pin", "Pin", false, .TogglePin) },
    { v => widgets.result_change(mut v, "+650 lei (+11,1 %)", "vs. standard", "positive", false) },
    { v => widgets.result_fact(mut v, "Gross", "10.000 lei") },
)
```

## CSS layer

[controls.css](controls.css) layers on top of `@pocroianu/ui/styles.css` with Blood Web rules for `.pui-theme-toggle`, `.bui-nav`, `.bui-search`, `.bui-shortcuts`, `.bui-table`, `.bui-copy`, `.bui-segments`, `.bui-tabs`, `.bui-dialog`, and `.bui-popover`.

## Development

With Blood 0.0.30 installed:

```sh
cd widgets
blood test --engine vm
```

Legacy JavaScript/Preact/Wasm-math consumers remain pinned to earlier commit SHAs in Git history (`fea822fa`). Styles come from the MIT-licensed `@pocroianu/ui` project; see [UI-LICENSE](UI-LICENSE).
