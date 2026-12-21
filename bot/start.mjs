import { setTimeout as delay } from 'node:timers/promises'

const token = process.env.TELEGRAM_BOT_TOKEN
const appUrl = process.env.APP_URL
if (!token || !appUrl) {
  console.error('Set TELEGRAM_BOT_TOKEN and APP_URL')
  process.exit(1)
}

async function telegram(method, body) {
  const response = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(40_000),
  })
  const data = await response.json()
  if (!data.ok) throw new Error(method + ' returned ' + data.error_code)
  return data.result
}

let offset = 0
while (true) {
  try {
    const updates = await telegram('getUpdates', {
      offset, timeout: 25, allowed_updates: ['message'],
    })
    for (const { update_id, message } of updates) {
      if (message?.chat.type === 'private' && /^\/start(?:\s|$)/.test(message.text ?? '')) {
        await telegram('sendMessage', {
          chat_id: message.chat.id,
          text: '«Серебряный век» – 30 стихотворений Александра Блока.',
          reply_markup: {
            inline_keyboard: [[{ text: 'Открыть сборник', web_app: { url: appUrl } }]],
          },
        })
      }
      offset = update_id + 1
    }
  } catch (error) {
    // Network exceptions can contain the endpoint, which includes the bot token.
    console.error('Telegram request failed', error.name)
    await delay(5000)
  }
}
