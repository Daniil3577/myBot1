require("dotenv").config();
const {
  Bot,
  GrammyError,
  HttpError,
  Keyboard,
  InlineKeyboard,
} = require("grammy");
const { hydrate } = require("@grammyjs/hydrate");

const bot = new Bot(process.env.BOT_API_KEY);
bot.use(hydrate());

bot.api.setMyCommands([
  { command: "start", description: "запуск бота" },
  { command: "menu", description: "Получить меню" },
]);

bot.command("start", async (ctx) => {
  await ctx.react("💘");
  await ctx.reply(
    "Привет, как дела\\! Тг\\-канал: [ это ссылка](https://www.kufar.by/item/1040102562?block_name=allBelarus&r_block=all&r_page=1&rank=45&searchId=d6ea0243-e48a-43ea-9b9b-d98d4ef435a3&total_rank=50)",
    {
      parse_mode: "MarkdownV2",
      disable_web_page_preview: true,
    }
  );
});

const menuKeyboard = new InlineKeyboard()
  .text("Узнать статус заказа", "order-status")
  .text("Обратиться в поддержку", "support");
const backKeyboard = new InlineKeyboard().text("<Назад в меню", "back");

bot.command("menu", async (ctx) => {
  await ctx.reply("Выберите пункт меню", {
    reply_markup: menuKeyboard,
  });
});

bot.callbackQuery("order-status", async (ctx) => {
  await ctx.callbackQuery.message.editText("Статус заказа: в пути", {
    reply_markup: backKeyboard,
  });
  await ctx.answerCallbackQuery();
});

bot.callbackQuery("support", async (ctx) => {
  await ctx.callbackQuery.message.editText("Напишите ваш запрос", {
    reply_markup: backKeyboard,
  });
  await ctx.answerCallbackQuery();
});

bot.callbackQuery("back", async (ctx) => {
  await ctx.callbackQuery.message.editText("Выберите пункт меню", {
    reply_markup: menuKeyboard,
  });
  await ctx.answerCallbackQuery();
});

// bot.command("mood", async (ctx) => {
//   // const moodKeyboard = new Keyboard()
//   //   .text("Хорошо")
//   //   .row()
//   //   .text("Норм")
//   //   .row()
//   //   .text("Плохо")
//   //   .resized();

//   const moodLabels = ["Хорошо", "Норм", "Плохо"];
//   const rows = moodLabels.map((label) => {
//     return [Keyboard.text(label)];
//   });
//   const moodKeyboard2 = Keyboard.from(rows).resized();

//   await ctx.reply("Как настроение?", {
//     reply_markup: moodKeyboard2,
//   });
// });

// bot.command("share", async (ctx) => {
//   const shareKeyboard = new Keyboard()
//     .requestLocation("Геолокация")
//     .requestContact("контакт")
//     .requestPoll("Запросить опрос")
//     // .placeholder("Иди нахуй!")
//     .resized();

//   await ctx.reply("Чем желаешь поделиться?", { reply_markup: shareKeyboard });
// });

// bot.command("inline_keyboard", async (ctx) => {
//   // const inlineKeyboard = new InlineKeyboard()
//   //   .text("1", "btn-1")
//   //   .row()
//   //   .text("2", "btn-2")
//   //   .row()
//   //   .text("3", "btn-3");
//   const inlineKeyboard2 = new InlineKeyboard().url(
//     "Перейти по:",
//     "https://www.youtube.com/watch?v=q-AFR0D7Vuw"
//   );

//   await ctx.reply("Нажми кнопку", { reply_markup: inlineKeyboard2 });
// });

// bot.callbackQuery(/btn-[1-3]/, async (ctx) => {
//   await ctx.answerCallbackQuery("Пожалуйста, подождите...");
//   await ctx.reply(`Ты нажал кнопку: ${ctx.callbackQuery.data}`);
// });
// // bot.on("callback_query:data", async (ctx) => {
// //   await ctx.answerCallbackQuery("Пожалуйста, подождите...");
// //   await ctx.reply(`Ты нажал кнопку: ${ctx.callbackQuery.data}`);
// // });

// bot.on(":contact", async (ctx) => {
//   await ctx.reply("Спасибо за контакт");
// });

// bot.hears("Хорошо", async (ctx) => {
//   await ctx.reply("Клёво!");
// });

bot.catch((err) => {
  const ctx = err.ctx;
  console.error(`Error while handling update ${ctx.update.update_id}:`);
  const e = err.error;

  if (e instanceof GrammyError) {
    console.error("Error in request:", e.description);
  } else if (e instanceof HttpError) {
    console.error("Could not contact Telegram:", e);
  } else {
    console.error("Unknown errorr:", e);
  }
});

bot.start();
