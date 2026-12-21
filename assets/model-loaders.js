/* AQIQ 3D model loaders — classic script, no modules.
   Parses OBJ, STL, PLY, FBX (ASCII + binary), DAE (Collada), 3DS and
   USDZ (text USDA inside the zip) into plain mesh data for Three.js.
   GLB / glTF are handled by THREE.GLTFLoader in the page itself. */
(function (global) {
  "use strict";

  var SUPPORTED = ["glb", "gltf", "obj", "stl", "ply", "fbx", "dae", "3ds", "usdz"];

  function extOf(name) {
    var m = /\.([a-z0-9]+)$/i.exec(String(name || "").trim());
    return m ? m[1].toLowerCase() : "";
  }
  function decodeText(buffer) {
    return new TextDecoder("utf-8").decode(buffer);
  }
  function numbers(str) {
    if (!str) return [];
    var parts = String(str).trim().split(/[\s,]+/), out = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] === "") continue;
      var v = parseFloat(parts[i]);
      if (isFinite(v)) out.push(v);
    }
    return out;
  }

  /* Mesh builder: expands everything to non-indexed triangles. */
  function Builder(name) {
    this.name = name || "";
    this.positions = [];
    this.normals = [];
    this.uvs = [];
    this.colors = [];
    this.hasNormal = true;
    this.hasUV = true;
    this.hasColor = true;
    this.color = null; /* flat material colour [r,g,b] 0..1 */
    this.triCount = 0;
  }
  Builder.prototype.vertex = function (p, n, uv, c) {
    this.positions.push(p[0], p[1], p[2]);
    if (n) this.normals.push(n[0], n[1], n[2]);
    else { this.hasNormal = false; this.normals.push(0, 0, 0); }
    if (uv) this.uvs.push(uv[0], uv[1]);
    else { this.hasUV = false; this.uvs.push(0, 0); }
    if (c) this.colors.push(c[0], c[1], c[2]);
    else { this.hasColor = false; this.colors.push(1, 1, 1); }
  };
  Builder.prototype.tri = function (a, b, c) {
    this.vertex(a.p, a.n, a.uv, a.c);
    this.vertex(b.p, b.n, b.uv, b.c);
    this.vertex(c.p, c.n, c.uv, c.c);
    this.triCount++;
  };
  /* polygon: array of vertex objects, fan triangulation */
  Builder.prototype.poly = function (verts) {
    for (var i = 1; i + 1 < verts.length; i++) this.tri(verts[0], verts[i], verts[i + 1]);
  };
  Builder.prototype.build = function () {
    if (!this.triCount) return null;
    return {
      name: this.name,
      positions: new Float32Array(this.positions),
      normals: this.hasNormal ? new Float32Array(this.normals) : null,
      uvs: this.hasUV ? new Float32Array(this.uvs) : null,
      colors: this.hasColor ? new Float32Array(this.colors) : null,
      color: this.color
    };
  };
  function finish(builders) {
    var meshes = [];
    builders.forEach(function (b) { var m = b.build(); if (m) meshes.push(m); });
    if (!meshes.length) throw new Error("No 3D geometry was found in this file.");
    return { meshes: meshes };
  }

  /* ---------------- OBJ ---------------- */
  function parseOBJ(buffer) {
    var text = decodeText(buffer);
    var pos = [], nor = [], uv = [], builders = [], cur = null, curKey = null;
    function ensure(key, name) {
      if (!cur || curKey !== key) {
        cur = new Builder(name || key || "");
        builders.push(cur);
        curKey = key;
      }
      return cur;
    }
    function idx(v, len) { v = parseInt(v, 10); return v < 0 ? len + v : v - 1; }
    var lines = text.split(/\r?\n/);
    for (var li = 0; li < lines.length; li++) {
      var line = lines[li].trim();
      if (!line || line[0] === "#") continue;
      var sp = line.indexOf(" ");
      var kw = sp === -1 ? line : line.slice(0, sp);
      var rest = sp === -1 ? "" : line.slice(sp + 1).trim();
      if (kw === "v") {
        var v = numbers(rest);
        var vert = { p: [v[0] || 0, v[1] || 0, v[2] || 0] };
        if (v.length >= 6) {
          var scale = (v[3] > 1 || v[4] > 1 || v[5] > 1) ? 1 / 255 : 1;
          vert.c = [v[3] * scale, v[4] * scale, v[5] * scale];
        }
        pos.push(vert);
      } else if (kw === "vn") {
        var n = numbers(rest); nor.push([n[0] || 0, n[1] || 0, n[2] || 0]);
      } else if (kw === "vt") {
        var t = numbers(rest); uv.push([t[0] || 0, t[1] || 0]);
      } else if (kw === "o" || kw === "g") {
        curKey = "g:" + rest; cur = null; ensure(curKey, rest);
      } else if (kw === "usemtl") {
        var prevName = cur ? cur.name : "";
        curKey = "m:" + rest + ":" + builders.length; cur = null;
        ensure(curKey, prevName || rest);
      } else if (kw === "f") {
        var b = ensure(curKey || "default", "");
        var tokens = rest.split(/\s+/), verts = [];
        for (var i = 0; i < tokens.length; i++) {
          var parts = tokens[i].split("/");
          var base = pos[idx(parts[0], pos.length)];
          if (!base) continue;
          verts.push({
            p: base.p, c: base.c,
            uv: parts[1] ? uv[idx(parts[1], uv.length)] : null,
            n: parts[2] ? nor[idx(parts[2], nor.length)] : null
          });
        }
        if (verts.length >= 3) b.poly(verts);
      }
    }
    return finish(builders);
  }

  /* ---------------- STL ---------------- */
  function parseSTL(buffer) {
    var view = new DataView(buffer);
    var b = new Builder("");
    var isBinary = false, count = 0;
    if (buffer.byteLength >= 84) {
      count = view.getUint32(80, true);
      isBinary = 84 + count * 50 === buffer.byteLength;
    }
    if (isBinary) {
      var off = 84;
      for (var i = 0; i < count; i++) {
        var nx = view.getFloat32(off, true), ny = view.getFloat32(off + 4, true), nz = view.getFloat32(off + 8, true);
        var verts = [];
        for (var k = 0; k < 3; k++) {
          var o = off + 12 + k * 12;
          verts.push({
            p: [view.getFloat32(o, true), view.getFloat32(o + 4, true), view.getFloat32(o + 8, true)],
            n: (nx || ny || nz) ? [nx, ny, nz] : null
          });
        }
        b.tri(verts[0], verts[1], verts[2]);
        off += 50;
      }
    } else {
      var text = decodeText(buffer);
      var vRe = /vertex\s+([-\d.eE+]+)\s+([-\d.eE+]+)\s+([-\d.eE+]+)/g;
      var nRe = /facet\s+normal\s+([-\d.eE+]+)\s+([-\d.eE+]+)\s+([-\d.eE+]+)/g;
      var normals = [], m;
      while ((m = nRe.exec(text))) normals.push([+m[1], +m[2], +m[3]]);
      var pts = [];
      while ((m = vRe.exec(text))) pts.push([+m[1], +m[2], +m[3]]);
      for (var j = 0; j + 2 < pts.length; j += 3) {
        var nrm = normals[j / 3] || null;
        b.tri({ p: pts[j], n: nrm }, { p: pts[j + 1], n: nrm }, { p: pts[j + 2], n: nrm });
      }
    }
    return finish([b]);
  }

  /* ---------------- PLY ---------------- */
  var PLY_TYPES = {
    char: [1, "getInt8"], int8: [1, "getInt8"], uchar: [1, "getUint8"], uint8: [1, "getUint8"],
    short: [2, "getInt16"], int16: [2, "getInt16"], ushort: [2, "getUint16"], uint16: [2, "getUint16"],
    int: [4, "getInt32"], int32: [4, "getInt32"], uint: [4, "getUint32"], uint32: [4, "getUint32"],
    float: [4, "getFloat32"], float32: [4, "getFloat32"], double: [8, "getFloat64"], float64: [8, "getFloat64"]
  };
  function parsePLY(buffer) {
    var bytes = new Uint8Array(buffer);
    var headerEnd = -1;
    var marker = "end_header";
    outer:
    for (var i = 0; i + marker.length < Math.min(bytes.length, 65536); i++) {
      for (var k = 0; k < marker.length; k++) {
        if (bytes[i + k] !== marker.charCodeAt(k)) continue outer;
      }
      headerEnd = i + marker.length;
      break;
    }
    if (headerEnd === -1) throw new Error("This PLY file has no readable header.");
    while (headerEnd < bytes.length && (bytes[headerEnd] === 10 || bytes[headerEnd] === 13)) headerEnd++;
    var header = decodeText(buffer.slice(0, headerEnd));
    var format = "ascii", elements = [], curEl = null;
    header.split(/\r?\n/).forEach(function (line) {
      var p = line.trim().split(/\s+/);
      if (p[0] === "format") format = p[1];
      else if (p[0] === "element") { curEl = { name: p[1], count: parseInt(p[2], 10) || 0, props: [] }; elements.push(curEl); }
      else if (p[0] === "property" && curEl) {
        if (p[1] === "list") curEl.props.push({ list: true, countType: p[2], itemType: p[3], name: p[4] });
        else curEl.props.push({ list: false, type: p[1], name: p[2] });
      }
    });
    var little = format !== "binary_big_endian";
    var view = new DataView(buffer);
    var offset = headerEnd;
    var tokens = null, tokenPos = 0;
    if (format === "ascii") {
      tokens = decodeText(buffer.slice(headerEnd)).trim().split(/\s+/);
    }
    function readScalar(type) {
      if (format === "ascii") return parseFloat(tokens[tokenPos++]);
      var info = PLY_TYPES[type];
      if (!info) throw new Error("Unsupported PLY property type: " + type);
      var v = view[info[1]](offset, little);
      offset += info[0];
      return v;
    }
    var data = {};
    elements.forEach(function (el) {
      var rows = [];
      for (var r = 0; r < el.count; r++) {
        var row = {};
        el.props.forEach(function (prop) {
          if (prop.list) {
            var n = readScalar(prop.countType), arr = [];
            for (var q = 0; q < n; q++) arr.push(readScalar(prop.itemType));
            row[prop.name] = arr;
          } else {
            row[prop.name] = readScalar(prop.type);
          }
        });
        rows.push(row);
      }
      data[el.name] = rows;
    });
    var verts = data.vertex || [];
    if (!verts.length) throw new Error("This PLY file has no vertices.");
    function vertAt(i) {
      var v = verts[i];
      if (!v) return null;
      var out = { p: [v.x || 0, v.y || 0, v.z || 0] };
      if (v.nx !== undefined) out.n = [v.nx, v.ny || 0, v.nz || 0];
      var u = v.s !== undefined ? v.s : (v.u !== undefined ? v.u : v.texture_u);
      var w = v.t !== undefined ? v.t : (v.v !== undefined ? v.v : v.texture_v);
      if (u !== undefined && w !== undefined) out.uv = [u, w];
      if (v.red !== undefined) {
        var s = (v.red > 1 || v.green > 1 || v.blue > 1) ? 1 / 255 : 1;
        out.c = [v.red * s, (v.green || 0) * s, (v.blue || 0) * s];
      }
      return out;
    }
    var b = new Builder("");
    var faces = data.face || [];
    if (faces.length) {
      faces.forEach(function (f) {
        var list = f.vertex_indices || f.vertex_index || f.indices || [];
        var vs = list.map(vertAt).filter(Boolean);
        if (vs.length >= 3) b.poly(vs);
      });
    } else {
      /* point cloud: show as tiny triangles so something is visible */
      for (var j = 0; j < verts.length; j++) {
        var v0 = vertAt(j), s2 = 0.01;
        b.tri(v0,
          { p: [v0.p[0] + s2, v0.p[1], v0.p[2]], c: v0.c },
          { p: [v0.p[0], v0.p[1] + s2, v0.p[2]], c: v0.c });
      }
    }
    return finish([b]);
  }

  /* ---------------- shared polygon soup (FBX / USD) ---------------- */
  function soupFromPolygons(vertices, polyIndices, normals, uvs, name, color) {
    var b = new Builder(name || "");
    if (color) b.color = color;
    var corner = 0;
    var poly = [];
    function cornerVert(index, cornerIndex) {
      var v = { p: [vertices[index * 3] || 0, vertices[index * 3 + 1] || 0, vertices[index * 3 + 2] || 0] };
      if (normals && normals.length) {
        var ni = normals.length >= vertices.length ? index : cornerIndex;
        if (normals[ni * 3] !== undefined) v.n = [normals[ni * 3], normals[ni * 3 + 1], normals[ni * 3 + 2]];
      }
      if (uvs && uvs.length) {
        var ui = uvs.length / 2 >= vertices.length / 3 ? index : cornerIndex;
        if (uvs[ui * 2] !== undefined) v.uv = [uvs[ui * 2], uvs[ui * 2 + 1]];
      }
      return v;
    }
    for (var i = 0; i < polyIndices.length; i++) {
      var raw = polyIndices[i];
      var end = raw < 0;
      var index = end ? ~raw : raw;
      poly.push(cornerVert(index, corner));
      corner++;
      if (end) {
        if (poly.length >= 3) b.poly(poly);
        poly = [];
      }
    }
    if (poly.length >= 3) b.poly(poly);
    return b;
  }

  function inflate(bytes, format) {
    if (typeof DecompressionStream === "undefined") {
      return Promise.reject(new Error("This browser cannot decompress this file. Please export it as GLB instead."));
    }
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(format));
    return new Response(stream).arrayBuffer();
  }

  /* ---------------- FBX ---------------- */
  function fbxArray(text, label) {
    var re = new RegExp(label + ":\\s*\\*\\d+\\s*\\{\\s*a:\\s*([\\s\\S]*?)\\}");
    var m = re.exec(text);
    return m ? numbers(m[1]) : null;
  }
  function parseFBXAscii(text) {
    var builders = [];
    var geoStarts = [];
    var re = /Geometry:\s*\d+,\s*"Geometry::([^"]*)"/g, m;
    while ((m = re.exec(text))) geoStarts.push({ at: m.index, name: m[1] });
    if (!geoStarts.length) {
      var v = fbxArray(text, "Vertices"), p = fbxArray(text, "PolygonVertexIndex");
      if (v && p) builders.push(soupFromPolygons(v, p, fbxArray(text, "Normals"), fbxArray(text, "UV"), ""));
      return finish(builders);
    }
    geoStarts.forEach(function (g, i) {
      var end = i + 1 < geoStarts.length ? geoStarts[i + 1].at : text.length;
      var modelAt = text.indexOf("\n\tModel:", g.at);
      if (modelAt !== -1 && modelAt < end) end = modelAt;
      var slice = text.slice(g.at, end);
      var v = fbxArray(slice, "Vertices"), p = fbxArray(slice, "PolygonVertexIndex");
      if (v && p) builders.push(soupFromPolygons(v, p, fbxArray(slice, "Normals"), fbxArray(slice, "UV"), g.name));
    });
    return finish(builders);
  }

  function parseFBXBinary(buffer) {
    var view = new DataView(buffer);
    var version = view.getUint32(23, true);
    var wide = version >= 7500;
    var pending = [];
    function readNode(offset) {
      var endOffset, numProps, propLen, headerSize;
      if (wide) {
        endOffset = Number(view.getBigUint64(offset, true));
        numProps = Number(view.getBigUint64(offset + 8, true));
        propLen = Number(view.getBigUint64(offset + 16, true));
        headerSize = 25;
      } else {
        endOffset = view.getUint32(offset, true);
        numProps = view.getUint32(offset + 4, true);
        propLen = view.getUint32(offset + 8, true);
        headerSize = 13;
      }
      if (endOffset === 0) return null;
      var nameLen = view.getUint8(offset + (wide ? 24 : 12));
      var nameStart = offset + headerSize;
      var name = decodeText(buffer.slice(nameStart, nameStart + nameLen));
      var p = nameStart + nameLen;
      var props = [];
      for (var i = 0; i < numProps; i++) {
        var type = String.fromCharCode(view.getUint8(p)); p++;
        if (type === "Y") { props.push(view.getInt16(p, true)); p += 2; }
        else if (type === "C") { props.push(!!view.getUint8(p)); p += 1; }
        else if (type === "I") { props.push(view.getInt32(p, true)); p += 4; }
        else if (type === "F") { props.push(view.getFloat32(p, true)); p += 4; }
        else if (type === "D") { props.push(view.getFloat64(p, true)); p += 8; }
        else if (type === "L") { props.push(Number(view.getBigInt64(p, true))); p += 8; }
        else if (type === "R" || type === "S") {
          var len = view.getUint32(p, true); p += 4;
          props.push(type === "S" ? decodeText(buffer.slice(p, p + len)) : buffer.slice(p, p + len));
          p += len;
        } else if ("fdl ibc".replace(" ", "").indexOf(type) !== -1) {
          var arrLen = view.getUint32(p, true);
          var encoding = view.getUint32(p + 4, true);
          var compLen = view.getUint32(p + 8, true);
          p += 12;
          var raw = buffer.slice(p, p + compLen);
          p += compLen;
          var holder = { __fbxArray: true, type: type, length: arrLen, value: null };
          if (encoding === 1) {
            pending.push(inflate(new Uint8Array(raw), "deflate").then(function (buf) {
              holder.value = typedFrom(buf, type);
            }));
          } else {
            holder.value = typedFrom(raw, type);
          }
          props.push(holder);
        } else {
          throw new Error("Unsupported binary FBX property type: " + type);
        }
      }
      var node = { name: name, props: props, children: [] };
      var childAt = nameStart + nameLen + propLen;
      while (childAt < endOffset) {
        var child = readNode(childAt);
        if (!child) break;
        node.children.push(child.node);
        childAt = child.end;
      }
      return { node: node, end: endOffset };
    }
    function typedFrom(buf, type) {
      if (type === "f") return Array.from(new Float32Array(buf.slice(0)));
      if (type === "d") return Array.from(new Float64Array(buf.slice(0)));
      if (type === "i") return Array.from(new Int32Array(buf.slice(0)));
      if (type === "l") return Array.from(new BigInt64Array(buf.slice(0))).map(Number);
      return Array.from(new Uint8Array(buf));
    }
    var roots = [];
    var offset = 27;
    while (offset < buffer.byteLength) {
      var r = readNode(offset);
      if (!r) break;
      roots.push(r.node);
      offset = r.end;
    }
    return Promise.all(pending).then(function () {
      var builders = [];
      function findAll(node, name, out) {
        if (node.name === name) out.push(node);
        node.children.forEach(function (c) { findAll(c, name, out); });
        return out;
      }
      function propArray(node, childName) {
        for (var i = 0; i < node.children.length; i++) {
          var c = node.children[i];
          if (c.name === childName && c.props[0] && c.props[0].__fbxArray) return c.props[0].value;
        }
        return null;
      }
      function nestedArray(node, parentName, childName) {
        for (var i = 0; i < node.children.length; i++) {
          if (node.children[i].name === parentName) {
            var v = propArray(node.children[i], childName);
            if (v) return v;
          }
        }
        return null;
      }
      roots.forEach(function (root) {
        findAll(root, "Geometry", []).forEach(function (geo) {
          var v = propArray(geo, "Vertices");
          var p = propArray(geo, "PolygonVertexIndex");
          if (!v || !p) return;
          var name = "";
          if (typeof geo.props[1] === "string") name = geo.props[1].replace(/^Geometry::/, "").split("\x00")[0];
          builders.push(soupFromPolygons(v, p,
            nestedArray(geo, "LayerElementNormal", "Normals"),
            nestedArray(geo, "LayerElementUV", "UV"), name));
        });
      });
      return finish(builders);
    });
  }
  function parseFBX(buffer) {
    var head = decodeText(buffer.slice(0, 21));
    if (head.indexOf("Kaydara FBX Binary") === 0) return parseFBXBinary(buffer);
    return Promise.resolve(parseFBXAscii(decodeText(buffer)));
  }

  /* ---------------- tiny XML parser (for Collada) ---------------- */
  function parseXML(text) {
    var root = { tag: "#root", attrs: {}, children: [], text: "" };
    var stack = [root];
    var i = 0;
    while (i < text.length) {
      var lt = text.indexOf("<", i);
      if (lt === -1) { stack[stack.length - 1].text += text.slice(i); break; }
      if (lt > i) stack[stack.length - 1].text += text.slice(i, lt);
      if (text.startsWith("<!--", lt)) {
        var cEnd = text.indexOf("-->", lt);
        i = cEnd === -1 ? text.length : cEnd + 3;
        continue;
      }
      if (text.startsWith("<![CDATA[", lt)) {
        var cdEnd = text.indexOf("]]>", lt);
        stack[stack.length - 1].text += text.slice(lt + 9, cdEnd === -1 ? text.length : cdEnd);
        i = cdEnd === -1 ? text.length : cdEnd + 3;
        continue;
      }
      var gt = text.indexOf(">", lt);
      if (gt === -1) break;
      var inside = text.slice(lt + 1, gt);
      i = gt + 1;
      if (inside[0] === "?" || inside[0] === "!") continue;
      if (inside[0] === "/") {
        if (stack.length > 1) stack.pop();
        continue;
      }
      var selfClose = /\/\s*$/.test(inside);
      if (selfClose) inside = inside.replace(/\/\s*$/, "");
      var sp = inside.search(/\s/);
      var tag = (sp === -1 ? inside : inside.slice(0, sp)).split(":").pop();
      var attrs = {};
      var attrRe = /([A-Za-z0-9_:\-\.]+)\s*=\s*"([^"]*)"|([A-Za-z0-9_:\-\.]+)\s*=\s*'([^']*)'/g, am;
      var attrStr = sp === -1 ? "" : inside.slice(sp);
      while ((am = attrRe.exec(attrStr))) {
        attrs[(am[1] || am[3]).split(":").pop()] = am[2] !== undefined ? am[2] : am[4];
      }
      var node = { tag: tag, attrs: attrs, children: [], text: "" };
      stack[stack.length - 1].children.push(node);
      if (!selfClose) stack.push(node);
    }
    return root;
  }
  function xmlFindAll(node, tag, out) {
    out = out || [];
    node.children.forEach(function (c) {
      if (c.tag === tag) out.push(c);
      xmlFindAll(c, tag, out);
    });
    return out;
  }
  function xmlChild(node, tag) {
    for (var i = 0; i < node.children.length; i++) if (node.children[i].tag === tag) return node.children[i];
    return null;
  }
  function xmlText(node) {
    var s = node.text || "";
    node.children.forEach(function (c) { s += " " + xmlText(c); });
    return s;
  }

  /* 4x4 matrices, column-major like Three.js */
  function matIdentity() { return [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]; }
  function matMul(a, b) {
    var out = new Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return out;
  }
  function matPoint(m, p) {
    return [
      m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12],
      m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
      m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]
    ];
  }
  function matNormal(m, n) {
    var x = m[0] * n[0] + m[4] * n[1] + m[8] * n[2];
    var y = m[1] * n[0] + m[5] * n[1] + m[9] * n[2];
    var z = m[2] * n[0] + m[6] * n[1] + m[10] * n[2];
    var len = Math.hypot(x, y, z) || 1;
    return [x / len, y / len, z / len];
  }

  /* ---------------- DAE / Collada ---------------- */
  function parseDAE(buffer) {
    var doc = parseXML(decodeText(buffer));
    var upAxis = "Y_UP";
    var upNode = xmlFindAll(doc, "up_axis")[0];
    if (upNode) upAxis = xmlText(upNode).trim();
    var unitScale = 1;
    var unitNode = xmlFindAll(doc, "unit")[0];
    if (unitNode && unitNode.attrs.meter) unitScale = parseFloat(unitNode.attrs.meter) || 1;

    /* effects -> diffuse colour, materials -> effect */
    var effectColor = {};
    xmlFindAll(doc, "effect").forEach(function (eff) {
      var diffuse = xmlFindAll(eff, "diffuse")[0];
      var colorNode = diffuse ? xmlChild(diffuse, "color") : null;
      if (colorNode) {
        var c = numbers(xmlText(colorNode));
        if (c.length >= 3) effectColor[eff.attrs.id] = [c[0], c[1], c[2]];
      }
    });
    var materialColor = {};
    xmlFindAll(doc, "material").forEach(function (mat) {
      var inst = xmlChild(mat, "instance_effect");
      if (inst && inst.attrs.url) {
        var effId = inst.attrs.url.replace(/^#/, "");
        if (effectColor[effId]) {
          materialColor[mat.attrs.id] = effectColor[effId];
          if (mat.attrs.name) materialColor[mat.attrs.name] = effectColor[effId];
        }
      }
    });

    /* geometries: id -> [{builder template data, materialSymbol}] */
    var geometries = {};
    xmlFindAll(doc, "geometry").forEach(function (geo) {
      var mesh = xmlChild(geo, "mesh");
      if (!mesh) return;
      var sources = {};
      xmlFindAll(mesh, "source").forEach(function (src) {
        var fa = xmlChild(src, "float_array");
        var stride = 3;
        var accessor = xmlFindAll(src, "accessor")[0];
        if (accessor && accessor.attrs.stride) stride = parseInt(accessor.attrs.stride, 10) || 3;
        sources[src.attrs.id] = { data: fa ? numbers(xmlText(fa)) : [], stride: stride };
      });
      var verticesId = null, positionSource = null;
      var verticesNode = xmlChild(mesh, "vertices");
      if (verticesNode) {
        verticesId = verticesNode.attrs.id;
        verticesNode.children.forEach(function (inp) {
          if (inp.tag === "input" && inp.attrs.semantic === "POSITION") {
            positionSource = (inp.attrs.source || "").replace(/^#/, "");
          }
        });
      }
      var prims = [];
      ["triangles", "polylist", "polygons"].forEach(function (kind) {
        mesh.children.forEach(function (prim) {
          if (prim.tag !== kind) return;
          var inputs = [];
          var maxOffset = 0;
          prim.children.forEach(function (inp) {
            if (inp.tag !== "input") return;
            var offset = parseInt(inp.attrs.offset || "0", 10);
            maxOffset = Math.max(maxOffset, offset);
            inputs.push({
              semantic: inp.attrs.semantic,
              source: (inp.attrs.source || "").replace(/^#/, ""),
              offset: offset
            });
          });
          var stride = maxOffset + 1;
          var pNode = xmlChild(prim, "p");
          var indices = pNode ? numbers(xmlText(pNode)).map(function (v) { return Math.round(v); }) : [];
          var vcount = null;
          var vcNode = xmlChild(prim, "vcount");
          if (vcNode) vcount = numbers(xmlText(vcNode)).map(function (v) { return Math.round(v); });
          if (kind === "polygons") {
            /* multiple <p> children, one per polygon */
            indices = []; vcount = [];
            prim.children.forEach(function (child) {
              if (child.tag !== "p") return;
              var arr = numbers(xmlText(child)).map(function (v) { return Math.round(v); });
              vcount.push(arr.length / stride);
              indices = indices.concat(arr);
            });
          }
          if (!vcount) {
            var total = indices.length / stride;
            vcount = [];
            for (var q = 0; q + 2 < total; q += 3) vcount.push(3);
          }
          prims.push({
            inputs: inputs, stride: stride, indices: indices, vcount: vcount,
            material: prim.attrs.material || ""
          });
        });
      });
      geometries[geo.attrs.id] = {
        name: geo.attrs.name || geo.attrs.id || "",
        sources: sources, verticesId: verticesId, positionSource: positionSource, prims: prims
      };
    });

    function buildPrim(geo, prim, matrix, color) {
      var b = new Builder(geo.name);
      if (color) b.color = color;
      function sourceFor(semantic) {
        for (var i = 0; i < prim.inputs.length; i++) {
          var inp = prim.inputs[i];
          var match = semantic === "POSITION"
            ? (inp.semantic === "POSITION" || (inp.semantic === "VERTEX" && inp.source === geo.verticesId))
            : inp.semantic === semantic;
          if (match) {
            var srcId = inp.semantic === "VERTEX" ? geo.positionSource : inp.source;
            return { src: geo.sources[srcId], offset: inp.offset };
          }
        }
        return null;
      }
      var posIn = sourceFor("POSITION"), norIn = sourceFor("NORMAL"), uvIn = sourceFor("TEXCOORD");
      if (!posIn || !posIn.src) return b;
      var cursor = 0;
      prim.vcount.forEach(function (count) {
        var verts = [];
        for (var k = 0; k < count; k++) {
          var base = (cursor + k) * prim.stride;
          var pi = prim.indices[base + posIn.offset] * posIn.src.stride;
          var p = [posIn.src.data[pi] || 0, posIn.src.data[pi + 1] || 0, posIn.src.data[pi + 2] || 0];
          p = [p[0] * unitScale, p[1] * unitScale, p[2] * unitScale];
          var vert = { p: matPoint(matrix, p) };
          if (norIn && norIn.src) {
            var ni = prim.indices[base + norIn.offset] * norIn.src.stride;
            vert.n = matNormal(matrix, [norIn.src.data[ni] || 0, norIn.src.data[ni + 1] || 0, norIn.src.data[ni + 2] || 0]);
          }
          if (uvIn && uvIn.src) {
            var ui = prim.indices[base + uvIn.offset] * uvIn.src.stride;
            vert.uv = [uvIn.src.data[ui] || 0, uvIn.src.data[ui + 1] || 0];
          }
          verts.push(vert);
        }
        cursor += count;
        if (verts.length >= 3) b.poly(verts);
      });
      return b;
    }

    function axisFix(p) {
      if (upAxis === "Z_UP") return [p[0], p[2], -p[1]];
      if (upAxis === "X_UP") return [-p[1], p[0], p[2]];
      return p;
    }
    function fixBuilder(b) {
      if (upAxis === "Y_UP") return b;
      for (var i = 0; i < b.positions.length; i += 3) {
        var p = axisFix([b.positions[i], b.positions[i + 1], b.positions[i + 2]]);
        b.positions[i] = p[0]; b.positions[i + 1] = p[1]; b.positions[i + 2] = p[2];
        var n = axisFix([b.normals[i], b.normals[i + 1], b.normals[i + 2]]);
        b.normals[i] = n[0]; b.normals[i + 1] = n[1]; b.normals[i + 2] = n[2];
      }
      return b;
    }

    var builders = [];
    var instanced = false;
    function nodeMatrix(node, parent) {
      var m = parent;
      node.children.forEach(function (child) {
        if (child.tag === "matrix") {
          var v = numbers(xmlText(child));
          if (v.length === 16) {
            /* Collada matrices are row-major */
            var cm = [v[0],v[4],v[8],v[12], v[1],v[5],v[9],v[13], v[2],v[6],v[10],v[14], v[3],v[7],v[11],v[15]];
            m = matMul(m, cm);
          }
        } else if (child.tag === "translate") {
          var t = numbers(xmlText(child));
          var tm = matIdentity(); tm[12] = t[0] || 0; tm[13] = t[1] || 0; tm[14] = t[2] || 0;
          m = matMul(m, tm);
        } else if (child.tag === "scale") {
          var s = numbers(xmlText(child));
          var sm = matIdentity(); sm[0] = s[0] || 1; sm[5] = s[1] || 1; sm[10] = s[2] || 1;
          m = matMul(m, sm);
        } else if (child.tag === "rotate") {
          var r = numbers(xmlText(child));
          var axis = [r[0] || 0, r[1] || 0, r[2] || 0];
          var len = Math.hypot(axis[0], axis[1], axis[2]) || 1;
          var x = axis[0] / len, y = axis[1] / len, z = axis[2] / len;
          var ang = (r[3] || 0) * Math.PI / 180;
          var c = Math.cos(ang), sn = Math.sin(ang), ic = 1 - c;
          var rm = [
            c + x * x * ic, y * x * ic + z * sn, z * x * ic - y * sn, 0,
            x * y * ic - z * sn, c + y * y * ic, z * y * ic + x * sn, 0,
            x * z * ic + y * sn, y * z * ic - x * sn, c + z * z * ic, 0,
            0, 0, 0, 1
          ];
          m = matMul(m, rm);
        }
      });
      return m;
    }
    function walkNode(node, parentMatrix) {
      var matrix = nodeMatrix(node, parentMatrix);
      node.children.forEach(function (child) {
        if (child.tag === "instance_geometry") {
          var geoId = (child.attrs.url || "").replace(/^#/, "");
          var geo = geometries[geoId];
          if (!geo) return;
          instanced = true;
          var symbolColor = {};
          xmlFindAll(child, "instance_material").forEach(function (im) {
            var target = (im.attrs.target || "").replace(/^#/, "");
            if (materialColor[target]) symbolColor[im.attrs.symbol] = materialColor[target];
          });
          geo.prims.forEach(function (prim) {
            var color = symbolColor[prim.material] || materialColor[prim.material] || null;
            builders.push(fixBuilder(buildPrim(geo, prim, matrix, color)));
          });
        } else if (child.tag === "node") {
          walkNode(child, matrix);
        }
      });
    }
    var scene = xmlFindAll(doc, "visual_scene")[0];
    if (scene) scene.children.forEach(function (n) { if (n.tag === "node") walkNode(n, matIdentity()); });
    if (!instanced) {
      Object.keys(geometries).forEach(function (id) {
        var geo = geometries[id];
        geo.prims.forEach(function (prim) {
          builders.push(fixBuilder(buildPrim(geo, prim, matIdentity(), materialColor[prim.material] || null)));
        });
      });
    }
    return finish(builders);
  }

  /* ---------------- 3DS ---------------- */
  function parse3DS(buffer) {
    var view = new DataView(buffer);
    var materials = {};
    var objects = [];
    function readCString(offset, end) {
      var s = "";
      while (offset < end) {
        var ch = view.getUint8(offset++);
        if (!ch) break;
        s += String.fromCharCode(ch);
      }
      return { text: s, next: offset };
    }
    function parseColor(start, end) {
      var offset = start;
      while (offset + 6 <= end) {
        var id = view.getUint16(offset, true);
        var len = view.getUint32(offset + 2, true);
        if (len < 6) break;
        if (id === 0x0011 || id === 0x0012) {
          return [view.getUint8(offset + 6) / 255, view.getUint8(offset + 7) / 255, view.getUint8(offset + 8) / 255];
        }
        if (id === 0x0010 || id === 0x0013) {
          return [view.getFloat32(offset + 6, true), view.getFloat32(offset + 10, true), view.getFloat32(offset + 14, true)];
        }
        offset += len;
      }
      return null;
    }
    function walk(start, end, ctx) {
      var offset = start;
      while (offset + 6 <= end) {
        var id = view.getUint16(offset, true);
        var len = view.getUint32(offset + 2, true);
        if (len < 6 || offset + len > buffer.byteLength) break;
        var body = offset + 6, chunkEnd = offset + len;
        if (id === 0x4D4D || id === 0x3D3D) {
          walk(body, chunkEnd, ctx);
        } else if (id === 0xAFFF) {
          var mat = { name: "", color: null };
          walk(body, chunkEnd, { material: mat });
          if (mat.name) materials[mat.name] = mat.color;
        } else if (id === 0xA000 && ctx.material) {
          ctx.material.name = readCString(body, chunkEnd).text;
        } else if (id === 0xA020 && ctx.material) {
          ctx.material.color = parseColor(body, chunkEnd);
        } else if (id === 0x4000) {
          var nameRes = readCString(body, chunkEnd);
          var obj = { name: nameRes.text, vertices: [], uvs: [], faces: [], faceMaterials: {} };
          walk(nameRes.next, chunkEnd, { object: obj });
          if (obj.vertices.length && obj.faces.length) objects.push(obj);
        } else if (id === 0x4100 && ctx.object) {
          walk(body, chunkEnd, ctx);
        } else if (id === 0x4110 && ctx.object) {
          var nv = view.getUint16(body, true);
          for (var i = 0; i < nv; i++) {
            var o = body + 2 + i * 12;
            /* 3DS is Z-up: convert to Y-up */
            ctx.object.vertices.push([
              view.getFloat32(o, true),
              view.getFloat32(o + 8, true),
              -view.getFloat32(o + 4, true)
            ]);
          }
        } else if (id === 0x4140 && ctx.object) {
          var nu = view.getUint16(body, true);
          for (var u = 0; u < nu; u++) {
            var uo = body + 2 + u * 8;
            ctx.object.uvs.push([view.getFloat32(uo, true), view.getFloat32(uo + 4, true)]);
          }
        } else if (id === 0x4120 && ctx.object) {
          var nf = view.getUint16(body, true);
          for (var f = 0; f < nf; f++) {
            var fo = body + 2 + f * 8;
            ctx.object.faces.push([
              view.getUint16(fo, true),
              view.getUint16(fo + 2, true),
              view.getUint16(fo + 4, true)
            ]);
          }
          walk(body + 2 + nf * 8, chunkEnd, ctx);
        } else if (id === 0x4130 && ctx.object) {
          var matRes = readCString(body, chunkEnd);
          var count = view.getUint16(matRes.next, true);
          for (var q = 0; q < count; q++) {
            var faceIndex = view.getUint16(matRes.next + 2 + q * 2, true);
            ctx.object.faceMaterials[faceIndex] = matRes.text;
          }
        }
        offset += len;
      }
    }
    walk(0, buffer.byteLength, {});
    var builders = [];
    objects.forEach(function (obj) {
      var byMaterial = {};
      obj.faces.forEach(function (face, fi) {
        var matName = obj.faceMaterials[fi] || "";
        if (!byMaterial[matName]) {
          var b = new Builder(obj.name);
          if (materials[matName]) b.color = materials[matName];
          byMaterial[matName] = b;
          builders.push(b);
        }
        var vs = face.map(function (vi) {
          return { p: obj.vertices[vi] || [0, 0, 0], uv: obj.uvs[vi] || null };
        });
        byMaterial[matName].tri(vs[0], vs[1], vs[2]);
      });
    });
    return finish(builders);
  }

  /* ---------------- USDZ (zip with USDA text) ---------------- */
  function parseUSDA(text) {
    var upZ = /upAxis\s*=\s*"Z"/.test(text);
    var builders = [];
    var meshRe = /def\s+Mesh\s+"([^"]*)"\s*\{/g, m;
    function blockFrom(start) {
      var depth = 1, i = start;
      while (i < text.length && depth > 0) {
        if (text[i] === "{") depth++;
        else if (text[i] === "}") depth--;
        i++;
      }
      return text.slice(start, i - 1);
    }
    function tuples(block, label) {
      var re = new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*=\\s*\\[([\\s\\S]*?)\\]");
      var mm = re.exec(block);
      if (!mm) return null;
      var out = [];
      var tupleRe = /\(([^)]*)\)/g, tm;
      while ((tm = tupleRe.exec(mm[1]))) out.push(numbers(tm[1]));
      return out;
    }
    function intList(block, label) {
      var re = new RegExp(label + "\\s*=\\s*\\[([\\s\\S]*?)\\]");
      var mm = re.exec(block);
      return mm ? numbers(mm[1]).map(function (v) { return Math.round(v); }) : null;
    }
    while ((m = meshRe.exec(text))) {
      var block = blockFrom(meshRe.lastIndex);
      var points = tuples(block, "points");
      var indices = intList(block, "faceVertexIndices");
      if (!points || !indices) continue;
      var counts = intList(block, "faceVertexCounts");
      var normals = tuples(block, "normals");
      var displayColor = tuples(block, "primvars:displayColor");
      var st = tuples(block, "primvars:st");
      /* transform */
      var matrix = null;
      var tm2 = /xformOp:transform\s*=\s*\(\s*\(([^)]*)\)\s*,\s*\(([^)]*)\)\s*,\s*\(([^)]*)\)\s*,\s*\(([^)]*)\)\s*\)/.exec(block);
      if (tm2) {
        var rows = [numbers(tm2[1]), numbers(tm2[2]), numbers(tm2[3]), numbers(tm2[4])];
        matrix = [
          rows[0][0], rows[0][1], rows[0][2], 0,
          rows[1][0], rows[1][1], rows[1][2], 0,
          rows[2][0], rows[2][1], rows[2][2], 0,
          rows[3][0], rows[3][1], rows[3][2], 1
        ];
      }
      function fix(p) {
        var q = matrix ? matPoint(matrix, p) : p;
        return upZ ? [q[0], q[2], -q[1]] : q;
      }
      var b = new Builder(m[1]);
      if (displayColor && displayColor.length === 1) b.color = displayColor[0].slice(0, 3);
      var cursor = 0, corner = 0;
      var polys = [];
      if (counts) {
        counts.forEach(function (c) { polys.push(indices.slice(cursor, cursor + c)); cursor += c; });
      } else {
        for (var q2 = 0; q2 + 2 < indices.length; q2 += 3) polys.push(indices.slice(q2, q2 + 3));
      }
      polys.forEach(function (polyIdx) {
        var verts = polyIdx.map(function (vi) {
          var vert = { p: fix(points[vi] || [0, 0, 0]) };
          if (normals && normals.length) {
            var n = normals.length >= points.length ? normals[vi] : normals[corner];
            if (n) vert.n = upZ ? [n[0], n[2], -n[1]] : n.slice(0, 3);
          }
          if (st && st.length) {
            var s = st.length >= points.length ? st[vi] : st[corner];
            if (s) vert.uv = [s[0], s[1]];
          }
          if (displayColor && displayColor.length > 1) {
            var c = displayColor.length >= points.length ? displayColor[vi] : displayColor[corner];
            if (c) vert.c = c.slice(0, 3);
          }
          corner++;
          return vert;
        });
        if (verts.length >= 3) b.poly(verts);
      });
      builders.push(b);
    }
    return finish(builders);
  }

  function parseUSDZ(buffer) {
    var view = new DataView(buffer);
    /* find End Of Central Directory */
    var eocd = -1;
    for (var i = buffer.byteLength - 22; i >= Math.max(0, buffer.byteLength - 66000); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd === -1) throw new Error("This USDZ file is not a readable zip archive.");
    var count = view.getUint16(eocd + 10, true);
    var cdOffset = view.getUint32(eocd + 16, true);
    var entries = [];
    var p = cdOffset;
    for (var e = 0; e < count; e++) {
      if (view.getUint32(p, true) !== 0x02014b50) break;
      var method = view.getUint16(p + 10, true);
      var compSize = view.getUint32(p + 20, true);
      var nameLen = view.getUint16(p + 28, true);
      var extraLen = view.getUint16(p + 30, true);
      var commentLen = view.getUint16(p + 32, true);
      var localOffset = view.getUint32(p + 42, true);
      var name = decodeText(buffer.slice(p + 46, p + 46 + nameLen));
      entries.push({ name: name, method: method, compSize: compSize, localOffset: localOffset });
      p += 46 + nameLen + extraLen + commentLen;
    }
    var candidate = null;
    entries.forEach(function (en) {
      var ext = extOf(en.name);
      if (ext === "usda" && !candidate) candidate = en;
    });
    if (!candidate) entries.forEach(function (en) {
      var ext = extOf(en.name);
      if ((ext === "usd" || ext === "usdc") && !candidate) candidate = en;
    });
    if (!candidate) throw new Error("No USD scene was found inside this USDZ file.");
    var lo = candidate.localOffset;
    if (view.getUint32(lo, true) !== 0x04034b50) throw new Error("This USDZ file is damaged.");
    var lNameLen = view.getUint16(lo + 26, true);
    var lExtraLen = view.getUint16(lo + 28, true);
    var dataStart = lo + 30 + lNameLen + lExtraLen;
    var data = buffer.slice(dataStart, dataStart + candidate.compSize);
    var read = candidate.method === 0
      ? Promise.resolve(data)
      : candidate.method === 8
        ? inflate(new Uint8Array(data), "deflate-raw")
        : Promise.reject(new Error("Unsupported compression inside this USDZ file."));
    return read.then(function (buf) {
      var head = decodeText(buf.slice(0, 64));
      if (head.indexOf("#usda") === -1 && head.indexOf("def ") === -1 && head.indexOf("over ") === -1) {
        throw new Error("This USDZ contains a binary USDC scene, which browsers cannot read directly. Please export it again as USDZ with a text USDA scene, or convert it to GLB.");
      }
      return parseUSDA(decodeText(buf));
    });
  }

  /* ---------------- entry point ---------------- */
  function parse(buffer, ext) {
    ext = String(ext || "").toLowerCase();
    try {
      switch (ext) {
        case "obj": return Promise.resolve(parseOBJ(buffer));
        case "stl": return Promise.resolve(parseSTL(buffer));
        case "ply": return Promise.resolve(parsePLY(buffer));
        case "dae": return Promise.resolve(parseDAE(buffer));
        case "3ds": return Promise.resolve(parse3DS(buffer));
        case "fbx": return parseFBX(buffer);
        case "usdz": return parseUSDZ(buffer);
        default:
          return Promise.reject(new Error("Unsupported 3D format: ." + ext));
      }
    } catch (err) {
      return Promise.reject(err);
    }
  }

  global.AQIQ3D = {
    SUPPORTED: SUPPORTED,
    extOf: extOf,
    parse: parse,
    _parseXML: parseXML
  };
})(typeof window !== "undefined" ? window : globalThis);
