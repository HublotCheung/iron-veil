-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究
-- Export editable Aseprite frames to plain JS pixel runs: no image/network/file:// loader.
local root = IRON_VEIL_ROOT or app.params["root"]
assert(root, "Set --script-param root=<project path>")
local spr = app.activeSprite or app.open(root .. "/assets/fx/impact.aseprite")
assert(spr and #spr.frames == 6 and spr.width == 48 and spr.height == 48, "Unexpected impact asset")
local file = assert(io.open(root .. "/src/impact-frames.js", "w"))
file:write("/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */\n")
file:write("// Generated from assets/fx/impact.aseprite by scripts/export-impact.lua.\n")
file:write("globalThis.MechImpactFrames = [\n")
local total = 0
for index, frame in ipairs(spr.frames) do
  local cel = spr.layers[1]:cel(frame)
  file:write("{duration:" .. frame.duration .. ",pixels:[")
  local first = true
  for y = 0, cel.image.height - 1 do
    for x = 0, cel.image.width - 1 do
      local color = cel.image:getPixel(x, y)
      if app.pixelColor.rgbaA(color) > 0 then
        if not first then file:write(",") end
        first = false
        file:write(string.format('[%d,%d,"#%02x%02x%02x"]', x + cel.position.x, y + cel.position.y,
          app.pixelColor.rgbaR(color), app.pixelColor.rgbaG(color), app.pixelColor.rgbaB(color)))
        total = total + 1
      end
    end
  end
  file:write("]}" .. (index < #spr.frames and "," or "") .. "\n")
end
file:write("];\n")
file:close()
print("Exported " .. #spr.frames .. " frames / " .. total .. " native pixels to src/impact-frames.js")
