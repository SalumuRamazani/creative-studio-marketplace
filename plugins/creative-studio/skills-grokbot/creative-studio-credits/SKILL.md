---
name: creative-studio-credits
description: "Answer questions about Creative Studio credits, balance, account, saved card, cost of a generation, credit packs and pricing, estimate a planned job before spending credits, or handle an out-of-credits message."
---

# Credits and pricing

## Facts

- New accounts receive 100 free credits: enough for a first image (Nano Banana 3, 12 credits) and a 4-second Gemini Omni Flash video (52 credits, `duration` 4).
- Credits are prepaid and never expire.
- Credit packs (from the live catalog): $10 for 1,000 credits; $50 for 5,250; $100 for 11,000; $250 for 28,750; $500 for 62,500; $1,500 for 195,000. Larger packs give more credits per dollar.
- What $10 buys at current prices: about 83 Nano Banana 3 images (12 credits each), about 71 GPT Image 2.6 images (14 credits each) or about 15 five-second Gemini Omni Flash videos (65 credits each). Any pack also unlocks the flagship video models.
- Current prices and packs: https://creativesagents.com/pricing

## Tools

- `get_credits_balance` reads the balance and can estimate a model operation. When its result includes `choices`, they list the image and video options the current balance can pay for; offer only those.
- `manage_account` gives a read-only account overview: signed-in email, balance, whether flagship models are unlocked, recent generations and credit changes, credits bought so far, the saved card's brand and last four digits if there is one (information only), and a personal `credits_page_url`. It does not start a checkout.
- `list_models` shows credit prices by model and resolution; `get_model_params` gives one model's price.
- `get_credits_link` and `purchase_credits` return the balance, the packs, a personal `credits_page_url` (`https://creativesagents.com/credits/<token>`: no sign-in, valid for 24 hours, and the user can switch packs there) and `checkout_url` (Whop's hosted checkout) as a fallback. Neither one takes a payment.

No tool can charge a saved card. The user always pays in their own browser, on Whop's checkout or on their credits page. Never complete a payment for the user, and never press a pay button for them.

## Steps

1. For "how many credits do I have", call `get_credits_balance` and report the number. If the result includes `first_run`, the user has not made anything yet: follow its `assistant_instruction`, so they leave with a next step and not only a number. For questions about the account, past purchases, recent charges or the saved card, call `manage_account`.
2. For "how much will this cost", look up the model price and estimate with `get_credits_balance`. For multi-step jobs add up each step (frames, clips per second, speech per characters, assembly, captions).
3. Whenever credits run out (an out-of-credits error, or a balance too low for the request), say how many credits are needed and what $10 buys, and always share the buy-credits link: the personal `credits_page_url` from the error or balance result, else its `checkout_url`, or call `get_credits_link` if there is neither. If a cheaper option still fits the remaining balance, offer it as well.
4. Explain how to pay. Pressing **Buy** on the credits card in chat opens Whop's secure checkout for the chosen pack (Apple Pay, Google Pay or card) with no Creative Studio login. If a checkout cannot be made, it opens their personal credits page instead. After paying, the user lands back on their personal credits page, still without signing in, which shows "Payment received" and then the credits added. Once they say they have paid, run the same request again.
5. If a card is on file (`manage_account` shows it, and the `get_credits_link` reply may mention it), say they can top up in one click on their credits page. Share the `credits_page_url`: they open it, pick a pack and press the button that names their card, such as **Pay $10 with Visa •••• 1234**. This works only on that page, not in the chat.
6. If a flagship model is locked, say it unlocks with any credit pack and how far $10 goes on that model (the error says so), share the same link, and offer the starter models listed in the error, if any.
7. Suggest saving credits: draft with cheaper or faster models and lower resolutions, approve stills before animating, and reuse saved assets.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Cursor / Grok Bot:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat. In Grok Bot, sign in from the in-chat **Connect** card, or open **Connect apps**, select Creative Studio and choose **Authenticate**.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
