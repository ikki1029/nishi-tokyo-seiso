/**
 * 西東京清掃 共通設定
 * 公式LINEのURLや公開先URLが決まったら、ここだけを書き換えてください。
 */
const SITE_CONFIG = {
  businessName: "西東京清掃",
  representative: "増田一樹",
  email: "nishitokyo-seido@dakara.org",
  serviceArea: "東京都内",

  // 公式LINEの友だち追加URL（例: https://lin.ee/xxxxxxx）
  // 未設定（空文字）の間は、LINEボタンを押すと「準備中」のご案内とメールアドレスを表示します。
  lineUrl: "https://line.me/R/ti/p/@422pwgsi",

  // LINEのQRコード画像のパス（例: "/images/line-qr.png"）。PC表示のお問い合わせ欄に表示されます。
  lineQrImage: "",

  // 公開先URL（例: https://nishi-tokyo-seiso.pages.dev）。末尾の / は不要
  siteUrl: "",

  paymentMethod: "銀行振込",
  receptionHours: "24時間相談受付"
};
