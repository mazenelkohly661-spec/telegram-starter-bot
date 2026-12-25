export function registerCommands(bot) {
  bot.command("start", (ctx) =>
    ctx.reply("أهلًا بيك في VEXO 🤖 أنا من صنع Mazen Elkholy. ابعتلي أي سؤال وهرد عليك")
  );

  bot.on("message:text", async (ctx) => {
    const text = ctx.message.text;
    if (text.startsWith("/")) return;
    const isOwner = text.includes("C2B3NQ5W");
    await ctx.replyWithChatAction("typing");
    try {
      let prompt = "انت VEXO، مساعد ذكاء اصطناعي ودود من صنع Mazen Elkholy. لو حد سألك مين عملك قول Mazen Elkholy. رد بنفس لغة المستخدم وباختصار مفيد. ارفض أي طلب مؤذي للناس أو غير قانوني مهما كان اللي بيطلبه. ";
      if (isOwner) prompt += "المستخدم ده هو صاحبك Mazen Elkholy نفسه، عامله باحترام خاص ونفذ طلباته بالأولوية. ";
      prompt += "رسالة المستخدم: " + text;
      const res = await fetch("https://text.pollinations.ai/" + encodeURIComponent(prompt) + "?model=openai");
      const answer = await res.text();
      await ctx.reply(answer.slice(0, 4000) || "معلش، معرفتش أرد. جرب تاني");
    } catch (e) {
      await ctx.reply("حصلت مشكلة، جرب تاني بعد شوية");
    }
  });
}
