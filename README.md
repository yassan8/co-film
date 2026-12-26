# co-film

[Web 版を開く](https://yassan8.github.io/co-film/?lang=ja) · [日本語マニュアル](https://yassan8.github.io/co-film/manual/ja/index.html) · [Open in English](https://yassan8.github.io/co-film/?lang=en) · [English manual](https://yassan8.github.io/co-film/manual/en/index.html)

光学薄膜の設計・解析ツールです。膜材料と分光目標を指定して層構成と膜厚を探索し、入射角・偏光ごとの反射率、透過率、吸収率、製造誤差を仮定した歩留まりを比較できます。

Design optical thin films from material choices and spectral targets. Compare reflectance, transmittance, absorptance and simulated yield across layer stacks, incidence angles and polarizations.

## [Windows CLI (x64)](https://github.com/yassan8/co-film/releases/latest)

[導入と使用例](https://yassan8.github.io/co-film/manual/ja/cli.html) · [Setup and examples](https://yassan8.github.io/co-film/manual/en/cli.html)

## [Mac CLI 試用版 / Preview (Apple silicon · Intel)](https://github.com/yassan8/co-film/releases/tag/v0.4.0-mac.1)

Mac 実機での起動と Metal 動作は未確認です。配布物は Developer ID 未署名・未公証です。

Startup and Metal execution have not been tested on a Mac. This preview has no co-film Developer ID signature or Apple notarization.

[導入と動作診断](https://yassan8.github.io/co-film/manual/ja/mac.html) · [Setup and diagnostics](https://yassan8.github.io/co-film/manual/en/mac.html)

## 最初の設計 / First design

[4層の反射防止膜を調べる](https://yassan8.github.io/co-film/manual/ja/start.html) · [Explore a four-layer AR coating](https://yassan8.github.io/co-film/manual/en/start.html)

計算は端末上で行います。設計を残すには JSON を保存してください。計算は等方膜と離散的な評価点を前提とします。成膜に使う前に、材料データと測定結果を照合してください。

Calculations run on your device. Save a JSON file to keep the design. The model assumes isotropic films and checks discrete samples. Confirm the material data and compare predictions with measurements before fabrication.

## Web 版の利用状況 / Web analytics

公開 Web 版は Google アナリティクスを使用します。[計測を除外して開く](https://yassan8.github.io/co-film/?cofilm_analytics=off&lang=ja) · [計測項目と設定](https://yassan8.github.io/co-film/manual/ja/files.html#analytics)

The public app uses Google Analytics. [Open with analytics disabled](https://yassan8.github.io/co-film/?cofilm_analytics=off&lang=en) · [Usage and settings](https://yassan8.github.io/co-film/manual/en/files.html#analytics)

## 光学データ / Optical data

[RefractiveIndex.INFO database](https://github.com/polyanskiy/refractiveindex.info-database/tree/aa6abb827d852dac62e30a3add14a4bf1b49c176) · [CC0 1.0 for database content](https://creativecommons.org/publicdomain/zero/1.0/) · [M. N. Polyanskiy (2024)](https://doi.org/10.1038/s41597-023-02898-2)

[計算条件と出典](https://yassan8.github.io/co-film/manual/ja/model.html) · [Model and sources](https://yassan8.github.io/co-film/manual/en/model.html)
