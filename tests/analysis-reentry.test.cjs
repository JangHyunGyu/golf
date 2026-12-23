'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'analysis.js'), 'utf8');

// 실제 runAnalysis 본문만 떼어 가짜 화면·API와 함께 실행
function setup(beforeSend) {
  const start = source.indexOf('async function runAnalysis()');
  const end = source.indexOf('function closeModal()', start);
  assert.ok(start >= 0 && end > start, 'runAnalysis source not found');

  const element = () => ({ style: {}, disabled: false, value: 'driver', innerHTML: '', textContent: '', querySelector: () => null, addEventListener() {} });
  const elements = {};
  const calls = [];
  const reply = (body) => ({ ok: true, status: 200, json: async () => body, text: async () => JSON.stringify(body) });
  const context = vm.createContext({
    window: { GolfCredits: { beforeSend, refresh() {} } },
    document: {
      body: element(),
      getElementById: (id) => (elements[id] ||= element()),
      querySelector: (selector) => (elements[selector] ||= element())
    },
    videoInput: { files: [{ name: 'swing.mp4', size: 10, lastModified: 1 }] },
    analyzeBtn: element(),
    resultModal: element(),
    modalTitle: element(),
    modalBody: element(),
    modalFooter: element(),
    modalCloseBtn: element(),
    ANALYSIS_CONFIG: { messages: {}, generatePrompt: () => 'prompt' },
    isAnalyzing: false,
    lastUploadedFileMetadata: null,
    lastUploadedFileUri: null,
    lastUploadedServerFileName: null,
    makeGolfTurnId: () => `turn-${calls.length}`,
    setModalStep() {},
    analysisApiUrl: (_base, action) => action,
    videoMimeType: () => 'video/mp4',
    uploadVideoInChunks: async () => { calls.push('upload'); return { fileUri: 'uri', fileName: 'name' }; },
    fetchGolfAuthorized: async (action) => { calls.push(action); return reply({ choices: [{ message: { content: '{}' } }] }); },
    fetchWithTimeout: async (action) => { calls.push(action); return reply({ state: 'ACTIVE', id: 'saved' }); },
    parseAnalysisPayload: JSON.parse,
    renderJsonAnalysis: () => 'result',
    alert(message) { throw new Error(message); },
    console: { log() {}, warn() {}, error() {} }
  });
  vm.runInContext(source.slice(start, end), context);
  return { context, calls };
}

test('double click during the balance check starts only one analysis', async () => {
  let release;
  let checks = 0;
  const { context, calls } = setup(() => {
    checks += 1;
    return new Promise((resolve) => { release = resolve; });
  });
  const first = context.runAnalysis();
  const second = context.runAnalysis();
  assert.equal(context.analyzeBtn.disabled, true);
  assert.equal(context.videoInput.disabled, true);
  release(true);
  await Promise.all([first, second]);
  assert.equal(checks, 1);
  assert.deepEqual(calls, ['init', 'upload', 'check_status', 'analyze', 'save_result']);
  assert.equal(context.isAnalyzing, false);
  assert.equal(context.analyzeBtn.disabled, false);
  assert.equal(context.videoInput.disabled, false);
});

test('a refused or failed balance check re-enables the analyze button', async () => {
  const refused = setup(async () => false);
  await refused.context.runAnalysis();
  const failed = setup(async () => { throw new Error('offline'); });
  await assert.rejects(failed.context.runAnalysis(), /offline/);
  for (const { context, calls } of [refused, failed]) {
    assert.deepEqual(calls, []);
    assert.equal(context.isAnalyzing, false);
    assert.equal(context.analyzeBtn.disabled, false);
    assert.equal(context.videoInput.disabled, false);
  }
});
