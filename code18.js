gdjs.Learderboard4Code = {};
gdjs.Learderboard4Code.localVariables = [];
gdjs.Learderboard4Code.idToCallbackMap = new Map();
gdjs.Learderboard4Code.GDIcon_9595RepeatObjects1= [];
gdjs.Learderboard4Code.GDIcon_9595RepeatObjects2= [];
gdjs.Learderboard4Code.GDIcon_9595OkObjects1= [];
gdjs.Learderboard4Code.GDIcon_9595OkObjects2= [];
gdjs.Learderboard4Code.GDScoreTextObjects1= [];
gdjs.Learderboard4Code.GDScoreTextObjects2= [];
gdjs.Learderboard4Code.GDNewSpriteObjects1= [];
gdjs.Learderboard4Code.GDNewSpriteObjects2= [];
gdjs.Learderboard4Code.GDConfettiObjects1= [];
gdjs.Learderboard4Code.GDConfettiObjects2= [];
gdjs.Learderboard4Code.GDFadeInObjects1= [];
gdjs.Learderboard4Code.GDFadeInObjects2= [];
gdjs.Learderboard4Code.GDNewSprite2Objects1= [];
gdjs.Learderboard4Code.GDNewSprite2Objects2= [];
gdjs.Learderboard4Code.GDNewSprite3Objects1= [];
gdjs.Learderboard4Code.GDNewSprite3Objects2= [];
gdjs.Learderboard4Code.GDNewSprite4Objects1= [];
gdjs.Learderboard4Code.GDNewSprite4Objects2= [];
gdjs.Learderboard4Code.GDMenu_9595NameObjects1= [];
gdjs.Learderboard4Code.GDMenu_9595NameObjects2= [];
gdjs.Learderboard4Code.GDWin_9595TextObjects1= [];
gdjs.Learderboard4Code.GDWin_9595TextObjects2= [];


gdjs.Learderboard4Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.Learderboard4Code.GDScoreTextObjects1);
{for(var i = 0, len = gdjs.Learderboard4Code.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.Learderboard4Code.GDScoreTextObjects1[i].getBehavior("Text").setText("  " + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString());
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/Win.ogg", false, 50, 1.3);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Icon_Repeat"), gdjs.Learderboard4Code.GDIcon_9595RepeatObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Learderboard4Code.GDIcon_9595RepeatObjects1.length;i<l;++i) {
    if ( gdjs.Learderboard4Code.GDIcon_9595RepeatObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Learderboard4Code.GDIcon_9595RepeatObjects1[k] = gdjs.Learderboard4Code.GDIcon_9595RepeatObjects1[i];
        ++k;
    }
}
gdjs.Learderboard4Code.GDIcon_9595RepeatObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(75169052);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level_Forest_2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Icon_Ok"), gdjs.Learderboard4Code.GDIcon_9595OkObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Learderboard4Code.GDIcon_9595OkObjects1.length;i<l;++i) {
    if ( gdjs.Learderboard4Code.GDIcon_9595OkObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Learderboard4Code.GDIcon_9595OkObjects1[k] = gdjs.Learderboard4Code.GDIcon_9595OkObjects1[i];
        ++k;
    }
}
gdjs.Learderboard4Code.GDIcon_9595OkObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(75170164);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelPuzle2", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Learderboard4Code.GDNewSprite2Objects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Learderboard4Code.GDNewSprite2Objects1.length === 0 ) ? 0 :gdjs.Learderboard4Code.GDNewSprite2Objects1[0].getAABBCenterX()), "", 1);
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Learderboard4Code.GDNewSprite2Objects1.length === 0 ) ? 0 :gdjs.Learderboard4Code.GDNewSprite2Objects1[0].getAABBCenterX()), "Layer", 1);
}
}

}


};

gdjs.Learderboard4Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Learderboard4Code.GDIcon_9595RepeatObjects1.length = 0;
gdjs.Learderboard4Code.GDIcon_9595RepeatObjects2.length = 0;
gdjs.Learderboard4Code.GDIcon_9595OkObjects1.length = 0;
gdjs.Learderboard4Code.GDIcon_9595OkObjects2.length = 0;
gdjs.Learderboard4Code.GDScoreTextObjects1.length = 0;
gdjs.Learderboard4Code.GDScoreTextObjects2.length = 0;
gdjs.Learderboard4Code.GDNewSpriteObjects1.length = 0;
gdjs.Learderboard4Code.GDNewSpriteObjects2.length = 0;
gdjs.Learderboard4Code.GDConfettiObjects1.length = 0;
gdjs.Learderboard4Code.GDConfettiObjects2.length = 0;
gdjs.Learderboard4Code.GDFadeInObjects1.length = 0;
gdjs.Learderboard4Code.GDFadeInObjects2.length = 0;
gdjs.Learderboard4Code.GDNewSprite2Objects1.length = 0;
gdjs.Learderboard4Code.GDNewSprite2Objects2.length = 0;
gdjs.Learderboard4Code.GDNewSprite3Objects1.length = 0;
gdjs.Learderboard4Code.GDNewSprite3Objects2.length = 0;
gdjs.Learderboard4Code.GDNewSprite4Objects1.length = 0;
gdjs.Learderboard4Code.GDNewSprite4Objects2.length = 0;
gdjs.Learderboard4Code.GDMenu_9595NameObjects1.length = 0;
gdjs.Learderboard4Code.GDMenu_9595NameObjects2.length = 0;
gdjs.Learderboard4Code.GDWin_9595TextObjects1.length = 0;
gdjs.Learderboard4Code.GDWin_9595TextObjects2.length = 0;

gdjs.Learderboard4Code.eventsList0(runtimeScene);
gdjs.Learderboard4Code.GDIcon_9595RepeatObjects1.length = 0;
gdjs.Learderboard4Code.GDIcon_9595RepeatObjects2.length = 0;
gdjs.Learderboard4Code.GDIcon_9595OkObjects1.length = 0;
gdjs.Learderboard4Code.GDIcon_9595OkObjects2.length = 0;
gdjs.Learderboard4Code.GDScoreTextObjects1.length = 0;
gdjs.Learderboard4Code.GDScoreTextObjects2.length = 0;
gdjs.Learderboard4Code.GDNewSpriteObjects1.length = 0;
gdjs.Learderboard4Code.GDNewSpriteObjects2.length = 0;
gdjs.Learderboard4Code.GDConfettiObjects1.length = 0;
gdjs.Learderboard4Code.GDConfettiObjects2.length = 0;
gdjs.Learderboard4Code.GDFadeInObjects1.length = 0;
gdjs.Learderboard4Code.GDFadeInObjects2.length = 0;
gdjs.Learderboard4Code.GDNewSprite2Objects1.length = 0;
gdjs.Learderboard4Code.GDNewSprite2Objects2.length = 0;
gdjs.Learderboard4Code.GDNewSprite3Objects1.length = 0;
gdjs.Learderboard4Code.GDNewSprite3Objects2.length = 0;
gdjs.Learderboard4Code.GDNewSprite4Objects1.length = 0;
gdjs.Learderboard4Code.GDNewSprite4Objects2.length = 0;
gdjs.Learderboard4Code.GDMenu_9595NameObjects1.length = 0;
gdjs.Learderboard4Code.GDMenu_9595NameObjects2.length = 0;
gdjs.Learderboard4Code.GDWin_9595TextObjects1.length = 0;
gdjs.Learderboard4Code.GDWin_9595TextObjects2.length = 0;


return;

}

gdjs['Learderboard4Code'] = gdjs.Learderboard4Code;
