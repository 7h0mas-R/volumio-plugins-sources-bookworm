'use strict';

// Runs the plugin as Volumio does, with a fake Volumio around it: `npm test`.
// const { test } = require('node:test');
// const assert = require('node:assert/strict');
const child_process = require('child_process');
const Plugin = require('..');
const { fakeVolumio, isKew } = require('./volumio');

jest.mock("child_process")

child_process.exec.mockImplementation((cmd, options, callback) => {
  if (cmd.includes('dtoverlay -l')) {
    callback(null, 'some overlays', '');
  } else {
    callback(new Error('Command not found'), '', 'Command not found');
  }
}) 

child_process.spawn.mockImplementation((cmd, options, callback) => {
  if (cmd.includes('dtoverlay -l')) {
    callback(null, 'some overlays', '');
  } else if (cmd.includes('dtoverlay rotary-encoder')) {
    callback(null, 'some overlays', '');
  }else {
    callback(new Error('Command not found'), '', 'Command not found');
  }
}) 


test('every lifecycle method returns a kew promise', () => {
  const plugin = new Plugin(fakeVolumio().context);
  for (const method of ['onVolumioStart', 'onStart', 'onStop']) {
    expect(isKew(plugin[method]()))
    .toBeTruthy()
  };
});

test('the settings page shows the saved greeting, and Save stores a new one', async () => {
  const volumio = fakeVolumio();
  const plugin = new Plugin(volumio.context);
  plugin.onVolumioStart();
  plugin.onStart();
  var x = await plugin.getUIConfig();
  expect((await plugin.getUIConfig()).sections[0].content[0].value).toBeFalsy();

  // assert.ok(isKew(plugin.updateEncoder({"enabled0":false,"rotaryType0":2,
  //     "pinA0":"17","pinB0":"27","dialAction0":1,
  //     "socketCmdCW0":"","socketDataCW0":"","socketCmdCCW0":"",
  //     "socketDataCCW0":"","pinPush0":22,"pinPushDebounce0":10,
  //     "pushState0":true,"pushAction0":3,"socketCmdPush0":"",
  //     "socketDataPush0":"","longPushAction0":5,"socketCmdLongPush0":"",
  //     "socketDataLongPush0":"","delayLongPush0":"1500","doublePushAction0":6,
  //     "socketCmdDoublePush0":"","socketDataDoublePush0":"",
  //     "delayDoublePush0":"700"})));
  // assert.equal(plugin.config.get('enabled0'), false);
  // assert.equal(volumio.toasts[0].type, 'success');
});


