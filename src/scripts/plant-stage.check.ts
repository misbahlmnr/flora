import { stageFrames, stageHeight } from "./plant-stage.ts";

function assert(condition: unknown, message: string) {
  if (!condition) throw new Error(message);
}

const desktop = stageFrames(5, 0, 1200);
assert(desktop.length === 5, "five frames");
assert(desktop[0]?.role === "featured", "first card is featured");
assert(desktop[0]?.width === 272, "desktop featured width");
assert(desktop[1]?.role === "thumb", "second card is a thumb");
assert(
  (desktop[1]?.left ?? 0) > (desktop[0]?.width ?? 0),
  "thumb sits to the right",
);
const last = desktop[4];
assert(
  !!last && last.left + last.width <= 1200,
  "thumbs stay inside the stage",
);
assert(stageFrames(5, 4, 1200)[4]?.role === "featured", "active index wraps");
assert(stageHeight(400) === 330, "mobile stage height");
assert(stageHeight(1200) === 295, "desktop stage height");

const mobile = stageFrames(5, 0, 400);
assert(mobile[0]?.role === "featured", "mobile active card is featured");
assert(mobile[0]?.width === 230, "mobile featured stays large on the left");
assert(
  (mobile[1]?.left ?? 0) > (mobile[0]?.width ?? 0),
  "mobile thumb sits to the right",
);
assert(
  (mobile[0]?.top ?? 0) + (mobile[0]?.imageTop ?? 0) >= 0,
  "mobile photo stays below the heading",
);
assert(
  (mobile[1]?.top ?? 0) + (mobile[1]?.imageTop ?? 0) >= 0,
  "thumb photo stays in the stage",
);
assert(
  (mobile[1]?.left ?? 0) + (mobile[1]?.width ?? 0) <= 400,
  "first thumb fits",
);
