gdjs.BonusLevel_95TownCode = {};
gdjs.BonusLevel_95TownCode.localVariables = [];
gdjs.BonusLevel_95TownCode.idToCallbackMap = new Map();
gdjs.BonusLevel_95TownCode.forEachCount0_2 = 0;

gdjs.BonusLevel_95TownCode.forEachCount1_2 = 0;

gdjs.BonusLevel_95TownCode.forEachCount2_2 = 0;

gdjs.BonusLevel_95TownCode.forEachIndex2 = 0;

gdjs.BonusLevel_95TownCode.forEachObjects2 = [];

gdjs.BonusLevel_95TownCode.forEachTotalCount2 = 0;

gdjs.BonusLevel_95TownCode.GDPlayerObjects1= [];
gdjs.BonusLevel_95TownCode.GDPlayerObjects2= [];
gdjs.BonusLevel_95TownCode.GDPlayerObjects3= [];
gdjs.BonusLevel_95TownCode.GDPlayerObjects4= [];
gdjs.BonusLevel_95TownCode.GDGems1Objects1= [];
gdjs.BonusLevel_95TownCode.GDGems1Objects2= [];
gdjs.BonusLevel_95TownCode.GDGems1Objects3= [];
gdjs.BonusLevel_95TownCode.GDGems1Objects4= [];
gdjs.BonusLevel_95TownCode.GDGems2Objects1= [];
gdjs.BonusLevel_95TownCode.GDGems2Objects2= [];
gdjs.BonusLevel_95TownCode.GDGems2Objects3= [];
gdjs.BonusLevel_95TownCode.GDGems2Objects4= [];
gdjs.BonusLevel_95TownCode.GDGems3Objects1= [];
gdjs.BonusLevel_95TownCode.GDGems3Objects2= [];
gdjs.BonusLevel_95TownCode.GDGems3Objects3= [];
gdjs.BonusLevel_95TownCode.GDGems3Objects4= [];
gdjs.BonusLevel_95TownCode.GDObstacleObjects1= [];
gdjs.BonusLevel_95TownCode.GDObstacleObjects2= [];
gdjs.BonusLevel_95TownCode.GDObstacleObjects3= [];
gdjs.BonusLevel_95TownCode.GDObstacleObjects4= [];
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects1= [];
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects2= [];
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects3= [];
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects4= [];
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects1= [];
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects2= [];
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects3= [];
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects4= [];
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects1= [];
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects2= [];
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects3= [];
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects4= [];
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects1= [];
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects2= [];
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects3= [];
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects4= [];
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects1= [];
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects2= [];
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects3= [];
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects4= [];
gdjs.BonusLevel_95TownCode.GDLifeObjects1= [];
gdjs.BonusLevel_95TownCode.GDLifeObjects2= [];
gdjs.BonusLevel_95TownCode.GDLifeObjects3= [];
gdjs.BonusLevel_95TownCode.GDLifeObjects4= [];
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects1= [];
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects2= [];
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects3= [];
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects4= [];
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects1= [];
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects2= [];
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects3= [];
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects4= [];


gdjs.BonusLevel_95TownCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.BonusLevel_95TownCode.GDPlayerObjects1, gdjs.BonusLevel_95TownCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BonusLevel_95TownCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.BonusLevel_95TownCode.GDPlayerObjects2[i].getCenterXInScene() > gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) + 5 ) {
        isConditionTrue_0 = true;
        gdjs.BonusLevel_95TownCode.GDPlayerObjects2[k] = gdjs.BonusLevel_95TownCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.BonusLevel_95TownCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
}

}


{

/* Reuse gdjs.BonusLevel_95TownCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getCenterXInScene() > gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) - 5 ) {
        isConditionTrue_0 = true;
        gdjs.BonusLevel_95TownCode.GDPlayerObjects1[k] = gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.BonusLevel_95TownCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


};gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems1Objects2ObjectsGDgdjs_9546BonusLevel_959595TownCode_9546GDGems2Objects2ObjectsGDgdjs_9546BonusLevel_959595TownCode_9546GDGems3Objects2Objects = Hashtable.newFrom({"Gems1": gdjs.BonusLevel_95TownCode.GDGems1Objects2, "Gems2": gdjs.BonusLevel_95TownCode.GDGems2Objects2, "Gems3": gdjs.BonusLevel_95TownCode.GDGems3Objects2});
gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDObstacleObjects1Objects = Hashtable.newFrom({"Obstacle": gdjs.BonusLevel_95TownCode.GDObstacleObjects1});
gdjs.BonusLevel_95TownCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ShapeCreation");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "ShapeCreation") > 1.3;
if (isConditionTrue_0) {
gdjs.BonusLevel_95TownCode.GDGems1Objects2.length = 0;

gdjs.BonusLevel_95TownCode.GDGems2Objects2.length = 0;

gdjs.BonusLevel_95TownCode.GDGems3Objects2.length = 0;

{gdjs.evtTools.object.createObjectFromGroupOnScene(runtimeScene, gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems1Objects2ObjectsGDgdjs_9546BonusLevel_959595TownCode_9546GDGems2Objects2ObjectsGDgdjs_9546BonusLevel_959595TownCode_9546GDGems3Objects2Objects, "Gems" + gdjs.evtTools.common.toString(gdjs.randomInRange(1, 4)), gdjs.randomInRange(80, 1920 - 80), -100, "");
}
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems1Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems1Objects2[i].setAngle(gdjs.randomInRange(0, 360));
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems2Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems2Objects2[i].setAngle(gdjs.randomInRange(0, 360));
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems3Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems3Objects2[i].setAngle(gdjs.randomInRange(0, 360));
}
}
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems1Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems1Objects2[i].getBehavior("Scale").setScale(gdjs.randomFloatInRange(0.8, 1.6));
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems2Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems2Objects2[i].getBehavior("Scale").setScale(gdjs.randomFloatInRange(0.8, 1.6));
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems3Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems3Objects2[i].getBehavior("Scale").setScale(gdjs.randomFloatInRange(0.8, 1.6));
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ShapeCreation");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ObstacleCreation");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "ObstacleCreation") > 5;
if (isConditionTrue_0) {
gdjs.BonusLevel_95TownCode.GDObstacleObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDObstacleObjects1Objects, gdjs.randomInRange(80, 1920 - 80), -100, "");
}
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDObstacleObjects1.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDObstacleObjects1[i].setZOrder(4);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ObstacleCreation");
}
}

}


};gdjs.BonusLevel_95TownCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Gems1"), gdjs.BonusLevel_95TownCode.GDGems1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Gems2"), gdjs.BonusLevel_95TownCode.GDGems2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Gems3"), gdjs.BonusLevel_95TownCode.GDGems3Objects2);
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems1Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems1Objects2[i].addForce(0, 0.3 * runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber(), 0);
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems2Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems2Objects2[i].addForce(0, 0.3 * runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber(), 0);
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems3Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems3Objects2[i].addForce(0, 0.3 * runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber(), 0);
}
}
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems1Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems1Objects2[i].rotate(90, runtimeScene);
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems2Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems2Objects2[i].rotate(90, runtimeScene);
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems3Objects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems3Objects2[i].rotate(90, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Obstacle"), gdjs.BonusLevel_95TownCode.GDObstacleObjects2);
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDObstacleObjects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDObstacleObjects2[i].addPolarForce(90, 0.5 * runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber(), 0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(0).concatenateString("7 * TimeDelta()");
}
}

}


};gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems1Objects2ObjectsGDgdjs_9546BonusLevel_959595TownCode_9546GDGems2Objects2ObjectsGDgdjs_9546BonusLevel_959595TownCode_9546GDGems3Objects2Objects = Hashtable.newFrom({"Gems1": gdjs.BonusLevel_95TownCode.GDGems1Objects2, "Gems2": gdjs.BonusLevel_95TownCode.GDGems2Objects2, "Gems3": gdjs.BonusLevel_95TownCode.GDGems3Objects2});
gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.BonusLevel_95TownCode.GDPlayerObjects2});
gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems1Objects2Objects = Hashtable.newFrom({"Gems1": gdjs.BonusLevel_95TownCode.GDGems1Objects2});
gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDShape1ExplosionObjects3Objects = Hashtable.newFrom({"Shape1Explosion": gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects3});
gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems2Objects2Objects = Hashtable.newFrom({"Gems2": gdjs.BonusLevel_95TownCode.GDGems2Objects2});
gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDShape2ExplosionObjects3Objects = Hashtable.newFrom({"Shape2Explosion": gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects3});
gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems3Objects2Objects = Hashtable.newFrom({"Gems3": gdjs.BonusLevel_95TownCode.GDGems3Objects2});
gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDShape3ExplosionObjects3Objects = Hashtable.newFrom({"Shape3Explosion": gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects3});
gdjs.BonusLevel_95TownCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getPickedInstancesCount(gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems1Objects2Objects) != 0;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.BonusLevel_95TownCode.GDGems1Objects2, gdjs.BonusLevel_95TownCode.GDGems1Objects3);

gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDShape1ExplosionObjects3Objects, (( gdjs.BonusLevel_95TownCode.GDGems1Objects3.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDGems1Objects3[0].getCenterXInScene()), (( gdjs.BonusLevel_95TownCode.GDGems1Objects3.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDGems1Objects3[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects3.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects3[i].setParticleSize1((( gdjs.BonusLevel_95TownCode.GDGems1Objects3.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDGems1Objects3[0].getWidth()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getPickedInstancesCount(gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems2Objects2Objects) != 0;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.BonusLevel_95TownCode.GDGems1Objects2, gdjs.BonusLevel_95TownCode.GDGems1Objects3);

gdjs.copyArray(gdjs.BonusLevel_95TownCode.GDGems2Objects2, gdjs.BonusLevel_95TownCode.GDGems2Objects3);

gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDShape2ExplosionObjects3Objects, (( gdjs.BonusLevel_95TownCode.GDGems2Objects3.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDGems2Objects3[0].getCenterXInScene()), (( gdjs.BonusLevel_95TownCode.GDGems2Objects3.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDGems2Objects3[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects3.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects3[i].setParticleSize1((( gdjs.BonusLevel_95TownCode.GDGems1Objects3.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDGems1Objects3[0].getWidth()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getPickedInstancesCount(gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems3Objects2Objects) != 0;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.BonusLevel_95TownCode.GDGems1Objects2, gdjs.BonusLevel_95TownCode.GDGems1Objects3);

gdjs.copyArray(gdjs.BonusLevel_95TownCode.GDGems3Objects2, gdjs.BonusLevel_95TownCode.GDGems3Objects3);

gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDShape3ExplosionObjects3Objects, (( gdjs.BonusLevel_95TownCode.GDGems3Objects3.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDGems3Objects3[0].getCenterXInScene()), (( gdjs.BonusLevel_95TownCode.GDGems3Objects3.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDGems3Objects3[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects3.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects3[i].setParticleSize1((( gdjs.BonusLevel_95TownCode.GDGems1Objects3.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDGems1Objects3[0].getWidth()));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.BonusLevel_95TownCode.GDGems1Objects2, gdjs.BonusLevel_95TownCode.GDGems1Objects3);

gdjs.copyArray(gdjs.BonusLevel_95TownCode.GDGems2Objects2, gdjs.BonusLevel_95TownCode.GDGems2Objects3);

gdjs.copyArray(gdjs.BonusLevel_95TownCode.GDGems3Objects2, gdjs.BonusLevel_95TownCode.GDGems3Objects3);

gdjs.copyArray(runtimeScene.getObjects("ScoreLabel"), gdjs.BonusLevel_95TownCode.GDScoreLabelObjects3);
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems1Objects3.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems1Objects3[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems2Objects3.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems2Objects3[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDGems3Objects3.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDGems3Objects3[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDScoreLabelObjects3.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDScoreLabelObjects3[i].getBehavior("Text").setText("      " + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString());
}
}
}

}


};gdjs.BonusLevel_95TownCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Gems1"), gdjs.BonusLevel_95TownCode.GDGems1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Gems2"), gdjs.BonusLevel_95TownCode.GDGems2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Gems3"), gdjs.BonusLevel_95TownCode.GDGems3Objects1);

gdjs.BonusLevel_95TownCode.forEachTotalCount2 = 0;
gdjs.BonusLevel_95TownCode.forEachObjects2.length = 0;
gdjs.BonusLevel_95TownCode.forEachCount0_2 = gdjs.BonusLevel_95TownCode.GDGems1Objects1.length;
gdjs.BonusLevel_95TownCode.forEachTotalCount2 += gdjs.BonusLevel_95TownCode.forEachCount0_2;
gdjs.BonusLevel_95TownCode.forEachObjects2.push.apply(gdjs.BonusLevel_95TownCode.forEachObjects2,gdjs.BonusLevel_95TownCode.GDGems1Objects1);
gdjs.BonusLevel_95TownCode.forEachCount1_2 = gdjs.BonusLevel_95TownCode.GDGems2Objects1.length;
gdjs.BonusLevel_95TownCode.forEachTotalCount2 += gdjs.BonusLevel_95TownCode.forEachCount1_2;
gdjs.BonusLevel_95TownCode.forEachObjects2.push.apply(gdjs.BonusLevel_95TownCode.forEachObjects2,gdjs.BonusLevel_95TownCode.GDGems2Objects1);
gdjs.BonusLevel_95TownCode.forEachCount2_2 = gdjs.BonusLevel_95TownCode.GDGems3Objects1.length;
gdjs.BonusLevel_95TownCode.forEachTotalCount2 += gdjs.BonusLevel_95TownCode.forEachCount2_2;
gdjs.BonusLevel_95TownCode.forEachObjects2.push.apply(gdjs.BonusLevel_95TownCode.forEachObjects2,gdjs.BonusLevel_95TownCode.GDGems3Objects1);
for (gdjs.BonusLevel_95TownCode.forEachIndex2 = 0;gdjs.BonusLevel_95TownCode.forEachIndex2 < gdjs.BonusLevel_95TownCode.forEachTotalCount2;++gdjs.BonusLevel_95TownCode.forEachIndex2) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.BonusLevel_95TownCode.GDPlayerObjects2);
gdjs.BonusLevel_95TownCode.GDGems1Objects2.length = 0;

gdjs.BonusLevel_95TownCode.GDGems2Objects2.length = 0;

gdjs.BonusLevel_95TownCode.GDGems3Objects2.length = 0;


if (gdjs.BonusLevel_95TownCode.forEachIndex2 < gdjs.BonusLevel_95TownCode.forEachCount0_2) {
    gdjs.BonusLevel_95TownCode.GDGems1Objects2.push(gdjs.BonusLevel_95TownCode.forEachObjects2[gdjs.BonusLevel_95TownCode.forEachIndex2]);
}
else if (gdjs.BonusLevel_95TownCode.forEachIndex2 < gdjs.BonusLevel_95TownCode.forEachCount0_2+gdjs.BonusLevel_95TownCode.forEachCount1_2) {
    gdjs.BonusLevel_95TownCode.GDGems2Objects2.push(gdjs.BonusLevel_95TownCode.forEachObjects2[gdjs.BonusLevel_95TownCode.forEachIndex2]);
}
else if (gdjs.BonusLevel_95TownCode.forEachIndex2 < gdjs.BonusLevel_95TownCode.forEachCount0_2+gdjs.BonusLevel_95TownCode.forEachCount1_2+gdjs.BonusLevel_95TownCode.forEachCount2_2) {
    gdjs.BonusLevel_95TownCode.GDGems3Objects2.push(gdjs.BonusLevel_95TownCode.forEachObjects2[gdjs.BonusLevel_95TownCode.forEachIndex2]);
}
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDGems1Objects2ObjectsGDgdjs_9546BonusLevel_959595TownCode_9546GDGems2Objects2ObjectsGDgdjs_9546BonusLevel_959595TownCode_9546GDGems3Objects2Objects, gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDPlayerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents: 
gdjs.BonusLevel_95TownCode.eventsList3(runtimeScene);} //Subevents end.
}
}

}


};gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDObstacleObjects2Objects = Hashtable.newFrom({"Obstacle": gdjs.BonusLevel_95TownCode.GDObstacleObjects2});
gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.BonusLevel_95TownCode.GDPlayerObjects2});
gdjs.BonusLevel_95TownCode.eventsList5 = function(runtimeScene) {

};gdjs.BonusLevel_95TownCode.eventsList6 = function(runtimeScene) {

{

/* Reuse gdjs.BonusLevel_95TownCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getBehavior("Health").IsDead(null)) ) {
        isConditionTrue_0 = true;
        gdjs.BonusLevel_95TownCode.GDPlayerObjects1[k] = gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.BonusLevel_95TownCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getBehavior("FlashEffect").Flash(1.5, "", null);
}
}
}

}


};gdjs.BonusLevel_95TownCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.BonusLevel_95TownCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getBehavior("Health").IsJustDamaged(null) ) {
        isConditionTrue_0 = true;
        gdjs.BonusLevel_95TownCode.GDPlayerObjects1[k] = gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Life"), gdjs.BonusLevel_95TownCode.GDLifeObjects1);
/* Reuse gdjs.BonusLevel_95TownCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDLifeObjects1.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDLifeObjects1[i].SetValue((( gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.BonusLevel_95TownCode.GDPlayerObjects1[0].getBehavior("Health").Health(null)), null);
}
}

{ //Subevents
gdjs.BonusLevel_95TownCode.eventsList6(runtimeScene);} //End of subevents
}

}


};gdjs.BonusLevel_95TownCode.asyncCallback78429836 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.BonusLevel_95TownCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Learderboard1", false);
}
gdjs.BonusLevel_95TownCode.localVariables.length = 0;
}
gdjs.BonusLevel_95TownCode.idToCallbackMap.set(78429836, gdjs.BonusLevel_95TownCode.asyncCallback78429836);
gdjs.BonusLevel_95TownCode.eventsList8 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.BonusLevel_95TownCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.BonusLevel_95TownCode.asyncCallback78429836(runtimeScene, asyncObjectsList)), 78429836, asyncObjectsList);
}
}

}


};gdjs.BonusLevel_95TownCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.BonusLevel_95TownCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.BonusLevel_95TownCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.BonusLevel_95TownCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}

{ //Subevents
gdjs.BonusLevel_95TownCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


gdjs.BonusLevel_95TownCode.eventsList1(runtimeScene);
}


{


gdjs.BonusLevel_95TownCode.eventsList2(runtimeScene);
}


{


gdjs.BonusLevel_95TownCode.eventsList4(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Gems1"), gdjs.BonusLevel_95TownCode.GDGems1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Gems2"), gdjs.BonusLevel_95TownCode.GDGems2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Gems3"), gdjs.BonusLevel_95TownCode.GDGems3Objects1);

gdjs.BonusLevel_95TownCode.forEachTotalCount2 = 0;
gdjs.BonusLevel_95TownCode.forEachObjects2.length = 0;
gdjs.BonusLevel_95TownCode.forEachCount0_2 = gdjs.BonusLevel_95TownCode.GDGems1Objects1.length;
gdjs.BonusLevel_95TownCode.forEachTotalCount2 += gdjs.BonusLevel_95TownCode.forEachCount0_2;
gdjs.BonusLevel_95TownCode.forEachObjects2.push.apply(gdjs.BonusLevel_95TownCode.forEachObjects2,gdjs.BonusLevel_95TownCode.GDGems1Objects1);
gdjs.BonusLevel_95TownCode.forEachCount1_2 = gdjs.BonusLevel_95TownCode.GDGems2Objects1.length;
gdjs.BonusLevel_95TownCode.forEachTotalCount2 += gdjs.BonusLevel_95TownCode.forEachCount1_2;
gdjs.BonusLevel_95TownCode.forEachObjects2.push.apply(gdjs.BonusLevel_95TownCode.forEachObjects2,gdjs.BonusLevel_95TownCode.GDGems2Objects1);
gdjs.BonusLevel_95TownCode.forEachCount2_2 = gdjs.BonusLevel_95TownCode.GDGems3Objects1.length;
gdjs.BonusLevel_95TownCode.forEachTotalCount2 += gdjs.BonusLevel_95TownCode.forEachCount2_2;
gdjs.BonusLevel_95TownCode.forEachObjects2.push.apply(gdjs.BonusLevel_95TownCode.forEachObjects2,gdjs.BonusLevel_95TownCode.GDGems3Objects1);
for (gdjs.BonusLevel_95TownCode.forEachIndex2 = 0;gdjs.BonusLevel_95TownCode.forEachIndex2 < gdjs.BonusLevel_95TownCode.forEachTotalCount2;++gdjs.BonusLevel_95TownCode.forEachIndex2) {
gdjs.copyArray(runtimeScene.getObjects("Obstacle"), gdjs.BonusLevel_95TownCode.GDObstacleObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.BonusLevel_95TownCode.GDPlayerObjects2);
gdjs.BonusLevel_95TownCode.GDGems1Objects2.length = 0;

gdjs.BonusLevel_95TownCode.GDGems2Objects2.length = 0;

gdjs.BonusLevel_95TownCode.GDGems3Objects2.length = 0;


if (gdjs.BonusLevel_95TownCode.forEachIndex2 < gdjs.BonusLevel_95TownCode.forEachCount0_2) {
    gdjs.BonusLevel_95TownCode.GDGems1Objects2.push(gdjs.BonusLevel_95TownCode.forEachObjects2[gdjs.BonusLevel_95TownCode.forEachIndex2]);
}
else if (gdjs.BonusLevel_95TownCode.forEachIndex2 < gdjs.BonusLevel_95TownCode.forEachCount0_2+gdjs.BonusLevel_95TownCode.forEachCount1_2) {
    gdjs.BonusLevel_95TownCode.GDGems2Objects2.push(gdjs.BonusLevel_95TownCode.forEachObjects2[gdjs.BonusLevel_95TownCode.forEachIndex2]);
}
else if (gdjs.BonusLevel_95TownCode.forEachIndex2 < gdjs.BonusLevel_95TownCode.forEachCount0_2+gdjs.BonusLevel_95TownCode.forEachCount1_2+gdjs.BonusLevel_95TownCode.forEachCount2_2) {
    gdjs.BonusLevel_95TownCode.GDGems3Objects2.push(gdjs.BonusLevel_95TownCode.forEachObjects2[gdjs.BonusLevel_95TownCode.forEachIndex2]);
}
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDObstacleObjects2Objects, gdjs.BonusLevel_95TownCode.mapOfGDgdjs_9546BonusLevel_959595TownCode_9546GDPlayerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDObstacleObjects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDObstacleObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDPlayerObjects2[i].getBehavior("Health").Hit(1, false, false, null);
}
}
}
}

}


{


gdjs.BonusLevel_95TownCode.eventsList7(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.BonusLevel_95TownCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getBehavior("Health").IsDead(null) ) {
        isConditionTrue_0 = true;
        gdjs.BonusLevel_95TownCode.GDPlayerObjects1[k] = gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(78429108);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.BonusLevel_95TownCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.BonusLevel_95TownCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("");
}
}
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 0.25);
}

{ //Subevents
gdjs.BonusLevel_95TownCode.eventsList8(runtimeScene);} //End of subevents
}

}


};

gdjs.BonusLevel_95TownCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDPlayerObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDPlayerObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDPlayerObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDGems1Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDGems1Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDGems1Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDGems1Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDGems2Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDGems2Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDGems2Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDGems2Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDGems3Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDGems3Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDGems3Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDGems3Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDObstacleObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDObstacleObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDObstacleObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDObstacleObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDLifeObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDLifeObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDLifeObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDLifeObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects4.length = 0;

gdjs.BonusLevel_95TownCode.eventsList9(runtimeScene);
gdjs.BonusLevel_95TownCode.GDPlayerObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDPlayerObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDPlayerObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDPlayerObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDGems1Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDGems1Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDGems1Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDGems1Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDGems2Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDGems2Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDGems2Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDGems2Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDGems3Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDGems3Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDGems3Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDGems3Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDObstacleObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDObstacleObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDObstacleObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDObstacleObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDShape1ExplosionObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDShape2ExplosionObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDShape3ExplosionObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite2Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects1.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects2.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects3.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSprite3Objects4.length = 0;
gdjs.BonusLevel_95TownCode.GDLifeObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDLifeObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDLifeObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDLifeObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDScoreLabelObjects4.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects1.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects2.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects3.length = 0;
gdjs.BonusLevel_95TownCode.GDNewSpriteObjects4.length = 0;


return;

}

gdjs['BonusLevel_95TownCode'] = gdjs.BonusLevel_95TownCode;
