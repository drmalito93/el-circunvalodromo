// server/limits.js
var limits = {
  "stages": {
    "javeriana-calle92-r2": {
      "length": 6360,
      "width": 7.6,
      "fastest": 157929,
      "ceiling": "63 85 99 110 119 126 133 140 145 151 156 161 165 165 145 118 95 103 113 118 103 109 118 126 133 140 145 151 151 136 120 127 134 141 146 152 156 154 128 128 135 141 147 152 153 154 159 163 168 172 175 179 183 186 190 193 196 199 202 202 202 193 177 181 184 188 191 194 197 200 202 202 188 168 145 143 144 145 147 128 96 103 113 121 127 122 102 112 115 111 120 127 131 117 100 102 111 120 125 116 109 118 126 129 111 110 119 127 128 134 138 129 124 131 138 144 149 152 151 156 157 138 140 144 138 138 144 149 154 155 139 145 145 121 114 122 130 136 140 127 96 107 115 109 86 89 99 110 119 123 121 128 130 109 116 124 131 138 144 149 153 146 119 86 85 95 106 115 114 120 128 135 141 147 152 157 161 166 170 174 178 181 185 188 191 194 188 168 146 132 139 145 150 155 160 164 169 170 155 145 151 156 159 153 147 153 158 162 166 171 175 178 179 177 171 172 159 135 139 144 150 155 160 164 168 172 176 178 169 168 172 176 176 159 134 104 105 115 123 130 137 142 140 131 138 144 149 154 159 160 141 113 101 111 115"
    },
    "calle92-javeriana-r2": {
      "length": 6320,
      "width": 7.6,
      "fastest": 158864,
      "ceiling": "63 85 87 89 102 112 121 129 135 142 147 152 151 142 147 153 155 144 116 91 104 114 122 130 136 139 137 143 149 154 159 163 167 172 175 170 148 122 129 136 142 147 153 157 162 166 171 174 178 179 164 149 154 159 162 160 151 156 161 165 169 173 175 170 163 139 131 137 143 149 154 159 163 168 172 176 179 183 186 190 193 192 173 151 125 114 123 128 123 93 93 91 100 111 120 127 134 141 142 137 141 131 115 124 130 129 122 121 90 82 84 98 108 103 102 112 121 129 134 127 94 103 113 122 129 136 142 148 153 155 151 156 158 144 138 144 146 146 151 156 161 161 140 123 130 137 143 146 138 113 116 124 131 132 114 120 128 130 107 97 96 108 117 125 126 109 118 120 113 121 129 136 136 106 106 116 124 131 136 138 143 148 154 158 163 167 171 175 179 183 186 189 193 193 190 193 196 199 202 202 202 202 202 202 202 202 202 202 196 177 156 137 138 141 146 147 141 144 149 154 151 148 152 148 126 132 138 144 149 152 150 153 143 115 101 112 117 107 102 112 121 128 135 141 147 152 152 128 99 107 117 125 131"
    },
    "calle92-calle72-r1": {
      "length": 2400,
      "width": 8.2,
      "fastest": 60015,
      "ceiling": "63 85 87 90 102 113 121 129 135 142 147 152 152 142 148 153 155 144 116 92 104 114 122 130 136 139 137 143 149 154 159 163 168 172 175 171 148 122 129 136 142 147 153 158 162 166 171 175 178 179 164 149 154 159 163 160 151 156 161 165 169 173 175 170 163 139 131 137 143 149 154 159 163 168 172 176 179 183 186 190 193 193 173 151 125 115 123 129 123 93 93 91 101 111 120 128"
    },
    "calle72-calle92-r1": {
      "length": 2360,
      "width": 8,
      "fastest": 57249,
      "ceiling": "63 85 93 82 87 98 109 116 114 122 130 136 142 148 153 158 162 167 171 175 179 182 186 189 192 194 184 163 140 134 140 146 151 156 161 165 170 170 150 147 152 157 159 148 149 154 159 163 167 172 175 179 176 177 172 172 154 134 140 146 151 156 161 165 169 173 177 178 165 169 173 176 175 154 128 96 107 117 125 132 138 142 134 133 139 145 151 156 160 160 135 106 103 113 117"
    },
    "calle72-javeriana-r1": {
      "length": 3920,
      "width": 8.2,
      "fastest": 101738,
      "ceiling": "63 85 99 110 119 121 116 124 130 129 122 122 90 82 84 98 108 103 102 113 121 129 134 127 94 104 114 122 130 136 142 148 153 155 151 156 158 144 138 144 146 146 151 156 161 161 140 123 130 137 143 146 138 113 116 124 132 132 114 121 128 130 107 97 96 108 117 125 126 109 118 120 113 121 129 136 136 106 106 116 124 131 136 138 143 149 154 158 163 167 171 175 179 183 186 189 193 193 190 193 196 199 202 202 202 202 202 202 202 202 202 202 196 177 156 137 138 141 147 147 141 144 149 154 151 148 152 148 126 132 138 144 150 152 150 153 143 115 101 112 117 107 102 112 121 128 135 141 147 152 152 128 100 107 117 125 131"
    },
    "javeriana-calle72-r1": {
      "length": 4e3,
      "width": 8,
      "fastest": 103185,
      "ceiling": "63 85 99 110 119 126 133 140 145 151 156 161 165 163 140 111 95 106 116 118 101 112 120 128 135 141 147 152 150 130 122 129 136 142 148 153 156 148 123 130 137 143 148 153 152 155 160 164 169 173 176 180 184 187 190 194 197 200 202 202 202 189 178 182 185 189 192 195 198 201 202 202 184 163 139 144 141 147 147 121 93 105 115 123 127 115 104 114 115 113 122 129 131 110 100 103 113 122 125 109 112 120 128 129 110 112 121 127 129 136 139 122 126 133 139 145 151 152 152 157 157 135 141 144 133 139 145 150 155 155 140 145 142 115 116 124 131 138 140 120 99 110 115 101 87 90 102 112 121 123 123 130 130 109 118 126 133 139 145 150"
    },
    "circunvalar-r1": {
      "length": 3570,
      "width": 8.8,
      "fastest": 110967,
      "ceiling": "63 85 99 110 119 120 90 85 99 110 119 125 117 90 89 100 111 120 128 134 141 141 129 136 142 148 153 158 162 164 150 123 90 71 89 102 112 115 93 100 111 119 118 98 108 115 105 114 119 107 105 115 123 131 137 143 149 154 159 158 135 118 100 107 116 122 114 90 103 113 122 129 132 116 123 126 133 133 103 99 110 111 93 105 115 123 131 134 131 137 135 105 102 113 121 126 121 129 135 142 144 128 110 111 89 102 105 84 98 109 118 126 133 131 100 92 94 85 93 97 89 102 106 99 110 110 106 106 94 102 105 104 114 121 119 104 114 122 130 136 142 148 152"
    },
    "candelaria-javeriana-r2": {
      "length": 5650,
      "width": 8.4,
      "fastest": 154635,
      "ceiling": "63 85 99 100 99 108 102 88 101 112 120 128 135 138 137 137 142 140 139 141 124 91 91 104 111 103 107 116 125 125 129 129 122 124 104 114 123 130 137 137 120 121 98 109 118 117 103 113 122 125 118 126 133 136 120 91 86 89 102 112 121 128 135 141 147 152 157 162 166 169 164 151 156 158 146 119 86 95 107 116 124 132 138 144 149 155 159 164 167 163 145 151 152 136 107 106 115 123 122 111 120 128 132 120 117 125 132 138 144 150 150 132 138 141 131 134 140 146 151 156 161 165 170 172 161 136 135 141 146 144 122 130 136 143 148 153 153 133 139 145 143 135 141 142 116 108 117 125 132 139 145 150 155 160 164 168 170 166 170 172 176 180 183 185 177 156 131 100 108 116 111 112 118 106 106 116 121 112 91 104 114 119 109 70 82 97 108 117 125 132 139 145 148 151 147 128 135 141 147 151 147 120 89 90 103 113 121 128 125 93 85 99 110 119 126 133 140 146 151 156 161 163 163 168 172 176"
    },
    "javeriana-candelaria-r2": {
      "length": 5620,
      "width": 8.6,
      "fastest": 176385,
      "ceiling": "63 85 98 109 118 126 133 139 145 147 129 97 82 97 108 117 125 122 92 89 98 109 118 126 133 139 141 128 135 141 147 152 157 161 164 154 128 97 67 86 100 111 115 99 98 109 118 119 105 106 115 111 112 119 113 103 113 122 129 136 142 148 153 158 158 138 123 100 105 114 122 119 87 101 111 120 128 132 121 122 124 132 133 109 97 108 111 91 103 113 122 129 134 129 136 136 111 100 111 120 126 120 127 134 140 144 133 108 111 86 100 105 86 96 108 117 125 132 133 106 89 94 82 90 97 86 99 106 97 108 110 105 106 95 100 105 102 112 121 122 102 112 121 128 135 141 146 144 117 81 87 75 92 104 114 123 130 137 143 144 122 87 97 108 111 116 124 128 113 114 117 100 92 103 98 88 101 102 80 96 107 116 125 132 135 122 88 91 103 107 85 83 98 109 113 94 104 114 123 130 131 107 90 87 87 101 109 105 91 103 113 122 129 128 119 127 133 136 122 121 128 135 135 141 146"
    },
    "monserrate-parque-r1": {
      "length": 3470,
      "width": 8,
      "fastest": 93791,
      "ceiling": "63 85 99 110 119 126 130 119 86 95 107 116 124 132 138 144 149 155 159 164 167 163 145 151 152 136 106 106 115 123 122 111 120 128 132 120 117 125 132 138 144 150 150 132 138 141 131 134 140 146 151 156 161 165 170 171 160 136 135 141 146 143 122 130 136 142 148 153 153 133 139 144 143 135 141 142 116 108 117 125 132 139 145 150 155 160 164 168 170 166 170 172 176 180 183 185 177 156 131 99 107 115 111 112 117 106 106 115 121 112 91 103 113 119 108 70 82 97 108 117 125 132 139 145 148 150 147 128 135 141 147 151 147 120 89 90 102 113 120"
    },
    "monserrate-candelaria-r1": {
      "length": 1960,
      "width": 8.2,
      "fastest": 65662,
      "ceiling": "63 85 91 86 87 80 96 107 117 125 132 138 143 141 113 88 100 108 111 118 126 128 106 116 118 90 96 102 87 92 102 96 85 99 110 119 126 133 135 114 78 94 106 107 80 87 101 111 113 96 107 117 125 131 129 98 90 84 91 103 110 96 94 106 115 124 129 121 121 128 135 136 114 123 130 135 136 143 145"
    },
    "candelaria-monserrate-r1": {
      "length": 1680,
      "width": 8,
      "fastest": 51724,
      "ceiling": "63 85 99 100 99 108 102 88 101 111 120 128 135 138 137 137 142 140 139 141 124 91 91 104 111 103 107 116 124 125 129 129 122 124 104 114 122 130 137 137 120 121 98 109 118 117 103 113 122 125 118 126 133 136 120 91 86 89 102 112 121 128 135 141 147 152 157 158"
    },
    "norte-sur-r1": {
      "length": 11770,
      "width": 8.2,
      "fastest": 328024,
      "ceiling": "63 85 87 90 102 113 121 129 135 142 147 152 152 142 148 153 155 144 116 92 104 114 122 130 136 139 137 143 149 154 159 163 168 172 175 171 148 122 129 136 142 147 153 158 162 166 171 175 178 179 164 149 154 159 163 160 151 156 161 165 169 173 175 170 163 139 131 137 143 149 154 159 163 168 172 176 179 183 186 190 193 193 173 151 125 115 123 129 123 93 93 91 101 111 120 128 134 141 142 137 141 131 116 124 130 129 122 122 90 82 84 98 108 103 102 113 121 129 134 127 94 104 114 122 130 136 142 148 153 155 151 156 158 144 138 144 146 146 151 156 161 161 140 123 130 137 143 146 138 113 116 124 132 132 114 121 128 130 107 97 96 108 117 125 126 109 118 120 113 121 129 136 136 106 106 116 124 131 136 138 143 149 154 158 163 167 171 175 179 183 186 189 193 193 190 193 196 199 202 202 202 202 202 202 202 202 202 202 196 177 156 137 138 141 147 147 141 144 149 154 151 148 152 148 126 132 138 144 150 152 150 153 143 115 101 112 117 107 102 112 121 128 135 141 147 152 152 128 100 107 117 125 132 138 144 147 132 102 80 95 107 116 124 125 95 89 96 108 117 125 132 139 141 127 134 140 146 151 156 161 164 157 132 101 68 84 98 109 115 104 96 108 117 119 109 105 115 115 111 119 117 102 112 121 128 135 141 147 152 157 158 141 127 100 103 113 122 122 89 99 110 119 127 132 125 121 123 131 133 113 95 107 111 89 102 112 121 128 133 128 135 136 115 99 109 119 125 123 126 133 140 144 137 108 111 90 98 105 91 94 106 116 124 131 133 110 87 94 80 90 97 83 98 106 98 106 110 103 106 94 98 105 100 111 120 121 100 111 120 127 134 140 146 146 121 86 87 72 90 103 113 122 129 136 142 143 125 92 96 107 109 115 123 128 117 112 118 105 90 102 102 86 100 102 77 94 105 115 123 131 135 126 93 88 102 107 90 81 96 107 113 99 103 113 122 129 131 111 90 88 85 99 110 110 89 101 112 120 128 129 117 125 132 136 125 120 127 134 135 140 145"
    },
    "sur-norte-r2": {
      "length": 11700,
      "width": 8,
      "fastest": 302301,
      "ceiling": "63 85 99 100 99 108 102 88 101 111 120 128 135 138 137 137 142 140 139 141 124 91 91 104 111 103 107 116 124 125 129 129 122 124 104 114 122 130 137 137 120 121 98 109 118 117 103 113 122 125 118 126 133 136 120 91 86 89 102 112 121 128 135 141 147 152 157 162 166 169 164 150 156 158 146 119 86 95 107 116 124 132 138 144 149 155 159 164 167 163 145 151 152 136 106 106 115 123 122 111 120 128 132 120 117 125 132 138 144 150 150 132 138 141 131 134 140 146 151 156 161 165 170 171 160 136 135 141 146 143 122 130 136 142 148 153 153 133 139 144 143 135 141 142 116 108 117 125 132 139 145 150 155 160 164 168 170 166 170 172 176 180 183 185 177 156 131 99 107 115 111 112 117 106 106 115 121 112 91 103 113 119 108 70 82 97 108 117 125 132 139 145 148 150 147 128 135 141 147 151 147 120 89 90 102 113 121 128 125 92 84 99 109 119 126 133 140 145 151 156 161 163 163 168 172 176 176 154 129 97 99 110 118 115 106 115 124 131 137 143 149 152 140 119 125 132 138 144 150 155 156 138 126 133 139 145 150 153 152 157 162 166 170 174 178 182 185 188 192 195 198 201 202 202 200 181 180 183 187 190 193 196 199 202 202 195 176 154 141 144 143 147 138 109 98 109 118 126 127 102 109 115 107 117 125 131 128 100 98 108 117 125 125 106 115 124 129 122 110 116 124 127 132 139 139 121 129 136 142 147 152 151 154 157 147 138 144 144 135 142 147 152 155 147 143 145 132 110 119 127 134 140 137 108 103 113 115 87 88 94 106 116 123 122 126 130 120 113 121 129 135 142 147 152 153 130 99 82 90 102 113 116 117 125 132 139 145 150 155 160 164 168 172 176 180 184 187 190 193 194 176 155 130 137 143 148 153 158 163 167 170 164 143 149 154 159 159 145 151 156 161 165 169 173 177 179 177 176 172 167 144 136 142 148 153 158 163 167 171 175 178 177 166 170 174 176 167 144 116 101 111 120 128 135 141 142 129 136 142 147 153 157 160 150 124 96 108 117"
    }
  },
  "cars": [
    "bmw-2002",
    "chevrolet-aveo",
    "chevrolet-captiva-sport",
    "chevrolet-corsa",
    "chevrolet-monza",
    "chevrolet-npr-camabaja",
    "chevrolet-spark",
    "chevrolet-sprint",
    "chevrolet-swift-twincam",
    "1300-17",
    "1300-break",
    "dodge-dart",
    "dodge-dart-special-edition",
    "fiat-147",
    "fiat-750z",
    "kia-picanto-taxi",
    "mazda-323f",
    "mazda-323-hatchback",
    "mazda-mx5",
    "mercedes-w123",
    "renault-4-lider",
    "renault-4-master",
    "renault-12-gordini",
    "renault-18",
    "renault-logan",
    "renault-twingo",
    "subaru-leone",
    "toyota-fj40",
    "volkswagen-escarabajo"
  ]
};

// server/check.js
var rate = 120;
var maxPoints = 5e4;
var poseBytes = 9;
var topSpeed = 65;
var launch = 14;
var back = -40;
var jump = 120;
var beat = 8;
var slack = 0.015;
var inside = 0.7;
function decode(text) {
  const raw = atob(text), bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes;
}
function refuse(points, ms, stage, where = {}) {
  if (!Number.isInteger(ms) || ms < stage.fastest || ms > 18e5) return "time";
  if (typeof points !== "string" || points.length > 4 * Math.ceil(maxPoints * 17 / 3)) return "line";
  let bytes;
  try {
    bytes = decode(points);
  } catch {
    return "line";
  }
  const data = new DataView(bytes.buffer), long = (data2, i) => data2.getUint8(i) * 65536 + data2.getUint16(i + 1);
  let tick = 0, cm = 500, penalty = 0, count = 0, fast = 0, windowTick = 0, windowCm = 500, over = 0, strayed = false, wild = false;
  const stop = (reason) => {
    where.s = Math.round(cm / 100 - 5);
    return reason;
  };
  const ceiling = stage.ceiling.split(" ");
  for (let k = 0; k < bytes.length; count++) {
    if (count >= maxPoints) return stop("line");
    const from = [tick, cm, penalty], dt = bytes[k++];
    if (dt) {
      if (!count || k + 2 + poseBytes > bytes.length) return stop("line");
      tick += dt;
      cm += data.getInt16(k);
      k += 2;
    } else {
      if (k + 7 + poseBytes > bytes.length) return stop("line");
      tick = long(data, k);
      cm = long(data, k + 3);
      penalty = bytes[k + 6] * 5;
      k += 7;
    }
    const offset = data.getInt16(k);
    k += poseBytes;
    if (offset !== -32768 && Math.abs(offset) > (stage.width + 4) * 1e3) return stop("line");
    if (!count) {
      if (tick || cm !== 500 || penalty) return stop("line");
      continue;
    }
    const gap = (tick - from[0]) / rate, metres = (cm - from[1]) / 100;
    if (gap < 0 || penalty < from[2] || !gap && penalty === from[2]) return stop("line");
    if (penalty > from[2]) {
      if (metres > jump) return stop("jump");
      windowTick = tick;
      windowCm = cm;
      fast = 0;
      strayed = wild = false;
      continue;
    }
    strayed ||= offset === -32768;
    if (gap > 0.1) return stop("gap");
    if (Math.floor((tick - 1) / beat) > Math.floor(from[0] / beat)) return stop("clock");
    if (metres > topSpeed * gap + 0.6) return stop("speed");
    if (tick - windowTick >= rate / 2) {
      const span2 = (tick - windowTick) / rate, speed = (cm - windowCm) / 100 / span2;
      if (speed > topSpeed || speed < back) return stop("speed");
      const loose = strayed || wild;
      if (!loose && speed * inside - fast > launch * span2 + 2) return stop("speed");
      const limit = ceiling[Math.min(ceiling.length - 1, Math.max(0, Math.floor((cm / 100 - 5) / 25)))];
      over += Math.max(0, speed * 3.6 * (loose ? inside : 1) / limit - 1) * speed * span2;
      if (over > stage.length * slack) return stop("bends");
      fast = Math.max(0, speed);
      windowTick = tick;
      windowCm = cm;
      wild = strayed;
      strayed = false;
    }
  }
  if (count < 2 || Math.abs(cm / 100 - 5 - stage.length) > 0.011) return stop("finish");
  if (Math.abs(tick / rate * 1e3 + penalty * 1e3 - ms) > 1) return stop("time");
}

// server/common.js
var Refusal = class extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
  }
};
function cleanName(text) {
  if (typeof text !== "string") return "";
  const name = text.normalize("NFC").replace(/[\p{C}\p{Zl}\p{Zp}]/gu, "").replace(/\s+/g, " ").trim();
  return /^[\p{L}\p{N}][\p{L}\p{M}\p{N} ._'’-]*$/u.test(name) && name.length >= 2 && name.length <= 20 ? name : "";
}
async function hash(token) {
  if (typeof token !== "string" || !/^[0-9a-f]{32}$/.test(token)) throw new Refusal(400, "token");
  const sum = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(sum), (b) => b.toString(16).padStart(2, "0")).join("");
}

// server/duels.js
var tables = [
  `CREATE TABLE IF NOT EXISTS duels(
    id TEXT PRIMARY KEY, stage TEXT NOT NULL, car TEXT NOT NULL, owner TEXT NOT NULL, at INTEGER NOT NULL, seen INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS attempts(
    duel TEXT NOT NULL, token TEXT NOT NULL, name TEXT NOT NULL, ms INTEGER NOT NULL, at INTEGER NOT NULL, line TEXT NOT NULL,
    PRIMARY KEY(duel,token))`,
  "CREATE INDEX IF NOT EXISTS mine ON attempts(token,duel)",
  `CREATE TABLE IF NOT EXISTS rooms(
    id TEXT PRIMARY KEY, stage TEXT NOT NULL, car TEXT NOT NULL, at INTEGER NOT NULL,
    host TEXT NOT NULL, hostName TEXT NOT NULL, hostPaint TEXT NOT NULL, hostBox TEXT NOT NULL DEFAULT '', hostAt INTEGER NOT NULL DEFAULT 0,
    guest TEXT NOT NULL DEFAULT '', guestName TEXT NOT NULL DEFAULT '', guestPaint TEXT NOT NULL DEFAULT '',
    guestBox TEXT NOT NULL DEFAULT '', guestAt INTEGER NOT NULL DEFAULT 0)`
];
var day = 864e5;
var keep = 60 * day;
var roomLife = day;
var crowd = 20;
var perDay = 30;
var duelsPerHour = 300;
var mostDuels = 2500;
var maxNote = 4e4;
function newId() {
  const letters = "23456789bcdfghjkmnpqrstvwxz";
  return Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => letters[b % letters.length]).join("");
}
var idOf = (id) => {
  if (typeof id !== "string" || !/^[2-9a-z]{12}$/.test(id)) throw new Refusal(410, "gone");
  return id;
};
var nameOf = (text) => {
  const name = cleanName(text);
  if (!name) throw new Refusal(400, "name");
  return name;
};
var paintOf = (text) => typeof text === "string" && /^[\w-]{1,30}$/.test(text) ? text : "";
function course(data) {
  if (!limits.stages[data.stage] || !limits.cars.includes(data.car)) throw new Refusal(400, "stage");
  return limits.stages[data.stage];
}
async function entries(db, duel, token) {
  const { results } = await db.prepare("SELECT token,name,ms,at FROM attempts WHERE duel=?1 ORDER BY ms,at").bind(duel.id).all();
  return {
    id: duel.id,
    stage: duel.stage,
    car: duel.car,
    at: duel.at,
    runs: results.map((r, i) => ({ n: i, name: r.name, ms: r.ms, at: r.at, owner: r.token === duel.owner, mine: r.token === token }))
  };
}
var find = async (db, id) => {
  const duel = await db.prepare("SELECT * FROM duels WHERE id=?1").bind(idOf(id)).first();
  if (!duel) throw new Refusal(410, "gone");
  return duel;
};
async function tidy(db, now) {
  await db.batch([
    db.prepare("DELETE FROM attempts WHERE duel IN (SELECT id FROM duels WHERE seen<?1)").bind(now - keep),
    db.prepare("DELETE FROM duels WHERE seen<?1").bind(now - keep),
    db.prepare("DELETE FROM rooms WHERE at<?1").bind(now - roomLife)
  ]);
}
async function create(db, data, now) {
  const token = await hash(data.token), name = nameOf(data.name), stage = course(data);
  const reason = refuse(data.line, data.ms, stage);
  if (reason) throw new Refusal(422, reason);
  await tidy(db, now);
  const own = await db.prepare("SELECT COUNT(*) AS n FROM duels WHERE owner=?1 AND at>?2").bind(token, now - day).first();
  const all = await db.prepare("SELECT COUNT(*) AS n,SUM(at>?1) AS fresh FROM duels").bind(now - 36e5).first();
  if (own.n >= perDay || all.fresh >= duelsPerHour || all.n >= mostDuels) throw new Refusal(429, "busy");
  const duel = { id: newId(), stage: data.stage, car: data.car, owner: token, at: now };
  await db.batch([
    db.prepare("INSERT INTO duels(id,stage,car,owner,at,seen) VALUES(?1,?2,?3,?4,?5,?5)").bind(duel.id, duel.stage, duel.car, token, now),
    db.prepare("INSERT INTO attempts(duel,token,name,ms,at,line) VALUES(?1,?2,?3,?4,?5,?6)").bind(duel.id, token, name, data.ms, now, data.line)
  ]);
  return entries(db, duel, token);
}
async function answer(db, data, now) {
  const token = await hash(data.token), name = nameOf(data.name), duel = await find(db, data.id);
  if (data.car !== duel.car || data.stage !== duel.stage) throw new Refusal(422, "car");
  const reason = refuse(data.line, data.ms, limits.stages[duel.stage]);
  if (reason) throw new Refusal(422, reason);
  const { n, own } = await db.prepare("SELECT COUNT(*) AS n,SUM(token=?2) AS own FROM attempts WHERE duel=?1").bind(duel.id, token).first();
  if (!own && n >= crowd) throw new Refusal(409, "crowd");
  await db.batch([
    db.prepare("UPDATE duels SET seen=?1 WHERE id=?2").bind(now, duel.id),
    db.prepare(`INSERT INTO attempts(duel,token,name,ms,at,line) VALUES(?1,?2,?3,?4,?5,?6)
      ON CONFLICT(duel,token) DO UPDATE SET name=excluded.name,ms=excluded.ms,at=excluded.at,line=excluded.line WHERE excluded.ms<attempts.ms`).bind(duel.id, token, name, data.ms, now, data.line)
  ]);
  return entries(db, duel, token);
}
async function open(db, data) {
  const token = data.token ? await hash(data.token) : "";
  return entries(db, await find(db, data.id), token);
}
async function line(db, data) {
  const duel = await find(db, data.id);
  const row = await db.prepare("SELECT name,ms,line FROM attempts WHERE duel=?1 AND ms=?2 AND at=?3").bind(duel.id, Number(data.ms), Number(data.at)).first();
  if (!row) throw new Refusal(410, "gone");
  return row;
}
async function mine(db, data) {
  const token = await hash(data.token);
  const { results } = await db.prepare(`SELECT d.*,a.token,a.name,a.ms,a.at AS ran FROM duels d JOIN attempts a ON a.duel=d.id
    WHERE d.id IN (SELECT duel FROM attempts WHERE token=?1) ORDER BY d.seen DESC,a.ms,a.at LIMIT 400`).bind(token).all();
  const list = /* @__PURE__ */ new Map();
  for (const r of results) {
    if (!list.has(r.id)) list.set(r.id, { id: r.id, stage: r.stage, car: r.car, at: r.at, runs: [] });
    list.get(r.id).runs.push({ name: r.name, ms: r.ms, at: r.ran, owner: r.token === r.owner, mine: r.token === token });
  }
  return { duels: [...list.values()] };
}
var seat = (room, side) => ({ name: room[side + "Name"], paint: room[side + "Paint"] });
var view = (room, side, now) => ({
  id: room.id,
  stage: room.stage,
  car: room.car,
  side,
  now,
  host: seat(room, "host"),
  guest: room.guest ? seat(room, "guest") : null
});
async function openRoom(db, data, now) {
  const token = await hash(data.token), name = nameOf(data.name);
  course(data);
  await tidy(db, now);
  const own = await db.prepare("SELECT COUNT(*) AS n FROM rooms WHERE host=?1").bind(token).first();
  const all = await db.prepare("SELECT COUNT(*) AS n FROM rooms WHERE at>?1").bind(now - 36e5).first();
  if (own.n >= perDay || all.n >= duelsPerHour) throw new Refusal(429, "busy");
  const room = { id: newId(), stage: data.stage, car: data.car, hostName: name, hostPaint: paintOf(data.paint) };
  await db.prepare("INSERT INTO rooms(id,stage,car,at,host,hostName,hostPaint) VALUES(?1,?2,?3,?4,?5,?6,?7)").bind(room.id, room.stage, room.car, now, token, name, room.hostPaint).run();
  return view(room, "host", now);
}
var findRoom = async (db, id, now) => {
  const room = await db.prepare("SELECT * FROM rooms WHERE id=?1").bind(idOf(id)).first();
  if (!room || room.at < now - roomLife) throw new Refusal(410, "gone");
  return room;
};
async function look(db, data, now) {
  const room = await findRoom(db, data.id, now), token = data.token ? await hash(data.token) : "";
  const side = token && token === room.host ? "host" : token && token === room.guest ? "guest" : "";
  if (!side && room.guest) throw new Refusal(409, "full");
  return view(room, side, now);
}
async function join(db, data, now) {
  const token = await hash(data.token), name = nameOf(data.name), paint = paintOf(data.paint);
  const room = await findRoom(db, data.id, now);
  if (token === room.host) return view(room, "host", now);
  await db.prepare("UPDATE rooms SET guest=?2,guestName=?3,guestPaint=?4 WHERE id=?1 AND (guest='' OR guest=?2)").bind(room.id, token, name, paint).run();
  const after = await findRoom(db, data.id, now);
  if (after.guest !== token) throw new Refusal(409, "full");
  return view(after, "guest", now);
}
async function box(db, data, now) {
  const token = await hash(data.token), id = idOf(data.id);
  const note = data.note;
  if (note !== void 0 && (typeof note !== "string" || note.length > maxNote)) throw new Refusal(413, "size");
  const room = await findRoom(db, id, now);
  const side = token === room.host ? "host" : token === room.guest ? "guest" : "";
  if (!side) throw new Refusal(403, "seat");
  if (note !== void 0)
    await db.prepare(`UPDATE rooms SET ${side}Box=?2,${side}At=?3 WHERE id=?1`).bind(id, note, now).run();
  const other = side === "host" ? "guest" : "host";
  return { ...view(room, side, now), note: room[other + "Box"], age: room[other + "At"] ? now - room[other + "At"] : null };
}
async function forgetDuels(db, token) {
  await db.batch([
    db.prepare("DELETE FROM attempts WHERE token=?1 OR duel IN (SELECT id FROM duels WHERE owner=?1)").bind(token),
    db.prepare("DELETE FROM duels WHERE owner=?1").bind(token),
    db.prepare("DELETE FROM rooms WHERE host=?1 OR guest=?1").bind(token)
  ]);
}
var routes = {
  "POST /api/duels": create,
  "POST /api/duels/run": answer,
  "POST /api/duels/open": open,
  "POST /api/duels/line": line,
  "POST /api/duels/mine": mine,
  "POST /api/rooms": openRoom,
  "POST /api/rooms/look": look,
  "POST /api/rooms/join": join,
  "POST /api/rooms/box": box
};

// src/hesiRules.js
var clamp = (x, a, b) => Math.min(b, Math.max(a, x));
var patience = 8;
var topMultiplier = 10;
var pace = 50;
var grades = [
  { gap: 0.55, points: 300, raise: 0.5, name: "Shaved it!" },
  { gap: 1.1, points: 150, raise: 0.25, name: "Close pass" },
  { gap: 3, points: 50, raise: 0.1, name: "Pass" }
];
var cruise = (speed) => Math.max(0, speed - pace) * 0.5;
var passPoints = (grade, speed, oncoming, multiplier) => Math.round(grade.points * clamp(speed / 80, 0.6, 2) * (oncoming ? 1.5 : 1) * multiplier / 5) * 5;
var raise = (multiplier, grade) => Math.min(topMultiplier, +(multiplier + grade.raise).toFixed(2));
var leastPoints = 100;
var passFields = 4;
var mostPasses = 2e4;

// src/roads.js
var roads = ["avenue", "choachi"];

// server/scores.js
var tableOf = (road) => road === "avenue" ? "scores" : "scores_" + road;
var tables2 = roads.map(tableOf).flatMap((name) => [
  `CREATE TABLE IF NOT EXISTS ${name}(
    car TEXT NOT NULL, player INTEGER NOT NULL, points INTEGER NOT NULL, seconds INTEGER NOT NULL, at INTEGER NOT NULL,
    log TEXT NOT NULL, PRIMARY KEY(car,player))`,
  `CREATE INDEX IF NOT EXISTS ${name === "scores" ? "highest" : "highest_" + name} ON ${name}(points DESC,at)`
]);
var shown = 300;
var longest = 6 * 3600;
var topSpeed2 = 234;
var crowd2 = 40;
function refuseScore({ points, seconds, log }) {
  if (!Number.isInteger(points) || points < leastPoints) return "points";
  if (!Number.isInteger(seconds) || seconds < 1 || seconds > longest) return "time";
  if (!Array.isArray(log) || log.length % passFields || log.length > mostPasses * passFields || !log.every(Number.isInteger)) return "log";
  let most = 0, multiplier = 1, at = 0, last = -Infinity;
  const drive = (until) => {
    const held = Math.min(Math.max(0, last + patience + 0.2 - at), until - at);
    most += cruise(topSpeed2) * (held * multiplier + (until - at - held));
    at = until;
  };
  for (let i = 0; i < log.length; i += passFields) {
    const [tenths, speed, kind, oncoming] = log.slice(i, i + passFields), t = tenths / 10, grade = grades[kind];
    if (t < at || t > seconds + 0.1 || !grade || speed < 50 || speed > topSpeed2 || oncoming !== 0 && oncoming !== 1) return "log";
    if (i >= crowd2 * passFields && tenths - log[i - crowd2 * passFields] < 100) return "log";
    drive(t);
    if (t - last > patience + 0.2) multiplier = 1;
    most += passPoints(grade, speed, oncoming, multiplier);
    multiplier = raise(multiplier, grade);
    last = t;
  }
  drive(Math.max(at, seconds));
  if (points > most + 1) return "points";
}
var visible = "player NOT IN (SELECT id FROM players WHERE hidden=1)";
async function place(db, table, car, player) {
  const mine2 = await db.prepare(`SELECT car,points,at FROM ${table} WHERE player=?1${car ? " AND car=?2" : ""} ORDER BY points DESC,at LIMIT 1`).bind(...car ? [player, car] : [player]).first();
  if (!mine2) return null;
  const ahead = await db.prepare(`SELECT COUNT(*) AS n,COALESCE(SUM(car=?3),0) AS same FROM ${table} WHERE ${visible}
    AND (points>?1 OR points=?1 AND at<?2)`).bind(mine2.points, mine2.at, mine2.car).first();
  return { place: (car ? ahead.same : ahead.n) + 1, overall: ahead.n + 1, ...mine2 };
}
var carOf = (url) => {
  const car = url.searchParams.get("car") || "";
  if (car && !limits.cars.includes(car)) throw new Refusal(400, "car");
  return car;
};
var roadTable = (road) => {
  if (!roads.includes(road ||= "avenue")) throw new Refusal(400, "road");
  return tableOf(road);
};
async function scoreBoard(db, url) {
  const car = carOf(url), table = roadTable(url.searchParams.get("road"));
  if (url.searchParams.get("by") === "car") return (await db.prepare(`SELECT p.id,p.name,p.x,s.car,MAX(s.points) AS points,s.at
    FROM ${table} s JOIN players p ON p.id=s.player WHERE p.hidden=0 GROUP BY s.car ORDER BY points DESC,s.at`).all()).results;
  return (await db.prepare(`SELECT p.id,p.name,p.x,s.car,s.points,s.at FROM ${table} s JOIN players p ON p.id=s.player
    WHERE p.hidden=0${car ? " AND s.car=?1" : ""} ORDER BY s.points DESC,s.at LIMIT ${shown}`).bind(...car ? [car] : []).all()).results;
}
async function scorePlace(db, url) {
  const player = Number(url.searchParams.get("player"));
  if (!Number.isInteger(player)) throw new Refusal(400, "player");
  return await place(db, roadTable(url.searchParams.get("road")), carOf(url), player) || {};
}
async function submitScore(db, data, now, enter2) {
  await hash(data.token);
  if (!limits.cars.includes(data.car)) throw new Refusal(400, "car");
  const table = roadTable(data.road), reason = refuseScore(data);
  if (reason) throw new Refusal(422, reason);
  const player = await enter2();
  await db.prepare(`INSERT INTO ${table}(car,player,points,seconds,at,log) VALUES(?1,?2,?3,?4,?5,?6)
    ON CONFLICT(car,player) DO UPDATE SET points=excluded.points,seconds=excluded.seconds,at=excluded.at,log=excluded.log
    WHERE excluded.points>${table}.points`).bind(data.car, player.id, data.points, data.seconds, now, JSON.stringify(data.log)).run();
  const own = await place(db, table, data.car, player.id);
  return { id: player.id, name: player.name, x: player.x, all: { ...own, place: own.overall }, car: own };
}
var forgetScores = (db, token) => roads.map((road) => db.prepare(`DELETE FROM ${tableOf(road)} WHERE player IN (SELECT id FROM players WHERE token=?1)`).bind(token));

// server/trapLimits.js
var trapLimits = {
  "south": {
    "bmw-2002": 1720,
    "chevrolet-aveo": 1478,
    "chevrolet-captiva-sport": 1740,
    "chevrolet-corsa": 1480,
    "chevrolet-monza": 1592,
    "chevrolet-npr-camabaja": 989,
    "chevrolet-spark": 1446,
    "chevrolet-sprint": 1334,
    "chevrolet-swift-twincam": 1621,
    "1300-17": 1348,
    "1300-break": 1330,
    "dodge-dart": 1450,
    "dodge-dart-special-edition": 1656,
    "fiat-147": 1423,
    "fiat-750z": 1017,
    "kia-picanto-taxi": 1405,
    "mazda-323f": 1582,
    "mazda-323-hatchback": 1473,
    "mazda-mx5": 1724,
    "mercedes-w123": 1476,
    "renault-4-lider": 1370,
    "renault-4-master": 1199,
    "renault-12-gordini": 1627,
    "renault-18": 1539,
    "renault-logan": 1460,
    "renault-twingo": 1485,
    "subaru-leone": 1467,
    "toyota-fj40": 1352,
    "volkswagen-escarabajo": 1257
  },
  "north": {
    "bmw-2002": 1889,
    "chevrolet-aveo": 1745,
    "chevrolet-captiva-sport": 1884,
    "chevrolet-corsa": 1741,
    "chevrolet-monza": 1827,
    "chevrolet-npr-camabaja": 1243,
    "chevrolet-spark": 1697,
    "chevrolet-sprint": 1607,
    "chevrolet-swift-twincam": 1857,
    "1300-17": 1590,
    "1300-break": 1580,
    "dodge-dart": 1711,
    "dodge-dart-special-edition": 1876,
    "fiat-147": 1571,
    "fiat-750z": 1183,
    "kia-picanto-taxi": 1676,
    "mazda-323f": 1838,
    "mazda-323-hatchback": 1728,
    "mazda-mx5": 1890,
    "mercedes-w123": 1707,
    "renault-4-lider": 1619,
    "renault-4-master": 1473,
    "renault-12-gordini": 1864,
    "renault-18": 1701,
    "renault-logan": 1726,
    "renault-twingo": 1730,
    "subaru-leone": 1710,
    "toyota-fj40": 1576,
    "volkswagen-escarabajo": 1493
  }
};

// src/trapRules.js
var ways = ["south", "north"];
var leastSpeed = 600;
var marks = Array.from({ length: 10 }, (_, i) => 400 - 40 * i);
var markStep = 40;

// server/traps.js
var tables3 = [
  `CREATE TABLE IF NOT EXISTS valientes(
    way TEXT NOT NULL, car TEXT NOT NULL, player INTEGER NOT NULL, speed INTEGER NOT NULL, at INTEGER NOT NULL,
    log TEXT NOT NULL, PRIMARY KEY(way,car,player))`,
  "CREATE INDEX IF NOT EXISTS bravest ON valientes(speed DESC,at)"
];
var shown2 = 300;
var push = 10;
function refuseReading({ way, car, speed, log }) {
  if (!Number.isInteger(speed) || speed < leastSpeed || speed > trapLimits[way][car]) return "speed";
  if (!Array.isArray(log) || log.length !== marks.length || !log.every((v) => Number.isInteger(v) && v >= 0)) return "log";
  const run = [...log, speed].map((v) => v / 36);
  if (run.some((v, i) => i && v * v - run[i - 1] ** 2 > 2 * push * markStep)) return "log";
}
var visible2 = "player NOT IN (SELECT id FROM players WHERE hidden=1)";
var best = `SELECT player,car,way,MAX(speed) AS speed,at FROM valientes`;
var only = (way) => way ? ` AND way='${way}'` : "";
async function place2(db, car, player, way = "") {
  const mine2 = await db.prepare(`SELECT car,way,speed,at FROM valientes WHERE player=?1${only(way)}${car ? " AND car=?2" : ""} ORDER BY speed DESC,at LIMIT 1`).bind(...car ? [player, car] : [player]).first();
  if (!mine2) return null;
  const ahead = await db.prepare(`SELECT COUNT(*) AS n,COALESCE(SUM(car=?3),0) AS same FROM (${best} WHERE ${visible2}${only(way)} GROUP BY player,car)
    WHERE speed>?1 OR speed=?1 AND at<?2`).bind(mine2.speed, mine2.at, mine2.car).first();
  return { place: (car ? ahead.same : ahead.n) + 1, overall: ahead.n + 1, ...mine2 };
}
var carOf2 = (url) => {
  const car = url.searchParams.get("car") || "";
  if (car && !limits.cars.includes(car)) throw new Refusal(400, "car");
  return car;
};
var wayOf = (url) => {
  const way = url.searchParams.get("way") || "";
  if (way && !ways.includes(way)) throw new Refusal(400, "way");
  return way;
};
async function trapBoard(db, url) {
  const car = carOf2(url), way = wayOf(url), each = url.searchParams.get("by") === "car";
  return (await db.prepare(`SELECT p.id,p.name,p.x,t.car,t.way,MAX(t.speed) AS speed,t.at FROM valientes t JOIN players p ON p.id=t.player
    WHERE p.hidden=0${only(way)}${car && !each ? " AND t.car=?1" : ""} GROUP BY ${each ? "" : "t.player,"}t.car ORDER BY speed DESC,t.at LIMIT ${shown2}`).bind(...car && !each ? [car] : []).all()).results;
}
async function trapPlace(db, url) {
  const player = Number(url.searchParams.get("player"));
  if (!Number.isInteger(player)) throw new Refusal(400, "player");
  return await place2(db, carOf2(url), player, wayOf(url)) || {};
}
async function submitReading(db, data, now, enter2) {
  await hash(data.token);
  if (!limits.cars.includes(data.car) || !ways.includes(data.way)) throw new Refusal(400, "car");
  const reason = refuseReading(data);
  if (reason) throw new Refusal(422, reason);
  const player = await enter2();
  await db.prepare(`INSERT INTO valientes(way,car,player,speed,at,log) VALUES(?1,?2,?3,?4,?5,?6)
    ON CONFLICT(way,car,player) DO UPDATE SET speed=excluded.speed,at=excluded.at,log=excluded.log
    WHERE excluded.speed>valientes.speed`).bind(data.way, data.car, player.id, data.speed, now, JSON.stringify(data.log)).run();
  const own = await place2(db, data.car, player.id);
  return { id: player.id, name: player.name, x: player.x, all: { ...own, place: own.overall }, car: own };
}
var forgetReadings = (db, token) => db.prepare("DELETE FROM valientes WHERE player IN (SELECT id FROM players WHERE token=?1)").bind(token);

// server/worker.js
var tables4 = [
  `CREATE TABLE IF NOT EXISTS players(
    id INTEGER PRIMARY KEY, token TEXT NOT NULL UNIQUE, name TEXT NOT NULL, handle TEXT NOT NULL UNIQUE,
    x TEXT NOT NULL DEFAULT '', at INTEGER NOT NULL, hidden INTEGER NOT NULL DEFAULT 0,
    since INTEGER NOT NULL DEFAULT 0, sent INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS times(
    stage TEXT NOT NULL, car TEXT NOT NULL, player INTEGER NOT NULL, ms INTEGER NOT NULL, at INTEGER NOT NULL,
    line TEXT NOT NULL, PRIMARY KEY(stage,car,player))`,
  "CREATE INDEX IF NOT EXISTS ranking ON times(stage,ms,player,car,at)",
  "CREATE INDEX IF NOT EXISTS garage ON times(stage,car,ms,player,at)",
  // The latest refused runs, without names, to tell a bad check from a bad run.
  `CREATE TABLE IF NOT EXISTS refusals(
    id INTEGER PRIMARY KEY, stage TEXT NOT NULL, car TEXT NOT NULL, ms INTEGER NOT NULL, reason TEXT NOT NULL,
    s INTEGER, at INTEGER NOT NULL, line TEXT NOT NULL)`,
  ...tables,
  ...tables2,
  ...tables3
];
var shown3 = 300;
var newPerHour = 300;
var runsPerWindow = 120;
var span = 6e5;
var maxBody = 12e5;
var refusalsKept = 60;
var longestKept = 3e5;
var json = (data, status = 200, cache = "no-store") => new Response(JSON.stringify(data), { status, headers: {
  "content-type": "application/json; charset=utf-8",
  "cache-control": cache,
  "x-content-type-options": "nosniff"
} });
var handleOf = (name) => name.normalize("NFKD").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
function cleanX(text) {
  if (text === void 0 || text === null || text === "") return "";
  const user = String(text).trim().replace(/^(?:https?:\/\/)?(?:www\.)?(?:x|twitter)\.com\//i, "").replace(/^@/, "").replace(/[/?].*$/, "");
  return /^\w{1,15}$/.test(user) ? user : null;
}
async function body(request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) throw new Refusal(403, "origin");
  if (Number(request.headers.get("content-length")) > maxBody) throw new Refusal(413, "size");
  const text = await request.text();
  if (text.length > maxBody) throw new Refusal(413, "size");
  let data;
  try {
    data = JSON.parse(text);
  } catch {
  }
  if (!data || typeof data !== "object") throw new Refusal(400, "body");
  return data;
}
var visible3 = "player NOT IN (SELECT id FROM players WHERE hidden=1)";
async function place3(db, stage, car, player) {
  const filter = car ? " AND car=?2" : "", args = car ? [stage, car] : [stage];
  const mine2 = await db.prepare(`SELECT car,ms,at FROM times WHERE stage=?1${filter} AND player=?${args.length + 1} ORDER BY ms LIMIT 1`).bind(...args, player).first();
  if (!mine2) return null;
  const ahead = await db.prepare(`SELECT COUNT(*) AS n,COALESCE(SUM(car=?4),0) AS same FROM times WHERE stage=?1 AND ${visible3}
    AND (ms<?2 OR ms=?2 AND at<?3)`).bind(stage, mine2.ms, mine2.at, mine2.car).first();
  return { place: (car ? ahead.same : ahead.n) + 1, overall: ahead.n + 1, ...mine2 };
}
async function board(db, url) {
  const stage = url.searchParams.get("stage"), car = url.searchParams.get("car") || "";
  const each = url.searchParams.get("by") === "car";
  if (!limits.stages[stage] || car && !limits.cars.includes(car)) throw new Refusal(400, "stage");
  if (each) return (await db.prepare(`SELECT p.id,p.name,p.x,t.car,MIN(t.ms) AS ms,t.at FROM times t JOIN players p ON p.id=t.player
    WHERE t.stage=?1 AND p.hidden=0 GROUP BY t.car ORDER BY ms,t.at`).bind(stage).all()).results;
  const { results } = await db.prepare(`SELECT p.id,p.name,p.x,t.car,t.ms,t.at FROM times t JOIN players p ON p.id=t.player
    WHERE t.stage=?1${car ? " AND t.car=?2" : ""} AND p.hidden=0 ORDER BY t.ms,t.at LIMIT ${shown3}`).bind(...car ? [stage, car] : [stage]).all();
  return results;
}
async function register(db, token, data, now) {
  const name = cleanName(data.name), x = cleanX(data.x), handle = handleOf(name);
  if (!name || !handle) throw new Refusal(400, "name");
  if (x === null) throw new Refusal(400, "x");
  const [player, owner] = await Promise.all([
    db.prepare("SELECT * FROM players WHERE token=?1").bind(token).first(),
    db.prepare("SELECT token FROM players WHERE handle=?1").bind(handle).first()
  ]);
  if (owner && owner.token !== token) throw new Refusal(409, "taken");
  if (player) {
    if (player.name !== name || player.x !== x)
      await db.prepare("UPDATE players SET name=?1,handle=?2,x=?3 WHERE id=?4").bind(name, handle, x, player.id).run();
    return { ...player, name, x };
  }
  const recent = await db.prepare("SELECT COUNT(*) AS n FROM players WHERE at>?1").bind(now - 36e5).first();
  if (recent.n >= newPerHour) throw new Refusal(429, "busy");
  await db.prepare("INSERT INTO players(token,name,handle,x,at) VALUES(?1,?2,?3,?4,?5)").bind(token, name, handle, x, now).run();
  return db.prepare("SELECT * FROM players WHERE token=?1").bind(token).first();
}
async function noteRefusal(db, data, reason, s, now) {
  if (!Number.isInteger(data.ms) || typeof data.line !== "string" || data.line.length > longestKept) return;
  await db.batch([
    db.prepare("INSERT INTO refusals(stage,car,ms,reason,s,at,line) VALUES(?1,?2,?3,?4,?5,?6,?7)").bind(data.stage, data.car, data.ms, reason, s, now, data.line),
    db.prepare(`DELETE FROM refusals WHERE id<=(SELECT MAX(id) FROM refusals)-${refusalsKept}`)
  ]);
}
async function enter(db, token, data, now) {
  const player = await register(db, token, data, now);
  const fresh = now - player.since > span, sent = fresh ? 1 : player.sent + 1;
  if (sent > runsPerWindow) throw new Refusal(429, "busy");
  await db.prepare("UPDATE players SET since=?1,sent=?2 WHERE id=?3").bind(fresh ? now : player.since, sent, player.id).run();
  return player;
}
async function submit(db, data, now) {
  const token = await hash(data.token), stage = limits.stages[data.stage];
  if (!stage || !limits.cars.includes(data.car)) throw new Refusal(400, "stage");
  const where = {}, reason = refuse(data.line, data.ms, stage, where);
  if (reason) {
    await noteRefusal(db, data, reason, where.s ?? null, now);
    throw Object.assign(new Refusal(422, reason), where);
  }
  const player = await enter(db, token, data, now);
  await db.batch([
    db.prepare(`INSERT INTO times(stage,car,player,ms,at,line) VALUES(?1,?2,?3,?4,?5,?6)
      ON CONFLICT(stage,car,player) DO UPDATE SET ms=excluded.ms,at=excluded.at,line=excluded.line WHERE excluded.ms<times.ms`).bind(data.stage, data.car, player.id, data.ms, now, data.line)
  ]);
  const own = await place3(db, data.stage, data.car, player.id);
  return { id: player.id, name: player.name, x: player.x, all: { ...own, place: own.overall }, car: own };
}
async function forget(db, data) {
  const token = await hash(data.token);
  await db.batch([
    ...forgetScores(db, token),
    forgetReadings(db, token),
    db.prepare("DELETE FROM times WHERE player IN (SELECT id FROM players WHERE token=?1)").bind(token),
    db.prepare("DELETE FROM players WHERE token=?1").bind(token)
  ]);
  await forgetDuels(db, token);
  return { gone: true };
}
async function answer2(request, env, url, now) {
  const db = env.DB;
  if (!db) throw new Refusal(503, "database");
  const route = request.method + " " + url.pathname;
  if (route === "GET /api/times") return json({ rows: await board(db, url) }, 200, "public, max-age=15");
  if (route === "GET /api/place") {
    const player = Number(url.searchParams.get("player")), stage = url.searchParams.get("stage");
    if (!Number.isInteger(player) || !limits.stages[stage]) throw new Refusal(400, "stage");
    return json(await place3(db, stage, url.searchParams.get("car") || "", player) || {});
  }
  if (route === "GET /api/refusals") {
    const id = Number(url.searchParams.get("id"));
    if (id) return json(await db.prepare("SELECT * FROM refusals WHERE id=?1").bind(id).first() || {});
    return json({ rows: (await db.prepare("SELECT id,stage,car,ms,reason,s,at FROM refusals ORDER BY id DESC").all()).results });
  }
  if (route === "GET /api/scores") return json({ rows: await scoreBoard(db, url) }, 200, "public, max-age=15");
  if (route === "GET /api/score") return json(await scorePlace(db, url));
  if (route === "POST /api/scores") {
    const data = await body(request);
    return json(await submitScore(db, data, now, async () => enter(db, await hash(data.token), data, now)));
  }
  if (route === "GET /api/valientes") return json({ rows: await trapBoard(db, url) }, 200, "public, max-age=15");
  if (route === "GET /api/valiente") return json(await trapPlace(db, url));
  if (route === "POST /api/valientes") {
    const data = await body(request);
    return json(await submitReading(db, data, now, async () => enter(db, await hash(data.token), data, now)));
  }
  if (route === "POST /api/times") return json(await submit(db, await body(request), now));
  if (route === "POST /api/player") {
    const data = await body(request), token = await hash(data.token);
    if (!await db.prepare("SELECT id FROM players WHERE token=?1").bind(token).first()) return json({});
    const { id, name, x } = await register(db, token, data, now);
    return json({ id, name, x });
  }
  if (route === "POST /api/forget") return json(await forget(db, await body(request)));
  if (routes[route]) return json(await routes[route](db, await body(request), now));
  throw new Refusal(404, "route");
}
var worker_default = {
  async fetch(request, env, context) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    const store = request.method === "GET" && ["/api/times", "/api/scores", "/api/valientes"].includes(url.pathname) ? globalThis.caches?.default : null;
    const kept = await store?.match(request);
    if (kept) return kept;
    for (let attempt = 0; ; attempt++) {
      try {
        const response = await answer2(attempt ? request : request.clone(), env, url, Date.now());
        if (store && response.ok) context?.waitUntil(store.put(request, response.clone()));
        return response;
      } catch (error) {
        if (error instanceof Refusal) return json({ error: error.message, s: error.s }, error.status);
        if (!attempt && /no such table/.test(error.message)) {
          await env.DB.batch(tables4.map((sql) => env.DB.prepare(sql)));
          continue;
        }
        console.error(error);
        return json({ error: "server" }, 500);
      }
    }
  }
};
export {
  cleanName,
  cleanX,
  worker_default as default
};
