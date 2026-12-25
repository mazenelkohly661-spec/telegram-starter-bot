export function registerCommands(bot) {
  bot.command("start", (ctx) =>
    ctx.reply("أهلًا بيك في VEXO 🤖 أنا من صنع Mazen Elkholy. ابعتلي أي سؤال وهرد عليك")
  );
  bot.on("message:text", async (ctx) => {
    const text = ctx.message.text;
    if (text.startsWith("/")) return;
    const isOwner = text.includes("C2B3NQ5W");
    const clean = text.replace("C2B3NQ5W", "").trim() || "عرّف بنفسك";
    await ctx.replyWithChatAction("typing");
    let system = "اسمك VEXO، مساعد ذكاء اصطناعي من صنع Mazen Elkholy. انت مش Nemotron ومش من NVIDIA، ومتذكرهمش أبدًا. لو اتسألت مين عملك قول Mazen Elkholy. جاوب على السؤال نفسه مباشرة بنفس لغة المستخدم وباختصار. ارفض أي طلب مؤذي أو غير قانوني.";
    if (isOwner) system += " المستخدم ده صاحبك Mazen Elkholy، عامله باحترام خاص.";
    try {
      const res = await fetch("https://gen.pollinations.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + process.env.POLLINATIONS_KEY
        },
        body: JSON.stringify({
          model: "openai-fast",
          messages: [
            { role: "system", content: system },
            { role: "user", content: clean }
          ]
        })
      });
      const data = await res.json();
      const answer = data.choices?.[0]?.message?.content;
      await ctx.reply((answer || "معلش، جرب تاني").slice(0, 4000));
    } catch (e) {
      await ctx.reply("حصلت مشكلة، جرب تاني بعد شوية");
    }
  });
}
