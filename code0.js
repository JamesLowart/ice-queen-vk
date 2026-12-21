gdjs.LoadCode = {};
gdjs.LoadCode.localVariables = [];
gdjs.LoadCode.idToCallbackMap = new Map();
gdjs.LoadCode.GDNewSprite2Objects1= [];
gdjs.LoadCode.GDNewSprite2Objects2= [];


gdjs.LoadCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__PlaygamaBridge__IsInitialized.func(runtimeScene, null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(69470660);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Menu", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.LoadCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LoadCode.GDNewSprite2Objects1.length = 0;
gdjs.LoadCode.GDNewSprite2Objects2.length = 0;

gdjs.LoadCode.eventsList0(runtimeScene);
gdjs.LoadCode.GDNewSprite2Objects1.length = 0;
gdjs.LoadCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['LoadCode'] = gdjs.LoadCode;
