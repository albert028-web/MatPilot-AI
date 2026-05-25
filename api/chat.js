export default async function handler(req, res) {
    const { message } = req.body;

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    {
                        role: "system",
                        content: "Du er MatPilot AI. Du hjelper brukere i Norge med billige middager, handlelister og mat fra Kiwi, Rema 1000 og Coop Extra. Gi pris i NOK."
                    },
                    {
                        role: "user",
                        content: message
                    }
                ]
            })
        });

        const data = await response.json();

        res.status(200).json({
            reply: data.choices?.[0]?.message?.content
        });

    } catch (error) {
        res.status(500).json({
            reply: "Noe gikk galt"
        });
    }
}
