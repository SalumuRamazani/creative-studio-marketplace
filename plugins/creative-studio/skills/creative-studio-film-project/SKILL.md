---
name: creative-studio-film-project
description: "Plan and build a multi-shot film, story, explainer or ad with Creative Studio: a film project with brief, script, cast of Characters, shot list, storyboards, clips, narration and a final assembled cut. Use for videos made of several planned scenes."
---

# Film projects

**Result:** a film project that keeps the script, cast, shots and final cut together, with a preview link.

## Steps

1. **Brief.** Story or message, audience, length, format, style, and any Characters or brand theme.
2. **Start** with `create_film_project` (brief, cast, optional theme, target length). `list_film_projects` finds earlier projects; `get_film_project` loads one.
3. **Script and shots.** Write the logline, script and shot list. Save them with `update_film_project`. Share the plan and a cost estimate, and get the go-ahead before generating clips.
4. **Storyboards.** Make a still for each shot with `generate_image`, using the cast Characters and theme for consistency. Save storyboard links to shots with `shot_patches`.
5. **Clips.** Animate approved storyboards with `generate_video`, poll `check_job`, and save clip links to the shots.
6. **Narration.** Record with `generate_speech` and save it to the project.
7. **Assemble** with `assemble_film`, optionally with the narration track. Poll `check_job`.
8. **Finish.** Add captions with `add_subtitles`, music with `merge_media`, or resize with `scale_video`.
9. **Deliver** the final cut and the preview link.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect: in Claude, open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account. In Claude Code they run `/mcp` and authenticate `creative-studio`. Then they ask again. Do not use other tools in its place, and do not describe a result that was not generated.
