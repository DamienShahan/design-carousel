# Outfit Carousel Design Brief

Help someone answer an everyday question: “I’m wearing a blue sweatshirt over a white collared shirt. Which trousers, belt and shoes go with them?” The first audience is people who want help coordinating everyday menswear. They should be able to explore by sight, keep the pieces they care about and check a combination using familiar clothing names.

## The first visit

Open on a complete outfit in stacked horizontal carousels. A starting look could be a white collared shirt under a navy sweatshirt, stone chinos, a brown belt and brown loafers. Give each piece its own row so the shirt and sweatshirt can be changed or locked independently. The belt is optional.

Start with every row unlocked and suggestions drawn from a shared collection of outfit ideas. A visitor can swipe the trousers a few times to see the outfit change before entering anything they own.

## Swiping and locking

- **Swipe** to change the piece in one unlocked row. Every other selection stays in place.

- **Lock** a piece to keep it in the outfit. Keep every current piece visible, update the match symbols, and filter the alternatives in each unlocked row to those that work with every locked piece.

- **Lock another piece** to narrow the suggestions further. A user can lock a weak match if they want to keep wearing it.

- **Unlock** a piece to make its row browsable again. Reassess the current pieces and restore alternatives that qualify under the remaining locks.

## Match feedback

Use a short label and a distinct symbol alongside each color. Show an overall verdict for the outfit on screen. Once a piece is locked, show feedback on the affected rows so the user can see where a change would help.

- **Green ✓ Good match.** The pieces work well together in color and style.

- **Yellow ~ Possible match.** The combination can work, though a difference such as how dressy the pieces feel is noticeable.

- **Red ! Weak match.** The pieces are difficult to coordinate. The user can keep them or try a swap.

Keep the lock icon and the match symbol distinct. If two locked pieces clash, keep both locks and mark both rows as weak. If a row runs out of matching alternatives, keep its current piece visible and offer a way forward, such as “No other belts match these pieces. Skip the belt or unlock a piece to see more.”

## Adding clothes someone owns

Let the user add one or more pieces directly from the outfit. They can type “my light blue striped shirt” or supply a photo. For a photo, an AI model can suggest a short description. Show the garment type, color and any recognizable pattern in everyday words so the user can correct the description before choosing **Use and lock**.

Someone who enters their own shirt and shoes can immediately browse trousers that work with both. Someone who enters a whole outfit can use the same symbols to check it. Offer **Save to My Closet** as an optional action so a wardrobe can grow one piece at a time.

## Example for a design walkthrough

With grey joggers on screen, the user locks a white collared shirt and then brown loafers. In this example the joggers are a weak match with the loafers. The joggers stay exactly where they were and their row shows a red exclamation mark. The user can now see which piece to revisit.

The user swipes just the trousers row to stone chinos. Its symbol turns green. The shirt and loafers stay locked, and the sweatshirt and belt stay where the user left them. A first-time visitor should be able to tell what caused the red symbol, which action resolved it and which pieces they have chosen to keep.

## Release scope

**First version.** Start with a complete outfit, provide suggestions from the shared collection, support independent swiping and locking, and give visual match feedback. Include a way to add personal pieces. Text entry is the simplest starting point. Photo-assisted entry and optional closet saving are candidates for the first release.

**Version 2.** Add a short AI-written explanation of why an outfit works or which change might improve it. Add **My Closet only** as a browsing mode using the same carousels and lock behavior, with suggestions drawn exclusively from the user’s saved pieces.

**Decisions for the implementation discussion.** Define how color and style determine a match, whether yellow alternatives qualify under a lock, and whether photo-assisted entry and closet saving ship with the first release.
