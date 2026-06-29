import test from 'node:test';
import assert from 'node:assert/strict';
import { auditRenovateConfig, formatReport } from '../src/index.js';
test('passes complete strict renovate config',()=>{const r=auditRenovateConfig('examples/good',{profile:'strict',failOnWarning:true}); assert.equal(r.ok,true); assert.equal(r.grade,'A')});
test('fails missing renovate config',()=>{const r=auditRenovateConfig('missing-dir'); assert.equal(r.ok,false); assert.match(r.errors.join('\n'),/Missing renovate/) });
test('flags disabled and risky automerge',()=>{const r=auditRenovateConfig('examples/bad'); assert.equal(r.ok,false); assert.match(r.errors.join('\n'),/disabled/); assert.match(r.warnings.join('\n'),/automerge/) });
test('warns missing package rules',()=>{const r=auditRenovateConfig({file:'renovate.json',config:{extends:['config:recommended'],timezone:'UTC',schedule:['before 5am'],labels:['deps']}}); assert.match(r.warnings.join('\n'),/packageRules/) });
test('formats reports',()=>{const r=auditRenovateConfig('examples/good'); assert.doesNotThrow(()=>JSON.parse(formatReport(r,'json'))); assert.match(formatReport(r,'markdown'),/Renovate Config Doctor Report/) });
