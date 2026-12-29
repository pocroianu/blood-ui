
  var bufferView;
function wasm2js_trap() { throw new Error('abort'); }

function asmFunc(imports) {
 var buffer = new ArrayBuffer(0);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var i64toi32_i32$HIGH_BITS = 0;
 function $0($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  if (!$1_1) {
   return 0
  }
  if ($0_1 >>> 0 >= $1_1 >>> 0) {
   return 1e4
  }
  $0_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0_1, 1e4);
  block2 : {
   if (i64toi32_i32$HIGH_BITS) {
    break block2
   }
   $2_1 = $0_1 + ($1_1 >>> 1 | 0) | 0;
   if ($0_1 >>> 0 > $2_1 >>> 0) {
    break block2
   }
   return ($2_1 >>> 0) / ($1_1 >>> 0) | 0;
  }
  wasm2js_trap();
 }
 
 function $1($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  if (!$2_1) {
   return 0
  }
  $3_1 = ($1_1 >>> 0) / ($2_1 >>> 0) | 0;
  if ($0_1 >>> 0 >= $1_1 >>> 0) {
   return Math_imul($2_1, $3_1) | 0
  }
  $1_1 = $0_1;
  $0_1 = ($2_1 >>> 1 | 0) + $0_1 | 0;
  if ($1_1 >>> 0 > $0_1 >>> 0) {
   wasm2js_trap()
  }
  $0_1 = ($0_1 >>> 0) / ($2_1 >>> 0) | 0;
  return Math_imul($0_1 >>> 0 < $3_1 >>> 0 ? $0_1 : $3_1, $2_1) | 0;
 }
 
 function $2($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return ($1_1 ? $0_1 : !$0_1) | 0;
 }
 
 function $3($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  block1 : {
   if ($2_1 >>> 0 >= 1e3) {
    $2_1 = $1_1;
    break block1;
   }
   $2_1 = 1e3 - $2_1 | 0;
   $2_1 = (Math_imul($2_1, $2_1) >>> 0) / 1e3 | 0;
   block4 : {
    block3 : {
     if ($0_1 >>> 0 <= $1_1 >>> 0) {
      $0_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($1_1 - $0_1 | 0, $2_1);
      if (!i64toi32_i32$HIGH_BITS) {
       break block3
      }
      break block4;
     }
     $0_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0_1 - $1_1 | 0, $2_1);
     if (i64toi32_i32$HIGH_BITS) {
      break block4
     }
     $2_1 = (($0_1 >>> 0) / 1e3 | 0) + $1_1 | 0;
     if ($2_1 >>> 0 >= $1_1 >>> 0) {
      break block1
     }
     break block4;
    }
    $2_1 = $1_1 - (($0_1 >>> 0) / 1e3 | 0) | 0;
    if ($2_1 >>> 0 <= $1_1 >>> 0) {
     break block1
    }
   }
   wasm2js_trap();
  }
  return $2_1 | 0;
 }
 
 function _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4 = 0;
  $2_1 = $1_1 >>> 16 | 0;
  $3_1 = $0_1 >>> 16 | 0;
  $1_1 = $1_1 & 65535;
  $0_1 = $0_1 & 65535;
  $4 = Math_imul($1_1, $0_1);
  $1_1 = ($4 >>> 16 | 0) + Math_imul($1_1, $3_1) | 0;
  $0_1 = ($1_1 & 65535) + Math_imul($0_1, $2_1) | 0;
  i64toi32_i32$HIGH_BITS = Math_imul($2_1, $3_1) + ($1_1 >>> 16 | 0) + ($0_1 >>> 16) | 0;
  return $4 & 65535 | $0_1 << 16;
 }
 
 bufferView = HEAPU8;
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages <= newPages) && (newPages < 65536)) {
   if (oldPages < newPages) {
    var newBuffer = new ArrayBuffer(newPages << 16);
    var newHEAP8 = new Int8Array(newBuffer);
    newHEAP8.set(HEAP8);
    HEAP8 = new Int8Array(newBuffer);
    HEAP16 = new Int16Array(newBuffer);
    HEAP32 = new Int32Array(newBuffer);
    HEAPU8 = new Uint8Array(newBuffer);
    HEAPU16 = new Uint16Array(newBuffer);
    HEAPU32 = new Uint32Array(newBuffer);
    HEAPF32 = new Float32Array(newBuffer);
    HEAPF64 = new Float64Array(newBuffer);
    buffer = newBuffer;
    bufferView = HEAPU8;
   }
   return oldPages;
  }
  return -1;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "scale": $0, 
  "snap": $1, 
  "toggle": $2, 
  "tween": $3
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var scale = retasmFunc.scale;
export var snap = retasmFunc.snap;
export var toggle = retasmFunc.toggle;
export var tween = retasmFunc.tween;
