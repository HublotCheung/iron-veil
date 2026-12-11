-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究
-- Aseprite authoring: six native-pixel frames, brightest on contact, directional decay.
local root = IRON_VEIL_ROOT or app.params["root"]
assert(root, "Set --script-param root=<project path>")
local spr = Sprite(48, 48, ColorMode.RGB)
spr.layers[1].name = "Impact · © 2026 Hublot Cheung"
local colors = {
  app.pixelColor.rgba(255, 245, 215, 255),
  app.pixelColor.rgba(239, 202, 127, 255),
  app.pixelColor.rgba(197, 132, 78, 255),
  app.pixelColor.rgba(114, 105, 75, 255)
}
for frame = 1, 6 do
  if frame > 1 then spr:newEmptyFrame() end
  spr.frames[frame].duration = frame < 3 and .025 or .035
  local image = Image(48, 48, ColorMode.RGB)
  local core = math.max(1, 9 - frame * 2)
  for y = 0, 47 do
    for x = 0, 47 do
      local dx, dy = x - 20, y - 24
      local diamond = math.abs(dx) + math.abs(dy) * 1.5
      local ray = (math.abs(dy) <= 1 and dx > -core * 1.4 and dx < 25 - frame * 2) or
        (math.abs(dx) <= 1 and math.abs(dy) < 20 - frame * 2)
      if frame < 4 and (diamond < core or ray) then
        image:drawPixel(x, y, colors[diamond < core * .6 and 1 or 2])
      end
      for i = 0, 7 do
        local angle = (i - 3.5) * .29
        local distance = 6 + frame * (2 + i % 3)
        local sx, sy = math.floor(20 + math.cos(angle) * distance), math.floor(24 + math.sin(angle) * distance)
        local length = frame < 3 and 3 or 2
        if x >= sx and x <= sx + length and y == sy then
          image:drawPixel(x, y, colors[math.min(4, 1 + math.floor(frame / 2))])
        end
      end
    end
  end
  spr:newCel(spr.layers[1], frame, image, Point(0, 0))
end
local tag = spr:newTag(1, 6)
tag.name = "contact"
spr:saveAs(root .. "/assets/fx/impact.aseprite")
print("Created 6 impact frames at 48x48, 190ms; " .. spr.filename)
