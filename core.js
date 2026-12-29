var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1048576, "PHN0ZC5ydD4AAAAA9P///w==");
}
function wasm2js_trap() { throw new Error('abort'); }

function asmFunc(imports) {
 var buffer = new ArrayBuffer(1114112);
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
 function $1($0, $1_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  if (!$1_1) {
   return 0
  }
  if ($0 >>> 0 >= $1_1 >>> 0) {
   return 1e4
  }
  $0 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0, 1e4);
  folding_inner0 : {
   block : {
    if (!i64toi32_i32$HIGH_BITS) {
     $2_1 = $0 + ($1_1 >>> 1 | 0) | 0;
     if ($0 >>> 0 > $2_1 >>> 0) {
      break block
     }
     return ($2_1 >>> 0) / ($1_1 >>> 0) | 0;
    }
    HEAP32[262210] = 1;
    HEAP32[262211] = 17;
    break folding_inner0;
   }
   HEAP32[262210] = 1;
   HEAP32[262211] = 16;
  }
  HEAP32[262212] = 1895115417;
  HEAP32[262213] = 0;
  wasm2js_trap();
 }

 function $2($0, $1_1, $2_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  if (!$2_1) {
   return 0
  }
  $3_1 = ($1_1 >>> 0) / ($2_1 >>> 0) | 0;
  if ($0 >>> 0 >= $1_1 >>> 0) {
   return Math_imul($2_1, $3_1) | 0
  }
  $1_1 = ($2_1 >>> 1 | 0) + $0 | 0;
  if ($0 >>> 0 <= $1_1 >>> 0) {
   $0 = ($1_1 >>> 0) / ($2_1 >>> 0) | 0;
   return Math_imul($0 >>> 0 < $3_1 >>> 0 ? $0 : $3_1, $2_1) | 0;
  }
  HEAP32[262210] = 1;
  HEAP32[262211] = 24;
  HEAP32[262212] = 1370086823;
  HEAP32[262213] = 0;
  wasm2js_trap();
 }

 function $3($0, $1_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  return ($1_1 ? $0 : !$0) | 0;
 }

 function $4($0, $1_1, $2_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  folding_inner0 : {
   block : {
    if ($2_1 >>> 0 > 999) {
     $2_1 = $1_1;
     break block;
    }
    $2_1 = 1e3 - $2_1 | 0;
    $2_1 = (Math_imul($2_1, $2_1) >>> 0) / 1e3 | 0;
    block1 : {
     if ($0 >>> 0 <= $1_1 >>> 0) {
      $0 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($1_1 - $0 | 0, $2_1);
      if (!i64toi32_i32$HIGH_BITS) {
       break block1
      }
      HEAP32[262210] = 1;
      HEAP32[262211] = 34;
      break folding_inner0;
     }
     $0 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0 - $1_1 | 0, $2_1);
     if (!i64toi32_i32$HIGH_BITS) {
      $2_1 = (($0 >>> 0) / 1e3 | 0) + $1_1 | 0;
      if ($2_1 >>> 0 >= $1_1 >>> 0) {
       break block
      }
      HEAP32[262210] = 1;
      HEAP32[262211] = 22;
      break folding_inner0;
     }
     HEAP32[262210] = 1;
     HEAP32[262211] = 25;
     break folding_inner0;
    }
    $2_1 = $1_1 - (($0 >>> 0) / 1e3 | 0) | 0;
    if ($2_1 >>> 0 <= $1_1 >>> 0) {
     break block
    }
    HEAP32[262210] = 1;
    HEAP32[262211] = 31;
    break folding_inner0;
   }
   return $2_1 | 0;
  }
  HEAP32[262212] = 671132732;
  HEAP32[262213] = 0;
  wasm2js_trap();
 }

 function _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = $1_1 >>> 16 | 0;
  $3_1 = $0 >>> 16 | 0;
  $1_1 = $1_1 & 65535;
  $0 = $0 & 65535;
  $4_1 = Math_imul($1_1, $0);
  $1_1 = ($4_1 >>> 16 | 0) + Math_imul($1_1, $3_1) | 0;
  $0 = ($1_1 & 65535) + Math_imul($0, $2_1) | 0;
  i64toi32_i32$HIGH_BITS = Math_imul($2_1, $3_1) + ($1_1 >>> 16 | 0) + ($0 >>> 16) | 0;
  return $4_1 & 65535 | $0 << 16;
 }

 bufferView = HEAPU8;
 initActiveSegments(imports);
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }

 return {
  "scale": $1,
  "snap": $2,
  "toggle": $3,
  "tween": $4
 };
}

var retasmFunc = asmFunc({
});
export var scale = retasmFunc.scale;
export var snap = retasmFunc.snap;
export var toggle = retasmFunc.toggle;
export var tween = retasmFunc.tween;
