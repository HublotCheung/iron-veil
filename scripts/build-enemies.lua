-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究
-- Run through Aseprite MCP. Procedural pixel construction and offline data export.
local root = app.params["root"] or app.fs.currentPath
local spr = Sprite(128, 72, ColorMode.RGB)
spr.layers[1].name = "Original enemies · Hublot Cheung"
local ink = Color{r=20,g=30,b=33}
local dark = Color{r=43,g=59,b=61}
local steel = Color{r=88,g=111,b=112}
local edge = Color{r=162,g=183,b=170}
local rust = Color{r=161,g=99,b=65}
local light = Color{r=255,g=194,b=112}
local cyan = Color{r=150,g=224,b=209}
local function rect(im,col,x,y,w,h)
  for yy=y,y+h-1 do for xx=x,x+w-1 do
    if xx>=0 and xx<128 and yy>=0 and yy<72 then im:drawPixel(xx,yy,col) end
  end end
end
local function plate(im,x,y,w,h)
  rect(im,ink,x,y,w,h)
  rect(im,dark,x+1,y+1,w-2,h-2)
  rect(im,steel,x+2,y+2,w-4,h-5)
  rect(im,edge,x+2,y+2,w-4,1)
  for q=0,math.floor(w/5)-1 do rect(im,ink,x+3+q*5,y+h-4,2,2) end
end
for n=1,8 do
  if n>1 then spr:newEmptyFrame() end
  local im=Image(128,72,ColorMode.RGB)
  local stride=math.floor(math.sin((n-1)*math.pi/4)*4)
  -- Scout: angular chest, narrow red optic, articulated digitigrade legs.
  plate(im,20,19,23,23)
  plate(im,25,9,21,15)
  rect(im,ink,38,13,13,8); rect(im,light,39,15,10,3)
  rect(im,rust,21,24,7,10); rect(im,edge,32,25,8,2)
  plate(im,14,24,8,15); plate(im,43,28,12,9)
  rect(im,ink,52,29,11,5); rect(im,steel,53,30,9,2)
  for leg=0,1 do
    local x=24+leg*11
    local step=leg==0 and stride or -stride
    plate(im,x,40,8,12)
    plate(im,x+step,50,7,10)
    rect(im,ink,x+step-1,60,13,6); rect(im,edge,x+step,61,10,2)
  end
  rect(im,ink,17,4,2,17); rect(im,cyan,16,3,4,2)
  -- Gunner: wide outrigger feet, heat vanes and a recoiling twin barrel.
  local recoil = (n==5 or n==6) and 3 or 0
  plate(im,79,48,29,13)
  for _,x in ipairs({72,106}) do
    plate(im,x,49,10,15); rect(im,ink,x-3,64,15,5)
    rect(im,rust,x,65,10,2)
  end
  plate(im,79,30,31,19)
  plate(im,82-recoil,20,26,18)
  rect(im,rust,83-recoil,22,8,12)
  for y=24,32,3 do rect(im,ink,96-recoil,y,9,1) end
  plate(im,108-recoil,24,18,7)
  rect(im,ink,111-recoil,33,15,4); rect(im,edge,112-recoil,33,13,1)
  rect(im,ink,89,12,13,9); rect(im,light,91,14,9,3)
  rect(im,ink,75,25,3,21); rect(im,cyan,74,23,5,3)
  if n==5 then
    rect(im,light,124,22,4,11); rect(im,edge,126,20,2,15)
  end
  spr:newCel(spr.layers[1],n,im,Point(0,0))
  spr.frames[n].duration=0.09
end
spr:saveAs(root.."/assets/characters/sentinels.aseprite")
local out=io.open(root.."/src/enemy-frames.js","w")
out:write("/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */\n")
out:write("globalThis.MechEnemyFrames=[\n")
for n=1,8 do
  if n>1 then out:write(",\n") end
  out:write("[")
  local im=spr.cels[n].image
  local first=true
  for y=0,71 do for x=0,127 do
    local p=im:getPixel(x,y)
    if app.pixelColor.rgbaA(p)>0 then
      if not first then out:write(",") end; first=false
      out:write(string.format('[%d,%d,"#%02x%02x%02x"]',x,y,app.pixelColor.rgbaR(p),app.pixelColor.rgbaG(p),app.pixelColor.rgbaB(p)))
    end
  end end
  out:write("]")
end
out:write("\n];\n"); out:close()
app.command.ExportSpriteSheet{ui=false,type=SpriteSheetType.HORIZONTAL,textureFilename=root.."/docs/sentinels-sheet.png"}
print("Saved 8 frames, 128x72; scout + gunner; exported offline pixel data")
