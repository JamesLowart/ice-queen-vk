gdjs.Main_95MenuCode = {};
gdjs.Main_95MenuCode.localVariables = [];
gdjs.Main_95MenuCode.idToCallbackMap = new Map();
gdjs.Main_95MenuCode.GDBackgroundObjects1= [];
gdjs.Main_95MenuCode.GDBackgroundObjects2= [];
gdjs.Main_95MenuCode.GDMain_9595Menu_9595BoardObjects1= [];
gdjs.Main_95MenuCode.GDMain_9595Menu_9595BoardObjects2= [];
gdjs.Main_95MenuCode.GDNewSpriteObjects1= [];
gdjs.Main_95MenuCode.GDNewSpriteObjects2= [];
gdjs.Main_95MenuCode.GDCompany_9595NameObjects1= [];
gdjs.Main_95MenuCode.GDCompany_9595NameObjects2= [];
gdjs.Main_95MenuCode.GDNewSprite3Objects1= [];
gdjs.Main_95MenuCode.GDNewSprite3Objects2= [];
gdjs.Main_95MenuCode.GDNewSprite4Objects1= [];
gdjs.Main_95MenuCode.GDNewSprite4Objects2= [];
gdjs.Main_95MenuCode.GDNewSprite5Objects1= [];
gdjs.Main_95MenuCode.GDNewSprite5Objects2= [];
gdjs.Main_95MenuCode.GDMenu_9595okObjects1= [];
gdjs.Main_95MenuCode.GDMenu_9595okObjects2= [];
gdjs.Main_95MenuCode.GDMenu_9595exObjects1= [];
gdjs.Main_95MenuCode.GDMenu_9595exObjects2= [];
gdjs.Main_95MenuCode.GDExit_9595TextObjects1= [];
gdjs.Main_95MenuCode.GDExit_9595TextObjects2= [];
gdjs.Main_95MenuCode.GDFadeInObjects1= [];
gdjs.Main_95MenuCode.GDFadeInObjects2= [];
gdjs.Main_95MenuCode.GDMenu_9595ExitObjects1= [];
gdjs.Main_95MenuCode.GDMenu_9595ExitObjects2= [];


gdjs.Main_95MenuCode.mapOfGDgdjs_9546Main_959595MenuCode_9546GDFadeInObjects1Objects = Hashtable.newFrom({"FadeIn": gdjs.Main_95MenuCode.GDFadeInObjects1});
gdjs.Main_95MenuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Main_Menu_Board"), gdjs.Main_95MenuCode.GDMain_9595Menu_9595BoardObjects1);
gdjs.copyArray(runtimeScene.getObjects("Menu_Exit"), gdjs.Main_95MenuCode.GDMenu_9595ExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Main_95MenuCode.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Main_95MenuCode.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Main_95MenuCode.GDNewSprite5Objects1);
gdjs.Main_95MenuCode.GDFadeInObjects1.length = 0;

{gdjs.evtTools.sound.playMusic(runtimeScene, "assets/Main_Menu_Sound.ogg", true, 50, 1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Main_95MenuCode.mapOfGDgdjs_9546Main_959595MenuCode_9546GDFadeInObjects1Objects, 0, 0, "GUI");
}
{for(var i = 0, len = gdjs.Main_95MenuCode.GDFadeInObjects1.length ;i < len;++i) {
    gdjs.Main_95MenuCode.GDFadeInObjects1[i].getBehavior("Resizable").setWidth(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene));
}
}
{for(var i = 0, len = gdjs.Main_95MenuCode.GDFadeInObjects1.length ;i < len;++i) {
    gdjs.Main_95MenuCode.GDFadeInObjects1[i].getBehavior("Resizable").setHeight(gdjs.evtTools.window.getGameResolutionHeight(runtimeScene));
}
}
{for(var i = 0, len = gdjs.Main_95MenuCode.GDFadeInObjects1.length ;i < len;++i) {
    gdjs.Main_95MenuCode.GDFadeInObjects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeIn", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1.5, true);
}
}
{for(var i = 0, len = gdjs.Main_95MenuCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Main_95MenuCode.GDNewSprite3Objects1[i].getBehavior("Opacity").setOpacity(200);
}
}
{for(var i = 0, len = gdjs.Main_95MenuCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Main_95MenuCode.GDNewSprite4Objects1[i].getBehavior("Opacity").setOpacity(200);
}
}
{for(var i = 0, len = gdjs.Main_95MenuCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Main_95MenuCode.GDNewSprite5Objects1[i].getBehavior("Opacity").setOpacity(200);
}
}
{for(var i = 0, len = gdjs.Main_95MenuCode.GDMenu_9595ExitObjects1.length ;i < len;++i) {
    gdjs.Main_95MenuCode.GDMenu_9595ExitObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Main_95MenuCode.GDMain_9595Menu_9595BoardObjects1.length ;i < len;++i) {
    gdjs.Main_95MenuCode.GDMain_9595Menu_9595BoardObjects1[i].getBehavior("Opacity").setOpacity(200);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Main_95MenuCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95MenuCode.GDNewSprite3Objects1.length;i<l;++i) {
    if ( gdjs.Main_95MenuCode.GDNewSprite3Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95MenuCode.GDNewSprite3Objects1[k] = gdjs.Main_95MenuCode.GDNewSprite3Objects1[i];
        ++k;
    }
}
gdjs.Main_95MenuCode.GDNewSprite3Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(69497332);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Main_95MenuCode.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95MenuCode.GDNewSprite4Objects1.length;i<l;++i) {
    if ( gdjs.Main_95MenuCode.GDNewSprite4Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95MenuCode.GDNewSprite4Objects1[k] = gdjs.Main_95MenuCode.GDNewSprite4Objects1[i];
        ++k;
    }
}
gdjs.Main_95MenuCode.GDNewSprite4Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(69498620);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Puzle", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Main_95MenuCode.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95MenuCode.GDNewSprite5Objects1.length;i<l;++i) {
    if ( gdjs.Main_95MenuCode.GDNewSprite5Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95MenuCode.GDNewSprite5Objects1[k] = gdjs.Main_95MenuCode.GDNewSprite5Objects1[i];
        ++k;
    }
}
gdjs.Main_95MenuCode.GDNewSprite5Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(69499636);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "BonusLevel_Forest2", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Background"), gdjs.Main_95MenuCode.GDBackgroundObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Main_95MenuCode.GDBackgroundObjects1.length === 0 ) ? 0 :gdjs.Main_95MenuCode.GDBackgroundObjects1[0].getAABBCenterX()), "", 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(69509332);
}
}
if (isConditionTrue_0) {
{gdjs.evtsExt__PlaygamaBridge__SendMessage.func(runtimeScene, "GAME_READY", null);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setString(gdjs.evtsExt__PlaygamaBridge__PlatformLanguage.func(runtimeScene, null));
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Main_95MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Main_95MenuCode.GDBackgroundObjects1.length = 0;
gdjs.Main_95MenuCode.GDBackgroundObjects2.length = 0;
gdjs.Main_95MenuCode.GDMain_9595Menu_9595BoardObjects1.length = 0;
gdjs.Main_95MenuCode.GDMain_9595Menu_9595BoardObjects2.length = 0;
gdjs.Main_95MenuCode.GDNewSpriteObjects1.length = 0;
gdjs.Main_95MenuCode.GDNewSpriteObjects2.length = 0;
gdjs.Main_95MenuCode.GDCompany_9595NameObjects1.length = 0;
gdjs.Main_95MenuCode.GDCompany_9595NameObjects2.length = 0;
gdjs.Main_95MenuCode.GDNewSprite3Objects1.length = 0;
gdjs.Main_95MenuCode.GDNewSprite3Objects2.length = 0;
gdjs.Main_95MenuCode.GDNewSprite4Objects1.length = 0;
gdjs.Main_95MenuCode.GDNewSprite4Objects2.length = 0;
gdjs.Main_95MenuCode.GDNewSprite5Objects1.length = 0;
gdjs.Main_95MenuCode.GDNewSprite5Objects2.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595okObjects1.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595okObjects2.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595exObjects1.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595exObjects2.length = 0;
gdjs.Main_95MenuCode.GDExit_9595TextObjects1.length = 0;
gdjs.Main_95MenuCode.GDExit_9595TextObjects2.length = 0;
gdjs.Main_95MenuCode.GDFadeInObjects1.length = 0;
gdjs.Main_95MenuCode.GDFadeInObjects2.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595ExitObjects1.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595ExitObjects2.length = 0;

gdjs.Main_95MenuCode.eventsList0(runtimeScene);
gdjs.Main_95MenuCode.GDBackgroundObjects1.length = 0;
gdjs.Main_95MenuCode.GDBackgroundObjects2.length = 0;
gdjs.Main_95MenuCode.GDMain_9595Menu_9595BoardObjects1.length = 0;
gdjs.Main_95MenuCode.GDMain_9595Menu_9595BoardObjects2.length = 0;
gdjs.Main_95MenuCode.GDNewSpriteObjects1.length = 0;
gdjs.Main_95MenuCode.GDNewSpriteObjects2.length = 0;
gdjs.Main_95MenuCode.GDCompany_9595NameObjects1.length = 0;
gdjs.Main_95MenuCode.GDCompany_9595NameObjects2.length = 0;
gdjs.Main_95MenuCode.GDNewSprite3Objects1.length = 0;
gdjs.Main_95MenuCode.GDNewSprite3Objects2.length = 0;
gdjs.Main_95MenuCode.GDNewSprite4Objects1.length = 0;
gdjs.Main_95MenuCode.GDNewSprite4Objects2.length = 0;
gdjs.Main_95MenuCode.GDNewSprite5Objects1.length = 0;
gdjs.Main_95MenuCode.GDNewSprite5Objects2.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595okObjects1.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595okObjects2.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595exObjects1.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595exObjects2.length = 0;
gdjs.Main_95MenuCode.GDExit_9595TextObjects1.length = 0;
gdjs.Main_95MenuCode.GDExit_9595TextObjects2.length = 0;
gdjs.Main_95MenuCode.GDFadeInObjects1.length = 0;
gdjs.Main_95MenuCode.GDFadeInObjects2.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595ExitObjects1.length = 0;
gdjs.Main_95MenuCode.GDMenu_9595ExitObjects2.length = 0;


return;

}

gdjs['Main_95MenuCode'] = gdjs.Main_95MenuCode;
