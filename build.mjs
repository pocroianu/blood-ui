import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdtempSync,readdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const dir = mkdtempSync(join(tmpdir(),'blood_ui-'))
const run = (tool,...args)=>execFileSync(tool,args,{stdio:'inherit'})
const blood = process.env.BLOOD || 'blood'
run(blood,'check')
run(blood,'test','--engine','vm')
run(blood,'build','--target','wasm32-unknown-unknown','--emit','ir','-o',dir)

// Export only the pure numeric functions.
const parts = ['declare void @llvm.trap()',
  'declare { i32, i1 } @llvm.usub.with.overflow.i32(i32,i32)',
  'declare { i32, i1 } @llvm.umul.with.overflow.i32(i32,i32)',
  'declare { i32, i1 } @llvm.uadd.with.overflow.i32(i32,i32)']
for (const file of readdirSync(dir).filter(f=>f.endsWith('.ll'))) {
  const ir = readFileSync(join(dir,file),'utf8')
  for (const [body] of ir.matchAll(/^define internal fastcc noundef i32 @blood\$blood_ui_blood_ui\.(snap|toggle|scale|tween)\$[^\n]*\n[\s\S]*?^}/gm)) {
    parts.push(body.replace(/internal fastcc noundef i32 @[^.]+\.(\w+)\$\w+/, 'i32 @$1')
      .replace(/ #\d+/g,'').replace(/, !prof !\d+/g,'')
      .replace(/call void @__blood_trap_\w+_id\([^)]+\)/g,'call void @llvm.trap()'))
  }
}
if(parts.length !== 8) throw Error('Expected Blood 0.0.26 control IR')
const source = join(dir,'controls.ll')
writeFileSync(source,parts.join('\n'))
run('uvx','--from','ziglang==0.15.2','python','-m','ziglang','cc','-target','wasm32-freestanding',
  '-nostdlib','-Wl,-z,stack-size=0','-Oz','-Wl,--no-entry', ...['snap','toggle','scale','tween'].map(name=>'-Wl,--export='+name),'-Wl,--strip-all',source,'-o','core.wasm')

run(process.execPath,'node_modules/binaryen/bin/wasm2js','core.wasm','-O3','-o','core.js')
