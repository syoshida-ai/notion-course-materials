// 資料リストのデータ。回を追加するときはここに1件足す（並び順は画面側で日付順にする）。
// published: false の回は「これからの予定」に日付とテーマだけ出す。
window.SESSIONS = [
  {
    no: 1, date: "2026-10-30", title: "Notionの始め方", sub: "初期設定から「自分のホーム」づくりまで",
    banner: "assets/banners/notion01.jpg", published: true,
    items: [
      { kind: "投影資料", label: "第1回 投影資料（スライド103枚）", url: "decks/01/", note: "→キーまたはクリックで進みます" },
      { kind: "手順書", label: "自分のホームを作る手順書", url: "https://digirise.notion.site/Notion-1-3f21fda80e768107bb73e320082171aa", note: "5ステップ・スクショつき（約15分）" },
      { kind: "宿題", label: "自分のホームを作る", note: "締め切りは第2回 11/12（木）20:00まで。できたらDiscordでシェア" },
      { kind: "特典", label: "ブロック図鑑とショートカット", url: "https://digirise.notion.site/Notion-1-3f21fda80e76815fa4abe732584b9e83", note: "「/」で出せるブロック10個を、機能と活用事例で" },
    ],
  },
  {
    no: 2, date: "2026-11-12", title: "ページを使いこなす", sub: "ブロックを整えて、ボタンで議事録の型を出す",
    banner: "assets/banners/notion02.jpg", published: true,
    items: [
      { kind: "投影資料", label: "第2回 投影資料（スライド103枚）", url: "decks/02/", note: "→キーまたはクリックで進みます" },
      { kind: "宿題", label: "①議事録のボタンを作って1回使う ②応用編：自分の好きな定型文をボタンで呼び出す仕組みを1つ作る", note: "締め切りは第3回 11/26（木）20:00まで。スクショをDiscordでシェア" },
      { kind: "特典", label: "ページを飾る・便利にする無料ツール集", url: "https://digirise.notion.site/4161fda80e76819b88add0ce87a2310a", note: "無料テンプレート・アイコン・ウィジェット・拡張機能" },
    ],
  },
  {
    no: 3, date: "2026-11-26", title: "はじめてのデータベース", sub: "会議ごとに議事録をまとめるデータベース",
    banner: "assets/banners/notion03.jpg", published: true,
    items: [
      { kind: "投影資料", label: "第3回 投影資料（スライド119枚・操作動画つき）", url: "decks/03/", note: "→キーで進みます。動画はクリックで再生、右上で速度と拡大" },
      { kind: "特典", label: "プロパティの説明書と使用例（全23種類）", url: "https://digirise.notion.site/Notion-3-4241fda80e768198aa7ef0ced0260900", note: "スクショ・動画つき。完成形の議事録データベースの見本も" },
      { kind: "宿題", label: "今日の議事録データベースを完成させ、テンプレート機能で自分用のテンプレートを1つ作る", note: "締め切りは第4回 12/10（木）20:00まで。スクショをDiscordの「第3回」スレッドへ" },
    ],
  },
  {
    no: 4, date: "2026-12-10", title: "ビューで見せ方を変える", sub: "タスクと議事録を1ページで見渡すハブ",
    banner: "assets/banners/notion04.jpg", published: true,
    items: [
      { kind: "投影資料", label: "第4回 投影資料（スライド65枚・完成形の動画・ビューの説明書つき）", url: "decks/04/", note: "スマホで開き、PCでNotionを操作しながら見てください。動画はクリックで再生" },
      { kind: "特典", label: "データベースのビューの教科書", url: "https://digirise.notion.site/Notion-4-4321fda80e7681d3ad7ecd33dcc6ef23", note: "全種類のビューと、フィルター・並べ替え・グループ・条件付きカラーをスクショつきで。見本のデータベースつき" },
    ],
  },
  { no: 5, date: "2026-12-17", title: "データベースをつなげる", published: false },
  { no: 6, date: "2027-01-07", title: "自分だけのワークスペースを設計する", published: false },
];
