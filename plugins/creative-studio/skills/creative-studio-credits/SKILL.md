---
name: creative-studio-credits
description: "Answer questions about Creative Studio credits, balance, cost of a generation, credit packs and pricing, estimate a planned job before spending credits, or handle an out-of-credits message."
---

# Credits and pricing

## Facts

- New accounts receive 100 free credits.
- Credits are prepaid and never expire.
- Credit packs (from the live catalog): $10 for 1,000 credits; $50 for 5,250; $100 for 11,000; $250 for 28,750; $500 for 62,500; $1,500 for 195,000. Larger packs give more credits per dollar.
- Current prices and packs: https://creativesagents.com/pricing

## Tools

- `get_credits_balance` reads the balance and can estimate a model operation.
- `list_models` shows credit prices by model and resolution; `get_model_params` gives one model's price.
- `get_credits_link` and `purchase_credits` return a checkout link that the user opens and completes in their own browser. Never complete a purchase for the user.

## Steps

1. For "how many credits do I have", call `get_credits_balance` and report the number.
2. For "how much will this cost", look up the model price and estimate with `get_credits_balance`. For multi-step jobs add up each step (frames, clips per second, speech per characters, assembly, captions).
3. If the balance is too low, say how many credits are needed and offer a checkout link only if the user wants one.
4. Suggest saving credits: draft with cheaper or faster models and lower resolutions, approve stills before animating, and reuse saved assets.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect: in Claude, open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account. In Claude Code they run `/mcp` and authenticate `creative-studio`. Then they ask again. Do not use other tools in its place, and do not describe a result that was not generated.
