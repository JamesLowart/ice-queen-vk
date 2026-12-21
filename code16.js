gdjs.Learderboard3Code = {};
gdjs.Learderboard3Code.localVariables = [];
gdjs.Learderboard3Code.idToCallbackMap = new Map();
gdjs.Learderboard3Code.GDIcon_9595RepeatObjects1= [];
gdjs.Learderboard3Code.GDIcon_9595RepeatObjects2= [];
gdjs.Learderboard3Code.GDIcon_9595OkObjects1= [];
gdjs.Learderboard3Code.GDIcon_9595OkObjects2= [];
gdjs.Learderboard3Code.GDScoreTextObjects1= [];
gdjs.Learderboard3Code.GDScoreTextObjects2= [];
gdjs.Learderboard3Code.GDNewSpriteObjects1= [];
gdjs.Learderboard3Code.GDNewSpriteObjects2= [];
gdjs.Learderboard3Code.GDConfettiObjects1= [];
gdjs.Learderboard3Code.GDConfettiObjects2= [];
gdjs.Learderboard3Code.GDFadeInObjects1= [];
gdjs.Learderboard3Code.GDFadeInObjects2= [];
gdjs.Learderboard3Code.GDNewSprite2Objects1= [];
gdjs.Learderboard3Code.GDNewSprite2Objects2= [];
gdjs.Learderboard3Code.GDNewSprite3Objects1= [];
gdjs.Learderboard3Code.GDNewSprite3Objects2= [];
gdjs.Learderboard3Code.GDNewSprite4Objects1= [];
gdjs.Learderboard3Code.GDNewSprite4Objects2= [];
gdjs.Learderboard3Code.GDMenu_9595NameObjects1= [];
gdjs.Learderboard3Code.GDMenu_9595NameObjects2= [];
gdjs.Learderboard3Code.GDWin_9595TextObjects1= [];
gdjs.Learderboard3Code.GDWin_9595TextObjects2= [];


gdjs.Learderboard3Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.Learderboard3Code.GDScoreTextObjects1);
{for(var i = 0, len = gdjs.Learderboard3Code.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.Learderboard3Code.GDScoreTextObjects1[i].getBehavior("Text").setText("  " + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString());
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/Win.ogg", false, 50, 1.3);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Icon_Repeat"), gdjs.Learderboard3Code.GDIcon_9595RepeatObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Learderboard3Code.GDIcon_9595RepeatObjects1.length;i<l;++i) {
    if ( gdjs.Learderboard3Code.GDIcon_9595RepeatObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Learderboard3Code.GDIcon_9595RepeatObjects1[k] = gdjs.Learderboard3Code.GDIcon_9595RepeatObjects1[i];
        ++k;
    }
}
gdjs.Learderboard3Code.GDIcon_9595RepeatObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(74157580);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "BonusLevel_Forest", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Icon_Ok"), gdjs.Learderboard3Code.GDIcon_9595OkObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Learderboard3Code.GDIcon_9595OkObjects1.length;i<l;++i) {
    if ( gdjs.Learderboard3Code.GDIcon_9595OkObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Learderboard3Code.GDIcon_9595OkObjects1[k] = gdjs.Learderboard3Code.GDIcon_9595OkObjects1[i];
        ++k;
    }
}
gdjs.Learderboard3Code.GDIcon_9595OkObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(74158692);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level_Forest_2", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Learderboard3Code.GDNewSprite2Objects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Learderboard3Code.GDNewSprite2Objects1.length === 0 ) ? 0 :gdjs.Learderboard3Code.GDNewSprite2Objects1[0].getAABBCenterX()), "", 1);
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Learderboard3Code.GDNewSprite2Objects1.length === 0 ) ? 0 :gdjs.Learderboard3Code.GDNewSprite2Objects1[0].getAABBCenterX()), "Layer", 1);
}
}

}


};

gdjs.Learderboard3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Learderboard3Code.GDIcon_9595RepeatObjects1.length = 0;
gdjs.Learderboard3Code.GDIcon_9595RepeatObjects2.length = 0;
gdjs.Learderboard3Code.GDIcon_9595OkObjects1.length = 0;
gdjs.Learderboard3Code.GDIcon_9595OkObjects2.length = 0;
gdjs.Learderboard3Code.GDScoreTextObjects1.length = 0;
gdjs.Learderboard3Code.GDScoreTextObjects2.length = 0;
gdjs.Learderboard3Code.GDNewSpriteObjects1.length = 0;
gdjs.Learderboard3Code.GDNewSpriteObjects2.length = 0;
gdjs.Learderboard3Code.GDConfettiObjects1.length = 0;
gdjs.Learderboard3Code.GDConfettiObjects2.length = 0;
gdjs.Learderboard3Code.GDFadeInObjects1.length = 0;
gdjs.Learderboard3Code.GDFadeInObjects2.length = 0;
gdjs.Learderboard3Code.GDNewSprite2Objects1.length = 0;
gdjs.Learderboard3Code.GDNewSprite2Objects2.length = 0;
gdjs.Learderboard3Code.GDNewSprite3Objects1.length = 0;
gdjs.Learderboard3Code.GDNewSprite3Objects2.length = 0;
gdjs.Learderboard3Code.GDNewSprite4Objects1.length = 0;
gdjs.Learderboard3Code.GDNewSprite4Objects2.length = 0;
gdjs.Learderboard3Code.GDMenu_9595NameObjects1.length = 0;
gdjs.Learderboard3Code.GDMenu_9595NameObjects2.length = 0;
gdjs.Learderboard3Code.GDWin_9595TextObjects1.length = 0;
gdjs.Learderboard3Code.GDWin_9595TextObjects2.length = 0;

gdjs.Learderboard3Code.eventsList0(runtimeScene);
gdjs.Learderboard3Code.GDIcon_9595RepeatObjects1.length = 0;
gdjs.Learderboard3Code.GDIcon_9595RepeatObjects2.length = 0;
gdjs.Learderboard3Code.GDIcon_9595OkObjects1.length = 0;
gdjs.Learderboard3Code.GDIcon_9595OkObjects2.length = 0;
gdjs.Learderboard3Code.GDScoreTextObjects1.length = 0;
gdjs.Learderboard3Code.GDScoreTextObjects2.length = 0;
gdjs.Learderboard3Code.GDNewSpriteObjects1.length = 0;
gdjs.Learderboard3Code.GDNewSpriteObjects2.length = 0;
gdjs.Learderboard3Code.GDConfettiObjects1.length = 0;
gdjs.Learderboard3Code.GDConfettiObjects2.length = 0;
gdjs.Learderboard3Code.GDFadeInObjects1.length = 0;
gdjs.Learderboard3Code.GDFadeInObjects2.length = 0;
gdjs.Learderboard3Code.GDNewSprite2Objects1.length = 0;
gdjs.Learderboard3Code.GDNewSprite2Objects2.length = 0;
gdjs.Learderboard3Code.GDNewSprite3Objects1.length = 0;
gdjs.Learderboard3Code.GDNewSprite3Objects2.length = 0;
gdjs.Learderboard3Code.GDNewSprite4Objects1.length = 0;
gdjs.Learderboard3Code.GDNewSprite4Objects2.length = 0;
gdjs.Learderboard3Code.GDMenu_9595NameObjects1.length = 0;
gdjs.Learderboard3Code.GDMenu_9595NameObjects2.length = 0;
gdjs.Learderboard3Code.GDWin_9595TextObjects1.length = 0;
gdjs.Learderboard3Code.GDWin_9595TextObjects2.length = 0;


return;

}

gdjs['Learderboard3Code'] = gdjs.Learderboard3Code;
