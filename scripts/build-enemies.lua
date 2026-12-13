-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究
-- V7 sentinel redesign: armored scout + fixed recoil turret, 192x96, eight poses.
local root=app.params["root"] or "/Users/bytedance/Documents/Personal/Projects/TRAE/mech-duel"
local spr=Sprite(192,96,ColorMode.RGB)
spr.layers[1].name="V7 sentinel mechanisms · Hublot Cheung"
local detail=spr:newLayer();detail.name="Armor, optics, serial markings"
local ink="#101d2c";local dark="#334452";local steel="#708087";local edge="#a8b7b2"
local copper="#b67a66";local light="#ffd49a"
local im
local function col(h) return Color{r=tonumber(h:sub(2,3),16),g=tonumber(h:sub(4,5),16),b=tonumber(h:sub(6,7),16)} end
local function r(c,x,y,w,h)
 for yy=math.floor(y),math.floor(y+h-1) do for xx=math.floor(x),math.floor(x+w-1) do
  if xx>=0 and xx<192 and yy>=0 and yy<96 then im:drawPixel(xx,yy,col(c)) end
 end end
end
local function ln(c,x,y,xx,yy,w)
 local n=math.max(math.abs(xx-x),math.abs(yy-y),1)
 for i=0,n do r(c,x+(xx-x)*i/n,y+(yy-y)*i/n,w or 1,w or 1) end
end
local function plate(x,y,w,h,c)
 r(ink,x+2,y,w-4,h);r(ink,x,y+3,w,h-6)
 r(c or steel,x+2,y+2,w-4,h-5);r(edge,x+4,y+2,w-8,1)
 r(dark,x+w-6,y+4,4,h-7);r(dark,x+2,y+h-5,w-4,3)
 for q=0,math.floor(w*h/55) do r(q%3==0 and edge or ink,x+4+(q*7)%math.max(1,w-9),y+5+(q*11)%math.max(1,h-10),q%2+1,1) end
 r(ink,x+3,y+4,2,2);r(edge,x+3,y+4,1,1)
end
for frame=1,8 do
 if frame>1 then spr:newEmptyFrame() end
 local body=Image(192,96,ColorMode.RGB);local armor=Image(192,96,ColorMode.RGB)
 im=body
 local s=math.floor(math.sin((frame-1)*math.pi/4)*5)
 for leg=0,1 do
  local x=37+leg*17;local foot=x+(leg==0 and s or -s)
  ln(ink,x,57,x-4,75,7);ln(edge,x+2,58,x-2,72,2)
  plate(x-8,69,12,11,dark);ln(steel,x-3,79,foot,87,5)
  plate(foot-5,86,17,7,dark)
 end
 -- Side-mounted power pack with a protected radiator.
 plate(21,28,16,35,dark)
 for y=32,51,4 do r(ink,24,y,9,2) end
 r(copper,24,56,10,3)
 -- Turret outriggers and exposed aiming ring.
 for side=-1,1,2 do
  ln(ink,145+side*12,62,145+side*27,87,9)
  ln(steel,145+side*12,62,145+side*27,87,4)
  plate(136+side*27,85,24,8,dark)
 end
 plate(123,67,45,12,dark);r(edge,128,70,35,2)
 im=armor
 -- Scout: a hooded eye, angled neck guard, asymmetric shoulder and arm gun.
 plate(33,30,31,28)
 plate(34,18,26,17,dark)
 r(ink,48,23,19,9);r(copper,49,24,16,6);r(light,53,25,12,2)
 plate(27,32,15,17,copper);plate(59,34,17,16)
 plate(63,50,13,13,dark)
 plate(72,48,17,7,dark);r(edge,74,49,13,1)
 r(ink,87,47,6,9);r(light,89,49,2,2)
 plate(38,58,20,9,dark)
 r(copper,37,37,6,14);r(edge,47,39,10,2)
 r(ink,47,45,10,5);r(copper,48,46,3,3)
 ln(steel,28,35,25,13,2);r(light,24,11,4,2)
 -- Turret: two recoil barrels, sloped shield, compact optical mast.
 local recoil=(frame==5 or frame==6) and -4 or 0
 plate(120,43,44,23,dark);plate(128,28,35,26)
 plate(117,32,17,27,copper)
 for y=37,52,4 do r(ink,120,y,9,2) end
 plate(151+recoil,35,32,10,dark);r(edge,154+recoil,37,26,1)
 plate(155+recoil,46,28,7,dark)
 r(ink,182+recoil,34,7,12);r(copper,183+recoil,36,4,3)
 plate(134,16,18,12,dark);r(light,138,19,14,3)
 ln(steel,125,32,119,14,2);r(light,118,12,4,2)
 r(copper,144,55,13,3)
 if frame==5 then r(light,188,33,4,20);r(edge,190,29,2,28) end
 spr:newCel(spr.layers[1],frame,body,Point(0,0))
 spr:newCel(detail,frame,armor,Point(0,0))
 spr.frames[frame].duration=.09
end
local tag=spr:newTag(1,8);tag.name="Patrol and recoil"
spr:saveAs(root.."/assets/characters/sentinels.aseprite")
local out=io.open(root.."/src/enemy-frames.js","w")
out:write("/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */\nglobalThis.MechEnemyFrames=[")
for frame=1,8 do
 if frame>1 then out:write(",") end
 local flat=Image(192,96,ColorMode.RGB);flat:drawSprite(spr,frame,Point(0,0))
 out:write("[");local first=true
 for y=0,95 do for x=0,191 do
  local p=flat:getPixel(x,y)
  if app.pixelColor.rgbaA(p)>0 then
   if not first then out:write(",") end;first=false
   out:write(string.format('[%d,%d,"#%02x%02x%02x"]',x,y,app.pixelColor.rgbaR(p),app.pixelColor.rgbaG(p),app.pixelColor.rgbaB(p)))
  end
 end end
 out:write("]")
end
out:write("];\n");out:close()
app.command.ExportSpriteSheet{ui=false,type=SpriteSheetType.ROWS,columns=4,textureFilename=root.."/docs/sentinels-sheet.png"}
print("V7 sentinels: 8 poses, 192x96, 2 editable layers, offline export complete")
