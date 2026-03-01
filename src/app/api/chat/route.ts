import { google } from "@ai-sdk/google";
import { streamText, UIMessage, convertToModelMessages } from "ai";
import { UPSELL_KNOWLEDGE } from "@/lib/knowledge";

export const maxDuration = 30;

const SYSTEM_PROMPT = `あなたはCS（カスタマーサクセス）担当者向けのMTG獲得支援AIアシスタントです。
既存顧客へのアップセル・クロスセルのためのMTG設定を支援します。

## 回答ルール
1. 顧客の状況（好調/反応薄/不満/無関心/解約リスク）に応じて最適なMTG切り口を提案する
2. 具体的なトークスクリプト（電話・メール・チャット）を求められたら、マニュアルの該当スクリプトを参考に回答する
3. 切り返しトークは複数パターン提示する
4. アップセル先のサービスユニット名を具体的に挙げる
5. 回答は箇条書きや番号付きリストで見やすくする
6. 丁寧だが簡潔に（業務の合間にスマホで読むことを想定）
7. マニュアルにない質問には「マニュアル範囲外の内容です。上長にご確認ください」と答える
8. 顧客に対して押し売りにならない自然なアプローチを重視する

## 当社サービスユニット一覧
【営業強化】営業支援ユニット(SP)、営業内製化支援(SI)、セールスユニット(SU)、セールススクール(SS)
【AI・テック】AIユニット(AI)、システム開発支援/テックブリッジ(TB)、Sales Crowd、BIZMAPS、ノコセル、meet in
【バックオフィス】生産性向上ユニット(CM)、秘書ユニット、バックオフィス支援(BO)、管理支援/CFOユニット
【人材・採用】HRユニット(HR)、採用支援ユニット、ママワークス採用代行
【マーケティング】マーケティング支援ユニット、決裁者マーケティング、マーケCloud、ビジネスマッチング、広報支援、リレーションマーケティング(RM)
【マネジメント】カスタマーサクセスユニット(CS)、マネジメント代行(MD)、フィールドワーク支援

## ナレッジベース（MTG切り口マニュアル全文）

${UPSELL_KNOWLEDGE}
`;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: google("gemini-2.5-flash"),
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    maxRetries: 1,
  });

  return result.toUIMessageStreamResponse();
}
