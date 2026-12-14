gdjs.CidadeCode = {};
gdjs.CidadeCode.localVariables = [];
gdjs.CidadeCode.idToCallbackMap = new Map();
gdjs.CidadeCode.GDPlayerFlappyObjects1= [];
gdjs.CidadeCode.GDPlayerFlappyObjects2= [];
gdjs.CidadeCode.GDPipeObjects1= [];
gdjs.CidadeCode.GDPipeObjects2= [];
gdjs.CidadeCode.GDCoinObjects1= [];
gdjs.CidadeCode.GDCoinObjects2= [];
gdjs.CidadeCode.GDScoreTextObjects1= [];
gdjs.CidadeCode.GDScoreTextObjects2= [];
gdjs.CidadeCode.GDLoseTextObjects1= [];
gdjs.CidadeCode.GDLoseTextObjects2= [];
gdjs.CidadeCode.GDFundoObjects1= [];
gdjs.CidadeCode.GDFundoObjects2= [];
gdjs.CidadeCode.GDPlayerObjects1= [];
gdjs.CidadeCode.GDPlayerObjects2= [];
gdjs.CidadeCode.GDLimiteRIGHTObjects1= [];
gdjs.CidadeCode.GDLimiteRIGHTObjects2= [];
gdjs.CidadeCode.GDLimiteLEFTObjects1= [];
gdjs.CidadeCode.GDLimiteLEFTObjects2= [];
gdjs.CidadeCode.GDLimiteTOPObjects1= [];
gdjs.CidadeCode.GDLimiteTOPObjects2= [];
gdjs.CidadeCode.GDLimiteBOTTONObjects1= [];
gdjs.CidadeCode.GDLimiteBOTTONObjects2= [];
gdjs.CidadeCode.GDPlatafrormaObjects1= [];
gdjs.CidadeCode.GDPlatafrormaObjects2= [];
gdjs.CidadeCode.GDMoveJoystickObjects1= [];
gdjs.CidadeCode.GDMoveJoystickObjects2= [];
gdjs.CidadeCode.GDJumpButtonObjects1= [];
gdjs.CidadeCode.GDJumpButtonObjects2= [];


gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects = Hashtable.newFrom({"Pipe": gdjs.CidadeCode.GDPipeObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects = Hashtable.newFrom({"Pipe": gdjs.CidadeCode.GDPipeObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.CidadeCode.GDCoinObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects = Hashtable.newFrom({"Pipe": gdjs.CidadeCode.GDPipeObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects = Hashtable.newFrom({"Pipe": gdjs.CidadeCode.GDPipeObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.CidadeCode.GDCoinObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPlayerFlappyObjects1Objects = Hashtable.newFrom({"PlayerFlappy": gdjs.CidadeCode.GDPlayerFlappyObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.CidadeCode.GDCoinObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPlayerFlappyObjects1Objects = Hashtable.newFrom({"PlayerFlappy": gdjs.CidadeCode.GDPlayerFlappyObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects = Hashtable.newFrom({"Pipe": gdjs.CidadeCode.GDPipeObjects1});
gdjs.CidadeCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoseText"), gdjs.CidadeCode.GDLoseTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerFlappy"), gdjs.CidadeCode.GDPlayerFlappyObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.CidadeCode.GDScoreTextObjects1);
gdjs.CidadeCode.GDCoinObjects1.length = 0;

gdjs.CidadeCode.GDPipeObjects1.length = 0;

{for(var i = 0, len = gdjs.CidadeCode.GDLoseTextObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDLoseTextObjects1[i].hide();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{for(var i = 0, len = gdjs.CidadeCode.GDPlayerFlappyObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDPlayerFlappyObjects1[i].returnVariable(gdjs.CidadeCode.GDPlayerFlappyObjects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.CidadeCode.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDScoreTextObjects1[i].getBehavior("Text").setText("AVIÕES DE PAPEL COLETADOS:  " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber()));
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Spawn");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects, 1100, -1185, "");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects, 1100, 1185, "");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDCoinObjects1Objects, 1118, 938, "");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PlayerFlappy"), gdjs.CidadeCode.GDPlayerFlappyObjects1);
{for(var i = 0, len = gdjs.CidadeCode.GDPlayerFlappyObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDPlayerFlappyObjects1[i].returnVariable(gdjs.CidadeCode.GDPlayerFlappyObjects1[i].getVariables().getFromIndex(0)).setNumber(-650);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PlayerFlappy"), gdjs.CidadeCode.GDPlayerFlappyObjects1);
{for(var i = 0, len = gdjs.CidadeCode.GDPlayerFlappyObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDPlayerFlappyObjects1[i].returnVariable(gdjs.CidadeCode.GDPlayerFlappyObjects1[i].getVariables().getFromIndex(0)).add(1800 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
{for(var i = 0, len = gdjs.CidadeCode.GDPlayerFlappyObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDPlayerFlappyObjects1[i].setY(gdjs.CidadeCode.GDPlayerFlappyObjects1[i].getY() + (gdjs.CidadeCode.GDPlayerFlappyObjects1[i].getVariables().getFromIndex(0).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.CidadeCode.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pipe"), gdjs.CidadeCode.GDPipeObjects1);
{for(var i = 0, len = gdjs.CidadeCode.GDPipeObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDPipeObjects1[i].setX(gdjs.CidadeCode.GDPipeObjects1[i].getX() - (350 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.CidadeCode.GDCoinObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDCoinObjects1[i].setX(gdjs.CidadeCode.GDCoinObjects1[i].getX() - (350 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pipe"), gdjs.CidadeCode.GDPipeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDPipeObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDPipeObjects1[i].getX() < -100 ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDPipeObjects1[k] = gdjs.CidadeCode.GDPipeObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDPipeObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDPipeObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDPipeObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDPipeObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.CidadeCode.GDCoinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDCoinObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDCoinObjects1[i].getX() < -60 ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDCoinObjects1[k] = gdjs.CidadeCode.GDCoinObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDCoinObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDCoinObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDCoinObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


{
const variables = new gdjs.VariablesContainer();
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("GapY", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("TopY", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("BotY", variable);
}
gdjs.CidadeCode.localVariables.push(variables);
}
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Spawn") > 1.6;
}
if (isConditionTrue_0) {
gdjs.CidadeCode.GDCoinObjects1.length = 0;

gdjs.CidadeCode.GDPipeObjects1.length = 0;

{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Spawn");
}
{gdjs.CidadeCode.localVariables[0].getFromIndex(0).setNumber(gdjs.randomInRange(550, 1370));
}
{gdjs.CidadeCode.localVariables[0].getFromIndex(1).setNumber(gdjs.CidadeCode.localVariables[0].getFromIndex(0).getAsNumber() - 225 - 1920);
}
{gdjs.CidadeCode.localVariables[0].getFromIndex(2).setNumber(gdjs.CidadeCode.localVariables[0].getFromIndex(0).getAsNumber() + 225);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects, 1100, gdjs.CidadeCode.localVariables[0].getFromIndex(1).getAsNumber(), "");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects, 1100, gdjs.CidadeCode.localVariables[0].getFromIndex(2).getAsNumber(), "");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDCoinObjects1Objects, 1118, gdjs.CidadeCode.localVariables[0].getFromIndex(0).getAsNumber() - 22, "");
}
}
gdjs.CidadeCode.localVariables.pop();

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.CidadeCode.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerFlappy"), gdjs.CidadeCode.GDPlayerFlappyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPlayerFlappyObjects1Objects, gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDCoinObjects1Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDCoinObjects1 */
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.CidadeCode.GDScoreTextObjects1);
{for(var i = 0, len = gdjs.CidadeCode.GDCoinObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).add(1);
}
{for(var i = 0, len = gdjs.CidadeCode.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDScoreTextObjects1[i].getBehavior("Text").setText("AVIÕES DE PAPEL COLETADOS:  " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() >= 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "DeadTimer");
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Vitória", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PlayerFlappy"), gdjs.CidadeCode.GDPlayerFlappyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDPlayerFlappyObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDPlayerFlappyObjects1[i].getY() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDPlayerFlappyObjects1[k] = gdjs.CidadeCode.GDPlayerFlappyObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDPlayerFlappyObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoseText"), gdjs.CidadeCode.GDLoseTextObjects1);
/* Reuse gdjs.CidadeCode.GDPlayerFlappyObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDPlayerFlappyObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDPlayerFlappyObjects1[i].setY(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{for(var i = 0, len = gdjs.CidadeCode.GDLoseTextObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDLoseTextObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "DeadTimer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PlayerFlappy"), gdjs.CidadeCode.GDPlayerFlappyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDPlayerFlappyObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDPlayerFlappyObjects1[i].getY() > 1860 ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDPlayerFlappyObjects1[k] = gdjs.CidadeCode.GDPlayerFlappyObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDPlayerFlappyObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoseText"), gdjs.CidadeCode.GDLoseTextObjects1);
/* Reuse gdjs.CidadeCode.GDPlayerFlappyObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDPlayerFlappyObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDPlayerFlappyObjects1[i].setY(1860);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{for(var i = 0, len = gdjs.CidadeCode.GDLoseTextObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDLoseTextObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "DeadTimer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pipe"), gdjs.CidadeCode.GDPipeObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerFlappy"), gdjs.CidadeCode.GDPlayerFlappyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPlayerFlappyObjects1Objects, gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDPipeObjects1Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoseText"), gdjs.CidadeCode.GDLoseTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{for(var i = 0, len = gdjs.CidadeCode.GDLoseTextObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDLoseTextObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "DeadTimer");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "DeadTimer") > 1;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cidade", false);
}
}

}


};

gdjs.CidadeCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.CidadeCode.GDPlayerFlappyObjects1.length = 0;
gdjs.CidadeCode.GDPlayerFlappyObjects2.length = 0;
gdjs.CidadeCode.GDPipeObjects1.length = 0;
gdjs.CidadeCode.GDPipeObjects2.length = 0;
gdjs.CidadeCode.GDCoinObjects1.length = 0;
gdjs.CidadeCode.GDCoinObjects2.length = 0;
gdjs.CidadeCode.GDScoreTextObjects1.length = 0;
gdjs.CidadeCode.GDScoreTextObjects2.length = 0;
gdjs.CidadeCode.GDLoseTextObjects1.length = 0;
gdjs.CidadeCode.GDLoseTextObjects2.length = 0;
gdjs.CidadeCode.GDFundoObjects1.length = 0;
gdjs.CidadeCode.GDFundoObjects2.length = 0;
gdjs.CidadeCode.GDPlayerObjects1.length = 0;
gdjs.CidadeCode.GDPlayerObjects2.length = 0;
gdjs.CidadeCode.GDLimiteRIGHTObjects1.length = 0;
gdjs.CidadeCode.GDLimiteRIGHTObjects2.length = 0;
gdjs.CidadeCode.GDLimiteLEFTObjects1.length = 0;
gdjs.CidadeCode.GDLimiteLEFTObjects2.length = 0;
gdjs.CidadeCode.GDLimiteTOPObjects1.length = 0;
gdjs.CidadeCode.GDLimiteTOPObjects2.length = 0;
gdjs.CidadeCode.GDLimiteBOTTONObjects1.length = 0;
gdjs.CidadeCode.GDLimiteBOTTONObjects2.length = 0;
gdjs.CidadeCode.GDPlatafrormaObjects1.length = 0;
gdjs.CidadeCode.GDPlatafrormaObjects2.length = 0;
gdjs.CidadeCode.GDMoveJoystickObjects1.length = 0;
gdjs.CidadeCode.GDMoveJoystickObjects2.length = 0;
gdjs.CidadeCode.GDJumpButtonObjects1.length = 0;
gdjs.CidadeCode.GDJumpButtonObjects2.length = 0;

gdjs.CidadeCode.eventsList0(runtimeScene);
gdjs.CidadeCode.GDPlayerFlappyObjects1.length = 0;
gdjs.CidadeCode.GDPlayerFlappyObjects2.length = 0;
gdjs.CidadeCode.GDPipeObjects1.length = 0;
gdjs.CidadeCode.GDPipeObjects2.length = 0;
gdjs.CidadeCode.GDCoinObjects1.length = 0;
gdjs.CidadeCode.GDCoinObjects2.length = 0;
gdjs.CidadeCode.GDScoreTextObjects1.length = 0;
gdjs.CidadeCode.GDScoreTextObjects2.length = 0;
gdjs.CidadeCode.GDLoseTextObjects1.length = 0;
gdjs.CidadeCode.GDLoseTextObjects2.length = 0;
gdjs.CidadeCode.GDFundoObjects1.length = 0;
gdjs.CidadeCode.GDFundoObjects2.length = 0;
gdjs.CidadeCode.GDPlayerObjects1.length = 0;
gdjs.CidadeCode.GDPlayerObjects2.length = 0;
gdjs.CidadeCode.GDLimiteRIGHTObjects1.length = 0;
gdjs.CidadeCode.GDLimiteRIGHTObjects2.length = 0;
gdjs.CidadeCode.GDLimiteLEFTObjects1.length = 0;
gdjs.CidadeCode.GDLimiteLEFTObjects2.length = 0;
gdjs.CidadeCode.GDLimiteTOPObjects1.length = 0;
gdjs.CidadeCode.GDLimiteTOPObjects2.length = 0;
gdjs.CidadeCode.GDLimiteBOTTONObjects1.length = 0;
gdjs.CidadeCode.GDLimiteBOTTONObjects2.length = 0;
gdjs.CidadeCode.GDPlatafrormaObjects1.length = 0;
gdjs.CidadeCode.GDPlatafrormaObjects2.length = 0;
gdjs.CidadeCode.GDMoveJoystickObjects1.length = 0;
gdjs.CidadeCode.GDMoveJoystickObjects2.length = 0;
gdjs.CidadeCode.GDJumpButtonObjects1.length = 0;
gdjs.CidadeCode.GDJumpButtonObjects2.length = 0;


return;

}

gdjs['CidadeCode'] = gdjs.CidadeCode;
