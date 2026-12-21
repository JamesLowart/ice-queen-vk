gdjs.Titr2Code = {};
gdjs.Titr2Code.localVariables = [];
gdjs.Titr2Code.idToCallbackMap = new Map();
gdjs.Titr2Code.GDNewSprite2Objects1_1final = [];

gdjs.Titr2Code.GDNewSpriteObjects1_1final = [];

gdjs.Titr2Code.GDSkipButtonObjects1= [];
gdjs.Titr2Code.GDSkipButtonObjects2= [];
gdjs.Titr2Code.GDend_9595cutObjects1= [];
gdjs.Titr2Code.GDend_9595cutObjects2= [];
gdjs.Titr2Code.GDLogoObjects1= [];
gdjs.Titr2Code.GDLogoObjects2= [];
gdjs.Titr2Code.GDNewSpriteObjects1= [];
gdjs.Titr2Code.GDNewSpriteObjects2= [];
gdjs.Titr2Code.GDNewSprite2Objects1= [];
gdjs.Titr2Code.GDNewSprite2Objects2= [];
gdjs.Titr2Code.GDNewSprite3Objects1= [];
gdjs.Titr2Code.GDNewSprite3Objects2= [];
gdjs.Titr2Code.GDNewTextObjects1= [];
gdjs.Titr2Code.GDNewTextObjects2= [];
gdjs.Titr2Code.GDNewSprite4Objects1= [];
gdjs.Titr2Code.GDNewSprite4Objects2= [];
gdjs.Titr2Code.GDNewText2Objects1= [];
gdjs.Titr2Code.GDNewText2Objects2= [];


gdjs.Titr2Code.mapOfGDgdjs_9546Titr2Code_9546GDNewSprite2Objects2Objects = Hashtable.newFrom({"NewSprite2": gdjs.Titr2Code.GDNewSprite2Objects2});
gdjs.Titr2Code.asyncCallback78373860 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Titr2Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Titr2Code.GDNewSpriteObjects2);
gdjs.Titr2Code.GDNewSprite2Objects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Titr2Code.mapOfGDgdjs_9546Titr2Code_9546GDNewSprite2Objects2Objects, 880, 875, "");
}
{for(var i = 0, len = gdjs.Titr2Code.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Titr2Code.GDNewSprite2Objects2[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.Titr2Code.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Titr2Code.GDNewSpriteObjects2[i].activateBehavior("ButtonFSM", true);
}
}
gdjs.Titr2Code.localVariables.length = 0;
}
gdjs.Titr2Code.idToCallbackMap.set(78373860, gdjs.Titr2Code.asyncCallback78373860);
gdjs.Titr2Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Titr2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.Titr2Code.asyncCallback78373860(runtimeScene, asyncObjectsList)), 78373860, asyncObjectsList);
}
}

}


};gdjs.Titr2Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Titr2Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Titr2Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs.Titr2Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Titr2Code.GDNewSprite4Objects1[i].getBehavior("Opacity").setOpacity(100);
}
}
{for(var i = 0, len = gdjs.Titr2Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Titr2Code.GDNewSpriteObjects1[i].activateBehavior("ButtonFSM", false);
}
}
}

}


{

gdjs.Titr2Code.GDNewSpriteObjects1.length = 0;

gdjs.Titr2Code.GDNewSprite2Objects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Titr2Code.GDNewSpriteObjects1_1final.length = 0;
gdjs.Titr2Code.GDNewSprite2Objects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Titr2Code.GDNewSprite2Objects2);
for (var i = 0, k = 0, l = gdjs.Titr2Code.GDNewSprite2Objects2.length;i<l;++i) {
    if ( gdjs.Titr2Code.GDNewSprite2Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.Titr2Code.GDNewSprite2Objects2[k] = gdjs.Titr2Code.GDNewSprite2Objects2[i];
        ++k;
    }
}
gdjs.Titr2Code.GDNewSprite2Objects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Titr2Code.GDNewSprite2Objects2.length; j < jLen ; ++j) {
        if ( gdjs.Titr2Code.GDNewSprite2Objects1_1final.indexOf(gdjs.Titr2Code.GDNewSprite2Objects2[j]) === -1 )
            gdjs.Titr2Code.GDNewSprite2Objects1_1final.push(gdjs.Titr2Code.GDNewSprite2Objects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Titr2Code.GDNewSpriteObjects2);
for (var i = 0, k = 0, l = gdjs.Titr2Code.GDNewSpriteObjects2.length;i<l;++i) {
    if ( gdjs.Titr2Code.GDNewSpriteObjects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.Titr2Code.GDNewSpriteObjects2[k] = gdjs.Titr2Code.GDNewSpriteObjects2[i];
        ++k;
    }
}
gdjs.Titr2Code.GDNewSpriteObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Titr2Code.GDNewSpriteObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Titr2Code.GDNewSpriteObjects1_1final.indexOf(gdjs.Titr2Code.GDNewSpriteObjects2[j]) === -1 )
            gdjs.Titr2Code.GDNewSpriteObjects1_1final.push(gdjs.Titr2Code.GDNewSpriteObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Titr2Code.GDNewSpriteObjects1_1final, gdjs.Titr2Code.GDNewSpriteObjects1);
gdjs.copyArray(gdjs.Titr2Code.GDNewSprite2Objects1_1final, gdjs.Titr2Code.GDNewSprite2Objects1);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Titr2Code.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Titr2Code.GDNewSpriteObjects1.length;i<l;++i) {
    if ( gdjs.Titr2Code.GDNewSpriteObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Titr2Code.GDNewSpriteObjects1[k] = gdjs.Titr2Code.GDNewSpriteObjects1[i];
        ++k;
    }
}
gdjs.Titr2Code.GDNewSpriteObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Adventure", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("end_cut"), gdjs.Titr2Code.GDend_9595cutObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Titr2Code.GDend_9595cutObjects1.length === 0 ) ? 0 :gdjs.Titr2Code.GDend_9595cutObjects1[0].getAABBCenterX()), "", 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(78374468);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Titr2Code.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.Titr2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Titr2Code.GDSkipButtonObjects1.length = 0;
gdjs.Titr2Code.GDSkipButtonObjects2.length = 0;
gdjs.Titr2Code.GDend_9595cutObjects1.length = 0;
gdjs.Titr2Code.GDend_9595cutObjects2.length = 0;
gdjs.Titr2Code.GDLogoObjects1.length = 0;
gdjs.Titr2Code.GDLogoObjects2.length = 0;
gdjs.Titr2Code.GDNewSpriteObjects1.length = 0;
gdjs.Titr2Code.GDNewSpriteObjects2.length = 0;
gdjs.Titr2Code.GDNewSprite2Objects1.length = 0;
gdjs.Titr2Code.GDNewSprite2Objects2.length = 0;
gdjs.Titr2Code.GDNewSprite3Objects1.length = 0;
gdjs.Titr2Code.GDNewSprite3Objects2.length = 0;
gdjs.Titr2Code.GDNewTextObjects1.length = 0;
gdjs.Titr2Code.GDNewTextObjects2.length = 0;
gdjs.Titr2Code.GDNewSprite4Objects1.length = 0;
gdjs.Titr2Code.GDNewSprite4Objects2.length = 0;
gdjs.Titr2Code.GDNewText2Objects1.length = 0;
gdjs.Titr2Code.GDNewText2Objects2.length = 0;

gdjs.Titr2Code.eventsList1(runtimeScene);
gdjs.Titr2Code.GDSkipButtonObjects1.length = 0;
gdjs.Titr2Code.GDSkipButtonObjects2.length = 0;
gdjs.Titr2Code.GDend_9595cutObjects1.length = 0;
gdjs.Titr2Code.GDend_9595cutObjects2.length = 0;
gdjs.Titr2Code.GDLogoObjects1.length = 0;
gdjs.Titr2Code.GDLogoObjects2.length = 0;
gdjs.Titr2Code.GDNewSpriteObjects1.length = 0;
gdjs.Titr2Code.GDNewSpriteObjects2.length = 0;
gdjs.Titr2Code.GDNewSprite2Objects1.length = 0;
gdjs.Titr2Code.GDNewSprite2Objects2.length = 0;
gdjs.Titr2Code.GDNewSprite3Objects1.length = 0;
gdjs.Titr2Code.GDNewSprite3Objects2.length = 0;
gdjs.Titr2Code.GDNewTextObjects1.length = 0;
gdjs.Titr2Code.GDNewTextObjects2.length = 0;
gdjs.Titr2Code.GDNewSprite4Objects1.length = 0;
gdjs.Titr2Code.GDNewSprite4Objects2.length = 0;
gdjs.Titr2Code.GDNewText2Objects1.length = 0;
gdjs.Titr2Code.GDNewText2Objects2.length = 0;


return;

}

gdjs['Titr2Code'] = gdjs.Titr2Code;
