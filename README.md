# Shinobi Legends — browser 3D starter

This is the first playable foundation for the original ninja-world game. It currently includes:
- A small 3D village, academy building, training yard, trees and lanterns
- A third-person player character
- Keyboard movement, running and jumping
- Drag-to-look camera
- Mobile joystick and jump button
- Basic NPC villagers with simple wandering motion
- Health, chakra and stamina HUD

## Run it on a computer

1. Install Node.js (LTS) from https://nodejs.org/
2. Extract this ZIP.
3. Open a terminal in the extracted `shinobi-legends` folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local address Vite prints (usually http://localhost:5173).

## Put it online for free with GitHub Pages

GitHub Pages is best for static builds. After testing locally:

1. Create a GitHub repository and upload these project files.
2. In the project terminal run `npm run build`.
3. The generated `dist` folder is the website build. For the easiest deployment, use Cloudflare Pages or Netlify and connect the GitHub repository; set build command to `npm run build` and output directory to `dist`.

## Next development milestones

1. Add interaction prompts and NPC dialogue.
2. Add training actions and a real combat loop.
3. Add save data and character progression.
4. Add survival systems, weather and equipment.
5. Add village missions, rogue status and the Bingo Book.
6. Add jutsu, summons, factions and multiplayer.

The game uses original placeholder visuals and names. It is not affiliated with any existing anime franchise.
