import {initializeApp} from "firebase-admin/app";
import {getFirestore} from "firebase-admin/firestore";
import {setGlobalOptions} from "firebase-functions";
import {defineSecret, defineString} from "firebase-functions/params";
import {onRequest} from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";

initializeApp();
setGlobalOptions({maxInstances: 10, region: "europe-west1"});

const telegramBotToken = defineSecret("TELEGRAM_BOT_TOKEN");
const telegramWebhookSecret = defineSecret("TELEGRAM_WEBHOOK_SECRET");
const appUrl = defineString("APP_URL", {default: "https://example.com"});

type TelegramUpdate = {
  message?: {
    text?: string;
    chat: {id: number};
    from?: {id: number; first_name?: string};
  };
};

async function sendTelegramMessage(
  token: string,
  chatId: number,
  text: string,
  replyMarkup?: Record<string, unknown>,
) {
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      reply_markup: replyMarkup,
    }),
  });

  if (!response.ok) {
    throw new Error(`Telegram sendMessage failed with ${response.status}`);
  }
}

async function findLinkedUser(chatId: number) {
  const snapshot = await getFirestore()
    .collection("users")
    .where("telegram_chat_id", "==", chatId)
    .limit(1)
    .get();

  return snapshot.empty ? null : snapshot.docs[0];
}

/**
 * Telegram is a companion interface. Payments, voucher provisioning and
 * balance calculations continue to use the same trusted Firebase records as
 * the web application.
 */
export const telegramWebhook = onRequest(
  {secrets: [telegramBotToken, telegramWebhookSecret], cors: false},
  async (request, response) => {
    if (request.method !== "POST") {
      response.status(405).send("Method not allowed");
      return;
    }

    const suppliedSecret = request.header("x-telegram-bot-api-secret-token");
    if (!suppliedSecret || suppliedSecret !== telegramWebhookSecret.value()) {
      response.status(401).send("Unauthorized");
      return;
    }

    const update = request.body as TelegramUpdate;
    const message = update.message;
    if (!message?.chat?.id || !message.text) {
      response.status(200).send("Ignored");
      return;
    }

    const chatId = message.chat.id;
    const command = message.text.trim().split(/\s+/)[0].toLowerCase();
    const token = telegramBotToken.value();
    const baseUrl = appUrl.value().replace(/\/$/, "");

    try {
      if (command === "/start" || command === "/help") {
        await sendTelegramMessage(
          token,
          chatId,
          "Welcome to <b>Showball's Edge</b>.\n\nUse this bot to buy WiFi vouchers, check your linked account and contact support.",
          {
            inline_keyboard: [
              [{text: "Buy WiFi voucher", url: `${baseUrl}/edgelinks/voucher`}],
              [{text: "Open my dashboard", url: `${baseUrl}/dashboard`}],
              [{text: "Contact support", url: `${baseUrl}/help`}],
            ],
          },
        );
      } else if (command === "/voucher" || command === "/buy") {
        await sendTelegramMessage(
          token,
          chatId,
          "Choose a plan and complete payment securely on Showball's Edge.",
          {inline_keyboard: [[{text: "Choose a voucher", url: `${baseUrl}/edgelinks/voucher`}]]},
        );
      } else if (command === "/balance") {
        const userDoc = await findLinkedUser(chatId);
        if (!userDoc) {
          await sendTelegramMessage(
            token,
            chatId,
            "This Telegram account is not linked yet. Open your account settings to connect it.",
            {inline_keyboard: [[{text: "Open account settings", url: `${baseUrl}/settings`}]]},
          );
        } else {
          const user = userDoc.data();
          const usage = user.dataUsage ?? user.data_usage ?? {};
          const used = Number(usage.usedGB ?? usage.used ?? 0);
          const limit = Number(usage.limitGB ?? usage.limit ?? 0);
          const balance = limit > 0 ? Math.max(limit - used, 0) : null;
          const balanceText = balance === null ?
            "Your current plan does not expose a data balance." :
            `Your estimated remaining data is <b>${balance.toFixed(2)} GB</b>.`;
          await sendTelegramMessage(token, chatId, `${balanceText}\n\nOpen your dashboard for full account details.`);
        }
      } else if (command === "/support") {
        await sendTelegramMessage(
          token,
          chatId,
          "Tell us what you need through the support page and the team will follow up.",
          {inline_keyboard: [[{text: "Get support", url: `${baseUrl}/help`}]]},
        );
      } else {
        await sendTelegramMessage(token, chatId, "Available commands: /voucher, /balance, /support and /help");
      }

      response.status(200).send("OK");
    } catch (error) {
      logger.error("Telegram webhook failed", error);
      response.status(500).send("Internal error");
    }
  },
);
