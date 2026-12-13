-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究
-- Aseprite production source. Five original silhouettes, twelve articulated poses.
local root = app.params["root"] or "/Users/bytedance/Documents/Personal/Projects/TRAE/mech-duel"
local spr = Sprite(800,176,ColorMode.RGB)
spr.layers[1].name = "01 · mechanics · Hublot Cheung"
local armor = spr:newLayer(); armor.name = "02 · armor and weapons"
local marks = spr:newLayer(); marks.name = "03 · optics and insignia"
local layers = {spr.layers[1],armor,marks}
local keys={"kestrel","hound","wraith","seraph","boreal"}
local palettes={
 {"#273a43","#536b6b","#91a393","#d3d8ba","#c77e60","#b6f4df"},
 {"#372f34","#695050","#b37d64","#e2b08a","#6e9393","#ffdca0"},
 {"#272e43","#454b69","#87879f","#c7bccc","#568e95","#ccece0"},
 {"#303c47","#6d7d83","#b4b6a4","#ede0b7","#bf7154","#e5fcdf"},
 {"#233b46","#426372","#819c9d","#c7d8c9","#a07156","#aff3f1"}}
local ox, im, p
local function color(hex)
 return Color{r=tonumber(hex:sub(2,3),16),g=tonumber(hex:sub(4,5),16),b=tonumber(hex:sub(6,7),16),a=255}
end
local function r(col,x,y,w,h)
 for yy=math.floor(y),math.floor(y+h-1) do for xx=math.floor(x),math.floor(x+w-1) do
  if xx>=0 and xx<160 and yy>=0 and yy<176 then im:drawPixel(ox+xx,yy,color(col)) end
 end end
end
local function line(col,x,y,xx,yy,w)
 local steps=math.max(math.abs(xx-x),math.abs(yy-y),1)
 for i=0,steps do r(col,x+(xx-x)*i/steps,y+(yy-y)*i/steps,w or 1,w or 1) end
end
local function poly(col,pts)
 for y=0,175 do
  local cross={}
  for i=1,#pts do
   local a,b=pts[i],pts[i%#pts+1]
   if (a[2]<=y and b[2]>y) or (b[2]<=y and a[2]>y) then
    table.insert(cross,a[1]+(y-a[2])*(b[1]-a[1])/(b[2]-a[2]))
   end
  end
  table.sort(cross)
  for i=1,#cross-1,2 do r(col,math.ceil(cross[i]),y,math.floor(cross[i+1])-math.ceil(cross[i])+1,1) end
 end
end
local function plate(x,y,w,h,col)
 poly("#101e2b",{{x+4,y},{x+w-4,y},{x+w,y+4},{x+w,y+h-3},{x+w-3,y+h},{x,y+h},{x,y+5}})
 poly(col or p[3],{{x+5,y+2},{x+w-4,y+2},{x+w-2,y+5},{x+w-2,y+h-4},{x+2,y+h-2},{x+2,y+5}})
 line(p[4],x+5,y+2,x+w-5,y+2)
 poly(p[2],{{x+w-8,y+5},{x+w-3,y+5},{x+w-3,y+h-4},{x+4,y+h-3},{x+4,y+h-7}})
 for q=0,math.floor(w*h/75) do
  local xx=x+4+(q*13+7)%math.max(1,w-9); local yy=y+5+(q*7+3)%math.max(1,h-9)
  r(q%3==0 and p[4] or p[1],xx,yy,q%3+1,1)
 end
 r("#13232e",x+4,y+5,2,2); r(p[4],x+4,y+5,1,1)
 r("#13232e",x+w-6,y+h-6,2,2)
end
local function joint(x,y,s)
 r("#0f1b29",x-s,y-s,s*2,s*2)
 r(p[2],x-s+2,y-s+2,s*2-4,s*2-4)
 r(p[4],x-1,y-2,2,3)
end
for frame=1,12 do
 if frame>1 then spr:newEmptyFrame() end
 local images={Image(800,176,ColorMode.RGB),Image(800,176,ColorMode.RGB),Image(800,176,ColorMode.RGB)}
 for model=1,5 do
  ox=(model-1)*160; p=palettes[model]
  local stride=frame<=8 and math.floor(math.sin((frame-1)*math.pi/4)*9) or 0
  local bob=frame<=8 and math.floor(math.abs(math.sin((frame-1)*math.pi/4))*2) or 0
  local atk=frame==10 and 18 or frame==9 and -9 or frame==11 and 7 or 0
  im=images[1]
  if model==2 then
   -- Broad tracked assault chassis: exposed rollers, opposing tread links.
   poly("#0d1b28",{{25,133},{108,133},{128,146},{116,168},{30,168},{16,153}})
   for wheel=0,5 do
    joint(34+wheel*14,151,9); joint(34+wheel*14,151,4)
   end
   for j=0,13 do
    local x=22+j*7
    r(p[2],x,137+(j%2),5,3); r(p[3],x,165,5,2)
   end
  elseif model==3 then
   -- Levitating reactor; five conductive tails, no humanoid feet.
   for j=0,4 do
    local x=55+j*9; local bend=math.sin(frame*.6+j)*7
    line(p[2],x,115,x+bend,141,3)
    line(p[3],x+bend,141,x+bend-6,157+j%3*4,2)
    r(p[6],x+bend-6,157+j%3*4,2,3)
   end
  else
   -- Separate hips, knees, pistons and feet produce eight actual walk poses.
   for leg=0,1 do
    local hip=65+leg*20; local foot=hip+(leg==0 and stride or -stride)
    local knee=hip+(leg==0 and -8 or 7)
    joint(hip,104,7)
    line(p[1],hip,106,knee,130,10); line(p[4],hip+3,111,knee+3,132,2)
    joint(knee,131,6); line(p[2],knee,134,foot,158,7)
    line(p[4],knee+4,133,foot+4,153,2)
    plate(foot-8,157,model==5 and 28 or 23,12,p[2])
    plate(knee-7,122,16,17)
    plate(hip-7,107,15,15,p[2])
   end
  end
  im=images[2]
  if model==1 then
   -- Kestrel: narrow avian cuirass, high antenna, torn copper scarf and saber.
   poly(p[5],{{64,51+bob},{40,54},{17,77},{37,72},{27,83},{54,70},{74,58}})
   line(p[4],47,53,28,69)
   plate(43,67+bob,17,35,p[2]); r(p[6],45,92+bob,3,7)
   plate(61,63+bob,34,36)
   poly(p[2],{{64,72+bob},{86,80+bob},{78,94+bob},{65,87+bob}})
   plate(70,42+bob,24,23)
   poly(p[3],{{74,44+bob},{86,37+bob},{94,45+bob},{102,50+bob},{94,60+bob},{73,60+bob}})
   line(p[4],78,37,78,17,2); r(p[5],78,18,3,8)
   plate(48,59+bob,20,22); plate(87,63+bob,20,20)
   joint(98,91+bob,6); plate(97+atk/2,88+bob,17,23,p[2])
   if frame==9 then
    line("#102432",106,98,69,28,7); line(p[4],105,95,70,28,3)
   else
    poly("#152737",{{106+atk,96},{116+atk,96},{143,132},{149,157},{134,141}})
    line(p[6],113+atk,100,147,151,2)
   end
   plate(65,98+bob,24,13,p[2])
  elseif model==2 then
   plate(37,97+bob,72,40,p[2]); plate(49,78+bob,53,32)
   plate(40,59+bob,32,30,p[5])
   for yy=0,2 do for xx=0,2 do
    r("#16202b",45+xx*8,64+yy*7,5,5); r(p[4],46+xx*8,64+yy*7,2,1)
   end end
   plate(84,58+bob,24,29)
   local recoil=frame==10 and -8 or 0
   plate(96+recoil,73+bob,51,13,p[2]); r(p[4],104+recoil,75+bob,41,2)
   plate(141+recoil,70+bob,14,19,p[1])
   plate(70,47+bob,20,24,p[2]); r(p[6],74,55+bob,15,3)
   plate(26,105,27,31,p[5]); plate(97,110,25,25)
   for j=0,5 do r(p[1],56+j*6,114,3,12) end
   line(p[3],42,62,42,30,2); r(p[6],41,28,4,3)
  elseif model==3 then
   -- Wraith: offset crescent manipulators surrounding an open luminous reactor.
   for side=-1,1,2 do
    local x=78+side*38
    poly("#111e30",{{x,43},{x+side*15,64},{x+side*20,100},{x,125},{x+side*8,99},{x-side*5,70}})
    line(p[3],x,46,x+side*12,70,3); line(p[4],x+side*12,70,x+side*15,97,2)
    plate(x-8,75+bob,16,25,p[2])
   end
   plate(59,60+bob,37,43,p[2])
   poly(p[3],{{61,67+bob},{78,56+bob},{94,67+bob},{94,91+bob},{78,109+bob},{61,91+bob}})
   poly("#142936",{{67,72+bob},{78,66+bob},{88,72+bob},{88,88+bob},{78,98+bob},{67,88+bob}})
   poly(p[6],{{73,76+bob},{78,71+bob},{83,76+bob},{83,87+bob},{78,94+bob},{73,87+bob}})
   plate(69,36+bob,21,21,p[2]); r(p[6],71,46+bob,15,2)
   line(p[3],72,36,62,25,2); line(p[3],87,36,96,25,2)
   for j=0,3 do r(p[6],56+j*14,119+math.sin(frame+j)*3,3,2) end
  elseif model==4 then
   -- Seraph: six asymmetric articulated feather radiators and a long precision lance.
   for side=-1,1,2 do for feather=0,2 do
    local x=74+side*17; local tip=x+side*(25+feather*7)
    local yy=39+feather*18
    poly("#14232e",{{x,79},{tip,yy},{tip+side*6,yy-17},{x+side*7,91}})
    line(p[3],x,79,tip,yy,4); line(p[4],x,77,tip+side*3,yy-8,1)
    r(p[5],tip,yy,3,7)
   end end
   plate(62,66+bob,30,34); plate(68,42+bob,22,23)
   poly(p[3],{{69,42+bob},{80,32+bob},{84,47+bob},{97,53+bob},{80,59+bob},{69,55+bob}})
   plate(51,74+bob,14,26,p[2]); plate(89,74+bob,15,27)
   joint(105,100,5)
   line("#142333",111,41,111,159,6); line(p[4],111,45,111,155,2)
   poly(p[6],{{108,49},{111,15},{116,41},{113,57}})
   plate(98,97,26,11,p[2]); r(p[5],117,102,13,3)
   plate(68,99+bob,18,13,p[2])
  else
   -- Boreal: broad refrigerated shoulders, compressor stack, asymmetric blast door.
   plate(48,59+bob,55,47,p[2]); plate(58,65+bob,34,31)
   for j=0,3 do plate(33+j*6,44+bob,5,24,p[2]); r(p[6],34+j*6,45+bob,2,4) end
   plate(30,65+bob,30,25); plate(87,62+bob,28,26)
   plate(64,43+bob,24,21,p[2]); r(p[6],68,53+bob,16,3)
   plate(40,94+bob,18,28,p[2])
   local sx=frame==12 and 88 or 97
   plate(sx,81+bob,38,63)
   plate(sx+5,87+bob,28,22,p[2])
   r(p[5],sx+5,113+bob,27,6)
   for j=0,3 do line(p[1],sx+6+j*7,114+bob,sx+3+j*7,118+bob,2) end
   r(p[6],sx+8,92+bob,18,3)
   plate(60,99+bob,29,17,p[2])
   for j=0,2 do r(p[1],68+j*7,76+bob,3,13) end
  end
  im=images[3]
  -- Optics, squad ID and two-pixel service markings remain on a separate layer.
  if model~=2 and model~=3 and model~=5 then r(p[6],79,52+bob,13,2) end
  r(p[4],68,70+bob,4,1); r(p[4],68,73+bob,2,1)
  for j=0,model-1 do r(p[5],61+j*3,94+bob,1,4) end
 end
 for layer=1,3 do spr:newCel(layers[layer],frame,images[layer],Point(0,0)) end
 spr.frames[frame].duration=0.09
end
local walk=spr:newTag(1,8); walk.name="walk"
local attack=spr:newTag(9,11); attack.name="windup-active-recover"
local guard=spr:newTag(12,12); guard.name="guard"
spr:saveAs(root.."/assets/characters/frames-v7.aseprite")
local out=io.open(root.."/src/frame-atlas.js","w")
out:write("/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */\n")
out:write('globalThis.MechFrameAtlas={width:800,height:176,cell:160,frames:[')
for frame=1,12 do
 if frame>1 then out:write(",") end
 local flat=Image(800,176,ColorMode.RGB); flat:drawSprite(spr,frame,Point(0,0))
 out:write("["); local first=true
 for y=0,175 do
  local x=0
  while x<800 do
   local pixel=flat:getPixel(x,y); local length=1
   while x+length<800 and flat:getPixel(x+length,y)==pixel do length=length+1 end
   if app.pixelColor.rgbaA(pixel)>0 then
    if not first then out:write(",") end; first=false
    out:write(string.format('[%d,%d,%d,"#%02x%02x%02x"]',x,y,length,app.pixelColor.rgbaR(pixel),app.pixelColor.rgbaG(pixel),app.pixelColor.rgbaB(pixel)))
   end
   x=x+length
  end
 end
 out:write("]")
end
out:write("]};\n"); out:close()
app.command.ExportSpriteSheet{ui=false,type=SpriteSheetType.ROWS,columns=3,textureFilename=root.."/docs/frames-v7-sheet.png"}
print("V7: five original frames × twelve poses; 800×176; three editable layers; RLE exported")
