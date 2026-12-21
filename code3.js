gdjs.Main_95AdventureCode = {};
gdjs.Main_95AdventureCode.localVariables = [];
gdjs.Main_95AdventureCode.idToCallbackMap = new Map();
gdjs.Main_95AdventureCode.GDBackgroundObjects1= [];
gdjs.Main_95AdventureCode.GDBackgroundObjects2= [];
gdjs.Main_95AdventureCode.GDBackgroundObjects3= [];
gdjs.Main_95AdventureCode.GDMapObjects1= [];
gdjs.Main_95AdventureCode.GDMapObjects2= [];
gdjs.Main_95AdventureCode.GDMapObjects3= [];
gdjs.Main_95AdventureCode.GDMenu_9595XObjects1= [];
gdjs.Main_95AdventureCode.GDMenu_9595XObjects2= [];
gdjs.Main_95AdventureCode.GDMenu_9595XObjects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects3= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects2= [];
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects3= [];
gdjs.Main_95AdventureCode.GDreObjects1= [];
gdjs.Main_95AdventureCode.GDreObjects2= [];
gdjs.Main_95AdventureCode.GDreObjects3= [];
gdjs.Main_95AdventureCode.GDre2Objects1= [];
gdjs.Main_95AdventureCode.GDre2Objects2= [];
gdjs.Main_95AdventureCode.GDre2Objects3= [];
gdjs.Main_95AdventureCode.GDFadeInObjects1= [];
gdjs.Main_95AdventureCode.GDFadeInObjects2= [];
gdjs.Main_95AdventureCode.GDFadeInObjects3= [];


gdjs.Main_95AdventureCode.mapOfGDgdjs_9546Main_959595AdventureCode_9546GDFadeInObjects1Objects = Hashtable.newFrom({"FadeIn": gdjs.Main_95AdventureCode.GDFadeInObjects1});
gdjs.Main_95AdventureCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level1", "Unlocked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level2", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level3", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level4", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level5", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level6", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level7", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level8", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level9", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level10", "Locked");
}
}

}


};gdjs.Main_95AdventureCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1 */
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1 */
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1 */
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1 */
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1 */
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1 */
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1 */
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1 */
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1 */
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1 */
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level1", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level1"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level1")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level2", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level2"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level2")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level3", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level3"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level3")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level4", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level4"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level4")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level5", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level5"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level5")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level6", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level6"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level6")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level7", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level7"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level7")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level8", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level8"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level8")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level9", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level9"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level9")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level10", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level10"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level10")));
}
}
}

}


};gdjs.Main_95AdventureCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.storage.elementExistsInJSONFile("LevelStatus", "Level1"));
if (isConditionTrue_0) {

{ //Subevents
gdjs.Main_95AdventureCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.storage.elementExistsInJSONFile("LevelStatus", "Level1");
if (isConditionTrue_0) {

{ //Subevents
gdjs.Main_95AdventureCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Main_95AdventureCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_1"), gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cut1", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_2"), gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelPuzle1", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_3"), gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level_Forest_1", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_4"), gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "BonusLevel_Forest", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_5"), gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level_Forest_2", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_6"), gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelPuzle2", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_7"), gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level_Volcano_1", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_8"), gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelPuzle3", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_9"), gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level_Ice_1", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("B_lvl_10"), gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].getVariables().getFromIndex(0)) == "Unlocked" ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[k] = gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelPuzle4", false);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


};gdjs.Main_95AdventureCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level1", "Unlocked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level2", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level3", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level4", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level5", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level6", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level7", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level8", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level9", "Locked");
}
{gdjs.evtTools.storage.writeStringInJSONFile("LevelStatus", "Level10", "Locked");
}
}

}


};gdjs.Main_95AdventureCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("B_lvl_1"), gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_10"), gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_2"), gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_3"), gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_4"), gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_5"), gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_6"), gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_7"), gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_8"), gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_9"), gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1);
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level1", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level1"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level1")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level2", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level2"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level2")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level3", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level3"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level3")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level4", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level4"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level4")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level5", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level5"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level5")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level6", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level6"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level6")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level7", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level7"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level7")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level8", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level8"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level8")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level9", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level9"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level9")));
}
}
{gdjs.evtTools.storage.readStringFromJSONFile("LevelStatus", "Level10", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level10"));
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].returnVariable(gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].getVariables().getFromIndex(0)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0).getChild("Level10")));
}
}
}

}


};gdjs.Main_95AdventureCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.storage.elementExistsInJSONFile("LevelStatus", "Level1"));
if (isConditionTrue_0) {

{ //Subevents
gdjs.Main_95AdventureCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.storage.elementExistsInJSONFile("LevelStatus", "Level1");
if (isConditionTrue_0) {

{ //Subevents
gdjs.Main_95AdventureCode.eventsList5(runtimeScene);} //End of subevents
}

}


};gdjs.Main_95AdventureCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("re2"), gdjs.Main_95AdventureCode.GDre2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDre2Objects1.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDre2Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDre2Objects1[k] = gdjs.Main_95AdventureCode.GDre2Objects1[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDre2Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.storage.clearJSONFile("LevelStatus");
}

{ //Subevents
gdjs.Main_95AdventureCode.eventsList6(runtimeScene);} //End of subevents
}

}


};gdjs.Main_95AdventureCode.mapOfGDgdjs_9546Main_959595AdventureCode_9546GDre2Objects1Objects = Hashtable.newFrom({"re2": gdjs.Main_95AdventureCode.GDre2Objects1});
gdjs.Main_95AdventureCode.asyncCallback69796700 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Main_95AdventureCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("re2"), gdjs.Main_95AdventureCode.GDre2Objects2);

{for(var i = 0, len = gdjs.Main_95AdventureCode.GDre2Objects2.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDre2Objects2[i].deleteFromScene(runtimeScene);
}
}
gdjs.Main_95AdventureCode.localVariables.length = 0;
}
gdjs.Main_95AdventureCode.idToCallbackMap.set(69796700, gdjs.Main_95AdventureCode.asyncCallback69796700);
gdjs.Main_95AdventureCode.eventsList8 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Main_95AdventureCode.localVariables);
for (const obj of gdjs.Main_95AdventureCode.GDre2Objects1) asyncObjectsList.addObject("re2", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Main_95AdventureCode.asyncCallback69796700(runtimeScene, asyncObjectsList)), 69796700, asyncObjectsList);
}
}

}


};gdjs.Main_95AdventureCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("B_lvl_1"), gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_10"), gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_2"), gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_3"), gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_4"), gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_5"), gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_6"), gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_7"), gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_8"), gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_9"), gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1);
gdjs.Main_95AdventureCode.GDFadeInObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Main_95AdventureCode.mapOfGDgdjs_9546Main_959595AdventureCode_9546GDFadeInObjects1Objects, 0, 0, "GUI");
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDFadeInObjects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDFadeInObjects1[i].getBehavior("Resizable").setWidth(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene));
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDFadeInObjects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDFadeInObjects1[i].getBehavior("Resizable").setHeight(gdjs.evtTools.window.getGameResolutionHeight(runtimeScene));
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDFadeInObjects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDFadeInObjects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeIn", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1.5, true);
}
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "assets/Main_Menu_Sound.ogg", true, 50, 1);
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "assets/pages.ogg", false, 100, 1);
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}

{ //Subevents
gdjs.Main_95AdventureCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("B_lvl_1"), gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_10"), gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_2"), gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_3"), gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_4"), gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_5"), gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_6"), gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_7"), gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_8"), gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1);
gdjs.copyArray(runtimeScene.getObjects("B_lvl_9"), gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1);
{for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1[i].getVariables().get("status"))));
}
for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1[i].getVariables().get("status"))));
}
for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1[i].getVariables().get("status"))));
}
for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1[i].getVariables().get("status"))));
}
for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1[i].getVariables().get("status"))));
}
for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1[i].getVariables().get("status"))));
}
for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1[i].getVariables().get("status"))));
}
for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1[i].getVariables().get("status"))));
}
for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1[i].getVariables().get("status"))));
}
for(var i = 0, len = gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length ;i < len;++i) {
    gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1[i].getVariables().get("status"))));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Background"), gdjs.Main_95AdventureCode.GDBackgroundObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Main_95AdventureCode.GDBackgroundObjects1.length === 0 ) ? 0 :gdjs.Main_95AdventureCode.GDBackgroundObjects1[0].getAABBCenterX()), "", 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Menu_X"), gdjs.Main_95AdventureCode.GDMenu_9595XObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDMenu_9595XObjects1.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDMenu_9595XObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDMenu_9595XObjects1[k] = gdjs.Main_95AdventureCode.GDMenu_9595XObjects1[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDMenu_9595XObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main_Menu", false);
}
}

}


{


gdjs.Main_95AdventureCode.eventsList3(runtimeScene);
}


{


gdjs.Main_95AdventureCode.eventsList7(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("re"), gdjs.Main_95AdventureCode.GDreObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_95AdventureCode.GDreObjects1.length;i<l;++i) {
    if ( gdjs.Main_95AdventureCode.GDreObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_95AdventureCode.GDreObjects1[k] = gdjs.Main_95AdventureCode.GDreObjects1[i];
        ++k;
    }
}
gdjs.Main_95AdventureCode.GDreObjects1.length = k;
if (isConditionTrue_0) {
gdjs.Main_95AdventureCode.GDre2Objects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Main_95AdventureCode.mapOfGDgdjs_9546Main_959595AdventureCode_9546GDre2Objects1Objects, 588, 153, "");
}

{ //Subevents
gdjs.Main_95AdventureCode.eventsList8(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Main_95AdventureCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Main_95AdventureCode.GDBackgroundObjects1.length = 0;
gdjs.Main_95AdventureCode.GDBackgroundObjects2.length = 0;
gdjs.Main_95AdventureCode.GDBackgroundObjects3.length = 0;
gdjs.Main_95AdventureCode.GDMapObjects1.length = 0;
gdjs.Main_95AdventureCode.GDMapObjects2.length = 0;
gdjs.Main_95AdventureCode.GDMapObjects3.length = 0;
gdjs.Main_95AdventureCode.GDMenu_9595XObjects1.length = 0;
gdjs.Main_95AdventureCode.GDMenu_9595XObjects2.length = 0;
gdjs.Main_95AdventureCode.GDMenu_9595XObjects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects3.length = 0;
gdjs.Main_95AdventureCode.GDreObjects1.length = 0;
gdjs.Main_95AdventureCode.GDreObjects2.length = 0;
gdjs.Main_95AdventureCode.GDreObjects3.length = 0;
gdjs.Main_95AdventureCode.GDre2Objects1.length = 0;
gdjs.Main_95AdventureCode.GDre2Objects2.length = 0;
gdjs.Main_95AdventureCode.GDre2Objects3.length = 0;
gdjs.Main_95AdventureCode.GDFadeInObjects1.length = 0;
gdjs.Main_95AdventureCode.GDFadeInObjects2.length = 0;
gdjs.Main_95AdventureCode.GDFadeInObjects3.length = 0;

gdjs.Main_95AdventureCode.eventsList9(runtimeScene);
gdjs.Main_95AdventureCode.GDBackgroundObjects1.length = 0;
gdjs.Main_95AdventureCode.GDBackgroundObjects2.length = 0;
gdjs.Main_95AdventureCode.GDBackgroundObjects3.length = 0;
gdjs.Main_95AdventureCode.GDMapObjects1.length = 0;
gdjs.Main_95AdventureCode.GDMapObjects2.length = 0;
gdjs.Main_95AdventureCode.GDMapObjects3.length = 0;
gdjs.Main_95AdventureCode.GDMenu_9595XObjects1.length = 0;
gdjs.Main_95AdventureCode.GDMenu_9595XObjects2.length = 0;
gdjs.Main_95AdventureCode.GDMenu_9595XObjects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95951Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95952Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95953Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95954Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95955Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95956Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95957Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95958Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_95959Objects3.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects1.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects2.length = 0;
gdjs.Main_95AdventureCode.GDB_9595lvl_959510Objects3.length = 0;
gdjs.Main_95AdventureCode.GDreObjects1.length = 0;
gdjs.Main_95AdventureCode.GDreObjects2.length = 0;
gdjs.Main_95AdventureCode.GDreObjects3.length = 0;
gdjs.Main_95AdventureCode.GDre2Objects1.length = 0;
gdjs.Main_95AdventureCode.GDre2Objects2.length = 0;
gdjs.Main_95AdventureCode.GDre2Objects3.length = 0;
gdjs.Main_95AdventureCode.GDFadeInObjects1.length = 0;
gdjs.Main_95AdventureCode.GDFadeInObjects2.length = 0;
gdjs.Main_95AdventureCode.GDFadeInObjects3.length = 0;


return;

}

gdjs['Main_95AdventureCode'] = gdjs.Main_95AdventureCode;
