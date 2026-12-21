gdjs.Main_95PuzleCode = {};
gdjs.Main_95PuzleCode.localVariables = [];
gdjs.Main_95PuzleCode.idToCallbackMap = new Map();
gdjs.Main_95PuzleCode.GDButton_9595Level1Objects1= [];
gdjs.Main_95PuzleCode.GDButton_9595Level1Objects2= [];
gdjs.Main_95PuzleCode.GDButton_9595Level2Objects1= [];
gdjs.Main_95PuzleCode.GDButton_9595Level2Objects2= [];
gdjs.Main_95PuzleCode.GDButton_9595Level3Objects1= [];
gdjs.Main_95PuzleCode.GDButton_9595Level3Objects2= [];
gdjs.Main_95PuzleCode.GDButton_9595Level4Objects1= [];
gdjs.Main_95PuzleCode.GDButton_9595Level4Objects2= [];
gdjs.Main_95PuzleCode.GDBackgroundObjects1= [];
gdjs.Main_95PuzleCode.GDBackgroundObjects2= [];
gdjs.Main_95PuzleCode.GDNewSprite2Objects1= [];
gdjs.Main_95PuzleCode.GDNewSprite2Objects2= [];
gdjs.Main_95PuzleCode.GDNewSprite3Objects1= [];
gdjs.Main_95PuzleCode.GDNewSprite3Objects2= [];
gdjs.Main_95PuzleCode.GDNewSprite4Objects1= [];
gdjs.Main_95PuzleCode.GDNewSprite4Objects2= [];
gdjs.Main_95PuzleCode.GDFadeInObjects1= [];
gdjs.Main_95PuzleCode.GDFadeInObjects2= [];


gdjs.Main_95PuzleCode.mapOfGDgdjs_9546Main_959595PuzleCode_9546GDFadeInObjects1Objects = Hashtable.newFrom({"FadeIn": gdjs.Main_95PuzleCode.GDFadeInObjects1});
gdjs.Main_95PuzleCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.Main_95PuzleCode.GDFadeInObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Main_95PuzleCode.mapOfGDgdjs_9546Main_959595PuzleCode_9546GDFadeInObjects1Objects, 0, 0, "Layer");
}
{for(var i = 0, len = gdjs.Main_95PuzleCode.GDFadeInObjects1.length ;i < len;++i) {
    gdjs.Main_95PuzleCode.GDFadeInObjects1[i].getBehavior("Resizable").setWidth(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene));
}
}
{for(var i = 0, len = gdjs.Main_95PuzleCode.GDFadeInObjects1.length ;i < len;++i) {
    gdjs.Main_95PuzleCode.GDFadeInObjects1[i].getBehavior("Resizable").setHeight(gdjs.evtTools.window.getGameResolutionHeight(runtimeScene));
}
}
{for(var i = 0, len = gdjs.Main_95PuzleCode.GDFadeInObjects1.length ;i < len;++i) {
    gdjs.Main_95PuzleCode.GDFadeInObjects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeIn", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1.5, true);
}
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "assets/Main_Menu_Sound.ogg", true, 50, 1);
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "assets/pages.ogg", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Main_95PuzleCode.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95PuzleCode.GDNewSprite4Objects1.length;i<l;++i) {
    if ( gdjs.Main_95PuzleCode.GDNewSprite4Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95PuzleCode.GDNewSprite4Objects1[k] = gdjs.Main_95PuzleCode.GDNewSprite4Objects1[i];
        ++k;
    }
}
gdjs.Main_95PuzleCode.GDNewSprite4Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Menu", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_Level1"), gdjs.Main_95PuzleCode.GDButton_9595Level1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95PuzleCode.GDButton_9595Level1Objects1.length;i<l;++i) {
    if ( gdjs.Main_95PuzleCode.GDButton_9595Level1Objects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95PuzleCode.GDButton_9595Level1Objects1[k] = gdjs.Main_95PuzleCode.GDButton_9595Level1Objects1[i];
        ++k;
    }
}
gdjs.Main_95PuzleCode.GDButton_9595Level1Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Puzle2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_Level2"), gdjs.Main_95PuzleCode.GDButton_9595Level2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95PuzleCode.GDButton_9595Level2Objects1.length;i<l;++i) {
    if ( gdjs.Main_95PuzleCode.GDButton_9595Level2Objects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95PuzleCode.GDButton_9595Level2Objects1[k] = gdjs.Main_95PuzleCode.GDButton_9595Level2Objects1[i];
        ++k;
    }
}
gdjs.Main_95PuzleCode.GDButton_9595Level2Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Puzle3", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_Level3"), gdjs.Main_95PuzleCode.GDButton_9595Level3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95PuzleCode.GDButton_9595Level3Objects1.length;i<l;++i) {
    if ( gdjs.Main_95PuzleCode.GDButton_9595Level3Objects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95PuzleCode.GDButton_9595Level3Objects1[k] = gdjs.Main_95PuzleCode.GDButton_9595Level3Objects1[i];
        ++k;
    }
}
gdjs.Main_95PuzleCode.GDButton_9595Level3Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Puzle4", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_Level4"), gdjs.Main_95PuzleCode.GDButton_9595Level4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95PuzleCode.GDButton_9595Level4Objects1.length;i<l;++i) {
    if ( gdjs.Main_95PuzleCode.GDButton_9595Level4Objects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95PuzleCode.GDButton_9595Level4Objects1[k] = gdjs.Main_95PuzleCode.GDButton_9595Level4Objects1[i];
        ++k;
    }
}
gdjs.Main_95PuzleCode.GDButton_9595Level4Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Puzle1", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Background"), gdjs.Main_95PuzleCode.GDBackgroundObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Main_95PuzleCode.GDBackgroundObjects1.length === 0 ) ? 0 :gdjs.Main_95PuzleCode.GDBackgroundObjects1[0].getAABBCenterX()), "", 1);
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Main_95PuzleCode.GDBackgroundObjects1.length === 0 ) ? 0 :gdjs.Main_95PuzleCode.GDBackgroundObjects1[0].getAABBCenterX()), "Layer", 1);
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Main_95PuzleCode.GDBackgroundObjects1.length === 0 ) ? 0 :gdjs.Main_95PuzleCode.GDBackgroundObjects1[0].getAABBCenterX()), "GUI", 1);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Main_95PuzleCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Main_95PuzleCode.GDButton_9595Level1Objects1.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level1Objects2.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level2Objects1.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level2Objects2.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level3Objects1.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level3Objects2.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level4Objects1.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level4Objects2.length = 0;
gdjs.Main_95PuzleCode.GDBackgroundObjects1.length = 0;
gdjs.Main_95PuzleCode.GDBackgroundObjects2.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite2Objects1.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite2Objects2.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite3Objects1.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite3Objects2.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite4Objects1.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite4Objects2.length = 0;
gdjs.Main_95PuzleCode.GDFadeInObjects1.length = 0;
gdjs.Main_95PuzleCode.GDFadeInObjects2.length = 0;

gdjs.Main_95PuzleCode.eventsList0(runtimeScene);
gdjs.Main_95PuzleCode.GDButton_9595Level1Objects1.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level1Objects2.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level2Objects1.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level2Objects2.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level3Objects1.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level3Objects2.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level4Objects1.length = 0;
gdjs.Main_95PuzleCode.GDButton_9595Level4Objects2.length = 0;
gdjs.Main_95PuzleCode.GDBackgroundObjects1.length = 0;
gdjs.Main_95PuzleCode.GDBackgroundObjects2.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite2Objects1.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite2Objects2.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite3Objects1.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite3Objects2.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite4Objects1.length = 0;
gdjs.Main_95PuzleCode.GDNewSprite4Objects2.length = 0;
gdjs.Main_95PuzleCode.GDFadeInObjects1.length = 0;
gdjs.Main_95PuzleCode.GDFadeInObjects2.length = 0;


return;

}

gdjs['Main_95PuzleCode'] = gdjs.Main_95PuzleCode;
