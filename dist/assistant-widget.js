var js = Object.defineProperty;
var Ei = (e) => {
  throw TypeError(e);
};
var Rs = (e, t, r) => t in e ? js(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var ie = (e, t, r) => Rs(e, typeof t != "symbol" ? t + "" : t, r), Ln = (e, t, r) => t.has(e) || Ei("Cannot " + r);
var c = (e, t, r) => (Ln(e, t, "read from private field"), r ? r.call(e) : t.get(e)), T = (e, t, r) => t.has(e) ? Ei("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), S = (e, t, r, n) => (Ln(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r), K = (e, t, r) => (Ln(e, t, "access private method"), r);
var Vi = Array.isArray, Ls = Array.prototype.indexOf, Cn = Array.from, mn = Object.keys, wn = Object.defineProperty, Lt = Object.getOwnPropertyDescriptor, Ps = Object.getOwnPropertyDescriptors, Fs = Object.prototype, Bs = Array.prototype, Ki = Object.getPrototypeOf, Ci = Object.isExtensible;
function Us(e) {
  return typeof e == "function";
}
const Br = () => {
};
function Hs(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Zi() {
  var e, t, r = new Promise((n, i) => {
    e = n, t = i;
  });
  return { promise: r, resolve: e, reject: t };
}
const fe = 2, ai = 4, si = 8, Ws = 1 << 24, ot = 16, pt = 32, Tt = 64, Tn = 128, Ye = 512, he = 1024, Ie = 2048, it = 4096, Me = 8192, vt = 16384, an = 32768, Ut = 65536, Ti = 1 << 17, Ji = 1 << 18, Qt = 1 << 19, Gs = 1 << 20, gt = 1 << 25, Ht = 32768, Un = 1 << 21, oi = 1 << 22, _t = 1 << 23, Yr = Symbol("$state"), ea = Symbol("legacy props"), Ys = Symbol(""), rr = new class extends Error {
  constructor() {
    super(...arguments);
    ie(this, "name", "StaleReactionError");
    ie(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), An = 3, Xt = 8;
function ta(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Qs() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Xs(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Vs() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ks(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Zs() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Js() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function eo(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function to() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ro() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function no() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function io() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ao = 1, so = 2, ra = 4, oo = 8, lo = 16, co = 1, uo = 4, fo = 8, go = 16, ho = 4, na = 1, vo = 2, ia = "[", Mn = "[!", li = "]", Wt = {}, ge = Symbol(), po = "http://www.w3.org/1999/xhtml";
function sn(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function mo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
let j = !1;
function ht(e) {
  j = e;
}
let N;
function ve(e) {
  if (e === null)
    throw sn(), Wt;
  return N = e;
}
function Dr() {
  return ve(/* @__PURE__ */ Qe(N));
}
function P(e) {
  if (j) {
    if (/* @__PURE__ */ Qe(N) !== null)
      throw sn(), Wt;
    N = e;
  }
}
function Vr(e = 1) {
  if (j) {
    for (var t = e, r = N; t--; )
      r = /** @type {TemplateNode} */
      /* @__PURE__ */ Qe(r);
    N = r;
  }
}
function bn(e = !0) {
  for (var t = 0, r = N; ; ) {
    if (r.nodeType === Xt) {
      var n = (
        /** @type {Comment} */
        r.data
      );
      if (n === li) {
        if (t === 0) return r;
        t -= 1;
      } else (n === ia || n === Mn) && (t += 1);
    }
    var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Qe(r)
    );
    e && r.remove(), r = i;
  }
}
function aa(e) {
  if (!e || e.nodeType !== Xt)
    throw sn(), Wt;
  return (
    /** @type {Comment} */
    e.data
  );
}
function sa(e) {
  return e === this.v;
}
function wo(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function oa(e) {
  return !wo(e, this.v);
}
let Se = null;
function zr(e) {
  Se = e;
}
function Pe(e, t = !1, r) {
  Se = {
    p: Se,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    l: null
  };
}
function Fe(e) {
  var t = (
    /** @type {ComponentContext} */
    Se
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r)
      qa(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Se = t.p, e ?? /** @type {T} */
  {};
}
function la() {
  return !0;
}
let Dt = [];
function da() {
  var e = Dt;
  Dt = [], Hs(e);
}
function At(e) {
  if (Dt.length === 0 && !Qr) {
    var t = Dt;
    queueMicrotask(() => {
      t === Dt && da();
    });
  }
  Dt.push(e);
}
function bo() {
  for (; Dt.length > 0; )
    da();
}
function ca(e) {
  var t = H;
  if (t === null)
    return B.f |= _t, e;
  if (t.f & an)
    Or(e, t);
  else {
    if (!(t.f & Tn))
      throw e;
    t.b.error(e);
  }
}
function Or(e, t) {
  for (; t !== null; ) {
    if (t.f & Tn)
      try {
        t.b.error(e);
        return;
      } catch (r) {
        e = r;
      }
    t = t.parent;
  }
  throw e;
}
const dn = /* @__PURE__ */ new Set();
let L = null, fn = null, se = null, je = [], qn = null, Hn = !1, Qr = !1;
var ir, ar, zt, Ot, en, sr, or, ue, Wn, Hr, Gn, ua, fa;
const kn = class kn {
  constructor() {
    T(this, ue);
    ie(this, "committed", !1);
    /**
     * The current values of any sources that are updated in this batch
     * They keys of this map are identical to `this.#previous`
     * @type {Map<Source, any>}
     */
    ie(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values of any sources that are updated in this batch _before_ those updates took place.
     * They keys of this map are identical to `this.#current`
     * @type {Map<Source, any>}
     */
    ie(this, "previous", /* @__PURE__ */ new Map());
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks
     * @type {Set<() => void>}
     */
    T(this, ir, /* @__PURE__ */ new Set());
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * @type {Set<(batch: Batch) => void>}
     */
    T(this, ar, /* @__PURE__ */ new Set());
    /**
     * The number of async effects that are currently in flight
     */
    T(this, zt, 0);
    /**
     * The number of async effects that are currently in flight, _not_ inside a pending boundary
     */
    T(this, Ot, 0);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    T(this, en, null);
    /**
     * Deferred effects (which run after async work has completed) that are DIRTY
     * @type {Set<Effect>}
     */
    T(this, sr, /* @__PURE__ */ new Set());
    /**
     * Deferred effects that are MAYBE_DIRTY
     * @type {Set<Effect>}
     */
    T(this, or, /* @__PURE__ */ new Set());
    /**
     * A set of branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `process`
     * @type {Set<Effect>}
     */
    ie(this, "skipped_effects", /* @__PURE__ */ new Set());
    ie(this, "is_fork", !1);
  }
  is_deferred() {
    return this.is_fork || c(this, Ot) > 0;
  }
  /**
   *
   * @param {Effect[]} root_effects
   */
  process(t) {
    var n;
    je = [], fn = null, this.apply();
    var r = {
      parent: null,
      effect: null,
      effects: [],
      render_effects: []
    };
    for (const i of t)
      K(this, ue, Wn).call(this, i, r);
    this.is_fork || K(this, ue, ua).call(this), this.is_deferred() ? (K(this, ue, Hr).call(this, r.effects), K(this, ue, Hr).call(this, r.render_effects)) : (fn = this, L = null, Ai(r.render_effects), Ai(r.effects), fn = null, (n = c(this, en)) == null || n.resolve()), se = null;
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Source} source
   * @param {any} value
   */
  capture(t, r) {
    this.previous.has(t) || this.previous.set(t, r), t.f & _t || (this.current.set(t, t.v), se == null || se.set(t, t.v));
  }
  activate() {
    L = this, this.apply();
  }
  deactivate() {
    L === this && (L = null, se = null);
  }
  flush() {
    if (this.activate(), je.length > 0) {
      if (ga(), L !== null && L !== this)
        return;
    } else c(this, zt) === 0 && this.process([]);
    this.deactivate();
  }
  discard() {
    for (const t of c(this, ar)) t(this);
    c(this, ar).clear();
  }
  /**
   *
   * @param {boolean} blocking
   */
  increment(t) {
    S(this, zt, c(this, zt) + 1), t && S(this, Ot, c(this, Ot) + 1);
  }
  /**
   *
   * @param {boolean} blocking
   */
  decrement(t) {
    S(this, zt, c(this, zt) - 1), t && S(this, Ot, c(this, Ot) - 1), this.revive();
  }
  revive() {
    for (const t of c(this, sr))
      c(this, or).delete(t), pe(t, Ie), Gt(t);
    for (const t of c(this, or))
      pe(t, it), Gt(t);
    this.flush();
  }
  /** @param {() => void} fn */
  oncommit(t) {
    c(this, ir).add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    c(this, ar).add(t);
  }
  settled() {
    return (c(this, en) ?? S(this, en, Zi())).promise;
  }
  static ensure() {
    if (L === null) {
      const t = L = new kn();
      dn.add(L), Qr || kn.enqueue(() => {
        L === t && t.flush();
      });
    }
    return L;
  }
  /** @param {() => void} task */
  static enqueue(t) {
    At(t);
  }
  apply() {
  }
};
ir = new WeakMap(), ar = new WeakMap(), zt = new WeakMap(), Ot = new WeakMap(), en = new WeakMap(), sr = new WeakMap(), or = new WeakMap(), ue = new WeakSet(), /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {EffectTarget} target
 */
Wn = function(t, r) {
  var f;
  t.f ^= he;
  for (var n = t.first; n !== null; ) {
    var i = n.f, a = (i & (pt | Tt)) !== 0, s = a && (i & he) !== 0, o = s || (i & Me) !== 0 || this.skipped_effects.has(n);
    if (n.f & Tn && ((f = n.b) != null && f.is_pending()) && (r = {
      parent: r,
      effect: n,
      effects: [],
      render_effects: []
    }), !o && n.fn !== null) {
      a ? n.f ^= he : i & ai ? r.effects.push(n) : on(n) && (n.f & ot && c(this, sr).add(n), Jr(n));
      var l = n.first;
      if (l !== null) {
        n = l;
        continue;
      }
    }
    var d = n.parent;
    for (n = n.next; n === null && d !== null; )
      d === r.effect && (K(this, ue, Hr).call(this, r.effects), K(this, ue, Hr).call(this, r.render_effects), r = /** @type {EffectTarget} */
      r.parent), n = d.next, d = d.parent;
  }
}, /**
 * @param {Effect[]} effects
 */
Hr = function(t) {
  for (const r of t)
    r.f & Ie ? c(this, sr).add(r) : r.f & it && c(this, or).add(r), K(this, ue, Gn).call(this, r.deps), pe(r, he);
}, /**
 * @param {Value[] | null} deps
 */
Gn = function(t) {
  if (t !== null)
    for (const r of t)
      !(r.f & fe) || !(r.f & Ht) || (r.f ^= Ht, K(this, ue, Gn).call(
        this,
        /** @type {Derived} */
        r.deps
      ));
}, ua = function() {
  if (c(this, Ot) === 0) {
    for (const t of c(this, ir)) t();
    c(this, ir).clear();
  }
  c(this, zt) === 0 && K(this, ue, fa).call(this);
}, fa = function() {
  var a;
  if (dn.size > 1) {
    this.previous.clear();
    var t = se, r = !0, n = {
      parent: null,
      effect: null,
      effects: [],
      render_effects: []
    };
    for (const s of dn) {
      if (s === this) {
        r = !1;
        continue;
      }
      const o = [];
      for (const [d, f] of this.current) {
        if (s.current.has(d))
          if (r && f !== s.current.get(d))
            s.current.set(d, f);
          else
            continue;
        o.push(d);
      }
      if (o.length === 0)
        continue;
      const l = [...s.current.keys()].filter((d) => !this.current.has(d));
      if (l.length > 0) {
        var i = je;
        je = [];
        const d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
        for (const h of o)
          ha(h, l, d, f);
        if (je.length > 0) {
          L = s, s.apply();
          for (const h of je)
            K(a = s, ue, Wn).call(a, h, n);
          s.deactivate();
        }
        je = i;
      }
    }
    L = null, se = t;
  }
  this.committed = !0, dn.delete(this);
};
let rt = kn;
function M(e) {
  var t = Qr;
  Qr = !0;
  try {
    for (var r; ; ) {
      if (bo(), je.length === 0 && (L == null || L.flush(), je.length === 0))
        return qn = null, /** @type {T} */
        r;
      ga();
    }
  } finally {
    Qr = t;
  }
}
function ga() {
  var e = Ft;
  Hn = !0;
  var t = null;
  try {
    var r = 0;
    for (xn(!0); je.length > 0; ) {
      var n = rt.ensure();
      if (r++ > 1e3) {
        var i, a;
        yo();
      }
      n.process(je), kt.clear();
    }
  } finally {
    Hn = !1, xn(e), qn = null;
  }
}
function yo() {
  try {
    Zs();
  } catch (e) {
    Or(e, qn);
  }
}
let He = null;
function Ai(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var n = e[r++];
      if (!(n.f & (vt | Me)) && on(n) && (He = /* @__PURE__ */ new Set(), Jr(n), n.deps === null && n.first === null && n.nodes === null && (n.teardown === null && n.ac === null ? Oa(n) : n.fn = null), (He == null ? void 0 : He.size) > 0)) {
        kt.clear();
        for (const i of He) {
          if (i.f & (vt | Me)) continue;
          const a = [i];
          let s = i.parent;
          for (; s !== null; )
            He.has(s) && (He.delete(s), a.push(s)), s = s.parent;
          for (let o = a.length - 1; o >= 0; o--) {
            const l = a[o];
            l.f & (vt | Me) || Jr(l);
          }
        }
        He.clear();
      }
    }
    He = null;
  }
}
function ha(e, t, r, n) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const i of e.reactions) {
      const a = i.f;
      a & fe ? ha(
        /** @type {Derived} */
        i,
        t,
        r,
        n
      ) : a & (oi | ot) && !(a & Ie) && va(i, t, n) && (pe(i, Ie), Gt(
        /** @type {Effect} */
        i
      ));
    }
}
function va(e, t, r) {
  const n = r.get(e);
  if (n !== void 0) return n;
  if (e.deps !== null)
    for (const i of e.deps) {
      if (t.includes(i))
        return !0;
      if (i.f & fe && va(
        /** @type {Derived} */
        i,
        t,
        r
      ))
        return r.set(
          /** @type {Derived} */
          i,
          !0
        ), !0;
    }
  return r.set(e, !1), !1;
}
function Gt(e) {
  for (var t = qn = e; t.parent !== null; ) {
    t = t.parent;
    var r = t.f;
    if (Hn && t === H && r & ot && !(r & Ji))
      return;
    if (r & (Tt | pt)) {
      if (!(r & he)) return;
      t.f ^= he;
    }
  }
  je.push(t);
}
function xo(e) {
  let t = 0, r = Yt(0), n;
  return () => {
    Kr() && (g(r), Dn(() => (t === 0 && (n = Kt(() => e(() => Xr(r)))), t += 1, () => {
      At(() => {
        t -= 1, t === 0 && (n == null || n(), n = void 0, Xr(r));
      });
    })));
  };
}
var _o = Ut | Qt | Tn;
function ko(e, t, r) {
  new So(e, t, r);
}
var Oe, Te, tn, Ze, $t, Je, $e, xe, et, ct, bt, Nt, yt, jt, xt, Sn, oe, pa, ma, Yn, gn, hn, Qn;
class So {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   */
  constructor(t, r, n) {
    T(this, oe);
    /** @type {Boundary | null} */
    ie(this, "parent");
    T(this, Oe, !1);
    /** @type {TemplateNode} */
    T(this, Te);
    /** @type {TemplateNode | null} */
    T(this, tn, j ? N : null);
    /** @type {BoundaryProps} */
    T(this, Ze);
    /** @type {((anchor: Node) => void)} */
    T(this, $t);
    /** @type {Effect} */
    T(this, Je);
    /** @type {Effect | null} */
    T(this, $e, null);
    /** @type {Effect | null} */
    T(this, xe, null);
    /** @type {Effect | null} */
    T(this, et, null);
    /** @type {DocumentFragment | null} */
    T(this, ct, null);
    /** @type {TemplateNode | null} */
    T(this, bt, null);
    T(this, Nt, 0);
    T(this, yt, 0);
    T(this, jt, !1);
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes
     * @type {Source<number> | null}
     */
    T(this, xt, null);
    T(this, Sn, xo(() => (S(this, xt, Yt(c(this, Nt))), () => {
      S(this, xt, null);
    })));
    S(this, Te, t), S(this, Ze, r), S(this, $t, n), this.parent = /** @type {Effect} */
    H.b, S(this, Oe, !!c(this, Ze).pending), S(this, Je, fi(() => {
      if (H.b = this, j) {
        const a = c(this, tn);
        Dr(), /** @type {Comment} */
        a.nodeType === Xt && /** @type {Comment} */
        a.data === Mn ? K(this, oe, ma).call(this) : K(this, oe, pa).call(this);
      } else {
        var i = K(this, oe, Yn).call(this);
        try {
          S(this, $e, Re(() => n(i)));
        } catch (a) {
          this.error(a);
        }
        c(this, yt) > 0 ? K(this, oe, hn).call(this) : S(this, Oe, !1);
      }
      return () => {
        var a;
        (a = c(this, bt)) == null || a.remove();
      };
    }, _o)), j && S(this, Te, N);
  }
  /**
   * Returns `true` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_pending() {
    return c(this, Oe) || !!this.parent && this.parent.is_pending();
  }
  has_pending_snippet() {
    return !!c(this, Ze).pending;
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_pending_count(t) {
    K(this, oe, Qn).call(this, t), S(this, Nt, c(this, Nt) + t), c(this, xt) && $r(c(this, xt), c(this, Nt));
  }
  get_effect_pending() {
    return c(this, Sn).call(this), g(
      /** @type {Source<number>} */
      c(this, xt)
    );
  }
  /** @param {unknown} error */
  error(t) {
    var r = c(this, Ze).onerror;
    let n = c(this, Ze).failed;
    if (c(this, jt) || !r && !n)
      throw t;
    c(this, $e) && (we(c(this, $e)), S(this, $e, null)), c(this, xe) && (we(c(this, xe)), S(this, xe, null)), c(this, et) && (we(c(this, et)), S(this, et, null)), j && (ve(
      /** @type {TemplateNode} */
      c(this, tn)
    ), Vr(), ve(bn()));
    var i = !1, a = !1;
    const s = () => {
      if (i) {
        mo();
        return;
      }
      i = !0, a && io(), rt.ensure(), S(this, Nt, 0), c(this, et) !== null && Pt(c(this, et), () => {
        S(this, et, null);
      }), S(this, Oe, this.has_pending_snippet()), S(this, $e, K(this, oe, gn).call(this, () => (S(this, jt, !1), Re(() => c(this, $t).call(this, c(this, Te)))))), c(this, yt) > 0 ? K(this, oe, hn).call(this) : S(this, Oe, !1);
    };
    var o = B;
    try {
      _e(null), a = !0, r == null || r(t, s), a = !1;
    } catch (l) {
      Or(l, c(this, Je) && c(this, Je).parent);
    } finally {
      _e(o);
    }
    n && At(() => {
      S(this, et, K(this, oe, gn).call(this, () => {
        rt.ensure(), S(this, jt, !0);
        try {
          return Re(() => {
            n(
              c(this, Te),
              () => t,
              () => s
            );
          });
        } catch (l) {
          return Or(
            l,
            /** @type {Effect} */
            c(this, Je).parent
          ), null;
        } finally {
          S(this, jt, !1);
        }
      }));
    });
  }
}
Oe = new WeakMap(), Te = new WeakMap(), tn = new WeakMap(), Ze = new WeakMap(), $t = new WeakMap(), Je = new WeakMap(), $e = new WeakMap(), xe = new WeakMap(), et = new WeakMap(), ct = new WeakMap(), bt = new WeakMap(), Nt = new WeakMap(), yt = new WeakMap(), jt = new WeakMap(), xt = new WeakMap(), Sn = new WeakMap(), oe = new WeakSet(), pa = function() {
  try {
    S(this, $e, Re(() => c(this, $t).call(this, c(this, Te))));
  } catch (t) {
    this.error(t);
  }
  S(this, Oe, !1);
}, ma = function() {
  const t = c(this, Ze).pending;
  t && (S(this, xe, Re(() => t(c(this, Te)))), rt.enqueue(() => {
    var r = K(this, oe, Yn).call(this);
    S(this, $e, K(this, oe, gn).call(this, () => (rt.ensure(), Re(() => c(this, $t).call(this, r))))), c(this, yt) > 0 ? K(this, oe, hn).call(this) : (Pt(
      /** @type {Effect} */
      c(this, xe),
      () => {
        S(this, xe, null);
      }
    ), S(this, Oe, !1));
  }));
}, Yn = function() {
  var t = c(this, Te);
  return c(this, Oe) && (S(this, bt, ke()), c(this, Te).before(c(this, bt)), t = c(this, bt)), t;
}, /**
 * @param {() => Effect | null} fn
 */
gn = function(t) {
  var r = H, n = B, i = Se;
  at(c(this, Je)), _e(c(this, Je)), zr(c(this, Je).ctx);
  try {
    return t();
  } catch (a) {
    return ca(a), null;
  } finally {
    at(r), _e(n), zr(i);
  }
}, hn = function() {
  const t = (
    /** @type {(anchor: Node) => void} */
    c(this, Ze).pending
  );
  c(this, $e) !== null && (S(this, ct, document.createDocumentFragment()), c(this, ct).append(
    /** @type {TemplateNode} */
    c(this, bt)
  ), ja(c(this, $e), c(this, ct))), c(this, xe) === null && S(this, xe, Re(() => t(c(this, Te))));
}, /**
 * Updates the pending count associated with the currently visible pending snippet,
 * if any, such that we can replace the snippet with content once work is done
 * @param {1 | -1} d
 */
Qn = function(t) {
  var r;
  if (!this.has_pending_snippet()) {
    this.parent && K(r = this.parent, oe, Qn).call(r, t);
    return;
  }
  S(this, yt, c(this, yt) + t), c(this, yt) === 0 && (S(this, Oe, !1), c(this, xe) && Pt(c(this, xe), () => {
    S(this, xe, null);
  }), c(this, ct) && (c(this, Te).before(c(this, ct)), S(this, ct, null)));
};
function Eo(e, t, r, n) {
  const i = In;
  if (r.length === 0 && e.length === 0) {
    n(t.map(i));
    return;
  }
  var a = L, s = (
    /** @type {Effect} */
    H
  ), o = Co();
  function l() {
    Promise.all(r.map((d) => /* @__PURE__ */ To(d))).then((d) => {
      o();
      try {
        n([...t.map(i), ...d]);
      } catch (f) {
        s.f & vt || Or(f, s);
      }
      a == null || a.deactivate(), yn();
    }).catch((d) => {
      Or(d, s);
    });
  }
  e.length > 0 ? Promise.all(e).then(() => {
    o();
    try {
      return l();
    } finally {
      a == null || a.deactivate(), yn();
    }
  }) : l();
}
function Co() {
  var e = H, t = B, r = Se, n = L;
  return function(a = !0) {
    at(e), _e(t), zr(r), a && (n == null || n.activate());
  };
}
function yn() {
  at(null), _e(null), zr(null);
}
// @__NO_SIDE_EFFECTS__
function In(e) {
  var t = fe | Ie, r = B !== null && B.f & fe ? (
    /** @type {Derived} */
    B
  ) : null;
  return H !== null && (H.f |= Qt), {
    ctx: Se,
    deps: null,
    effects: null,
    equals: sa,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      ge
    ),
    wv: 0,
    parent: r ?? H,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function To(e, t) {
  let r = (
    /** @type {Effect | null} */
    H
  );
  r === null && Qs();
  var n = (
    /** @type {Boundary} */
    r.b
  ), i = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), a = Yt(
    /** @type {V} */
    ge
  ), s = !B, o = /* @__PURE__ */ new Map();
  return No(() => {
    var v;
    var l = Zi();
    i = l.promise;
    try {
      Promise.resolve(e()).then(l.resolve, l.reject).then(() => {
        d === L && d.committed && d.deactivate(), yn();
      });
    } catch (m) {
      l.reject(m), yn();
    }
    var d = (
      /** @type {Batch} */
      L
    );
    if (s) {
      var f = !n.is_pending();
      n.update_pending_count(1), d.increment(f), (v = o.get(d)) == null || v.reject(rr), o.delete(d), o.set(d, l);
    }
    const h = (m, x = void 0) => {
      if (d.activate(), x)
        x !== rr && (a.f |= _t, $r(a, x));
      else {
        a.f & _t && (a.f ^= _t), $r(a, m);
        for (const [_, u] of o) {
          if (o.delete(_), _ === d) break;
          u.reject(rr);
        }
      }
      s && (n.update_pending_count(-1), d.decrement(f));
    };
    l.promise.then(h, (m) => h(null, m || "unknown"));
  }), Ma(() => {
    for (const l of o.values())
      l.reject(rr);
  }), new Promise((l) => {
    function d(f) {
      function h() {
        f === i ? l(a) : d(i);
      }
      f.then(h, h);
    }
    d(i);
  });
}
// @__NO_SIDE_EFFECTS__
function te(e) {
  const t = /* @__PURE__ */ In(e);
  return Ra(t), t;
}
// @__NO_SIDE_EFFECTS__
function wa(e) {
  const t = /* @__PURE__ */ In(e);
  return t.equals = oa, t;
}
function ba(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      we(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Ao(e) {
  for (var t = e.parent; t !== null; ) {
    if (!(t.f & fe))
      return t.f & vt ? null : (
        /** @type {Effect} */
        t
      );
    t = t.parent;
  }
  return null;
}
function di(e) {
  var t, r = H;
  at(Ao(e));
  try {
    e.f &= ~Ht, ba(e), t = Ba(e);
  } finally {
    at(r);
  }
  return t;
}
function ya(e) {
  var t = di(e);
  if (e.equals(t) || (L != null && L.is_fork || (e.v = t), e.wv = Pa()), !Vt)
    if (se !== null)
      (Kr() || L != null && L.is_fork) && se.set(e, t);
    else {
      var r = e.f & Ye ? he : it;
      pe(e, r);
    }
}
let Xn = /* @__PURE__ */ new Set();
const kt = /* @__PURE__ */ new Map();
let xa = !1;
function Yt(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: sa,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function z(e, t) {
  const r = Yt(e);
  return Ra(r), r;
}
// @__NO_SIDE_EFFECTS__
function _a(e, t = !1, r = !0) {
  const n = Yt(e);
  return t || (n.equals = oa), n;
}
function A(e, t, r = !1) {
  B !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!nt || B.f & Ti) && la() && B.f & (fe | ot | oi | Ti) && !(be != null && be.includes(e)) && no();
  let n = r ? ae(t) : t;
  return $r(e, n);
}
function $r(e, t) {
  if (!e.equals(t)) {
    var r = e.v;
    Vt ? kt.set(e, t) : kt.set(e, r), e.v = t;
    var n = rt.ensure();
    n.capture(e, r), e.f & fe && (e.f & Ie && di(
      /** @type {Derived} */
      e
    ), pe(e, e.f & Ye ? he : it)), e.wv = Pa(), ka(e, Ie), H !== null && H.f & he && !(H.f & (pt | Tt)) && (ze === null ? Ro([e]) : ze.push(e)), !n.is_fork && Xn.size > 0 && !xa && Mo();
  }
  return t;
}
function Mo() {
  xa = !1;
  var e = Ft;
  xn(!0);
  const t = Array.from(Xn);
  try {
    for (const r of t)
      r.f & he && pe(r, it), on(r) && Jr(r);
  } finally {
    xn(e);
  }
  Xn.clear();
}
function Xr(e) {
  A(e, e.v + 1);
}
function ka(e, t) {
  var r = e.reactions;
  if (r !== null)
    for (var n = r.length, i = 0; i < n; i++) {
      var a = r[i], s = a.f, o = (s & Ie) === 0;
      if (o && pe(a, t), s & fe) {
        var l = (
          /** @type {Derived} */
          a
        );
        se == null || se.delete(l), s & Ht || (s & Ye && (a.f |= Ht), ka(l, it));
      } else o && (s & ot && He !== null && He.add(
        /** @type {Effect} */
        a
      ), Gt(
        /** @type {Effect} */
        a
      ));
    }
}
function ae(e) {
  if (typeof e != "object" || e === null || Yr in e)
    return e;
  const t = Ki(e);
  if (t !== Fs && t !== Bs)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Vi(e), i = /* @__PURE__ */ z(0), a = Bt, s = (o) => {
    if (Bt === a)
      return o();
    var l = B, d = Bt;
    _e(null), Di(a);
    var f = o();
    return _e(l), Di(d), f;
  };
  return n && r.set("length", /* @__PURE__ */ z(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(o, l, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && to();
        var f = r.get(l);
        return f === void 0 ? f = s(() => {
          var h = /* @__PURE__ */ z(d.value);
          return r.set(l, h), h;
        }) : A(f, d.value, !0), !0;
      },
      deleteProperty(o, l) {
        var d = r.get(l);
        if (d === void 0) {
          if (l in o) {
            const f = s(() => /* @__PURE__ */ z(ge));
            r.set(l, f), Xr(i);
          }
        } else
          A(d, ge), Xr(i);
        return !0;
      },
      get(o, l, d) {
        var m;
        if (l === Yr)
          return e;
        var f = r.get(l), h = l in o;
        if (f === void 0 && (!h || (m = Lt(o, l)) != null && m.writable) && (f = s(() => {
          var x = ae(h ? o[l] : ge), _ = /* @__PURE__ */ z(x);
          return _;
        }), r.set(l, f)), f !== void 0) {
          var v = g(f);
          return v === ge ? void 0 : v;
        }
        return Reflect.get(o, l, d);
      },
      getOwnPropertyDescriptor(o, l) {
        var d = Reflect.getOwnPropertyDescriptor(o, l);
        if (d && "value" in d) {
          var f = r.get(l);
          f && (d.value = g(f));
        } else if (d === void 0) {
          var h = r.get(l), v = h == null ? void 0 : h.v;
          if (h !== void 0 && v !== ge)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return d;
      },
      has(o, l) {
        var v;
        if (l === Yr)
          return !0;
        var d = r.get(l), f = d !== void 0 && d.v !== ge || Reflect.has(o, l);
        if (d !== void 0 || H !== null && (!f || (v = Lt(o, l)) != null && v.writable)) {
          d === void 0 && (d = s(() => {
            var m = f ? ae(o[l]) : ge, x = /* @__PURE__ */ z(m);
            return x;
          }), r.set(l, d));
          var h = g(d);
          if (h === ge)
            return !1;
        }
        return f;
      },
      set(o, l, d, f) {
        var p;
        var h = r.get(l), v = l in o;
        if (n && l === "length")
          for (var m = d; m < /** @type {Source<number>} */
          h.v; m += 1) {
            var x = r.get(m + "");
            x !== void 0 ? A(x, ge) : m in o && (x = s(() => /* @__PURE__ */ z(ge)), r.set(m + "", x));
          }
        if (h === void 0)
          (!v || (p = Lt(o, l)) != null && p.writable) && (h = s(() => /* @__PURE__ */ z(void 0)), A(h, ae(d)), r.set(l, h));
        else {
          v = h.v !== ge;
          var _ = s(() => ae(d));
          A(h, _);
        }
        var u = Reflect.getOwnPropertyDescriptor(o, l);
        if (u != null && u.set && u.set.call(f, d), !v) {
          if (n && typeof l == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), D = Number(l);
            Number.isInteger(D) && D >= w.v && A(w, D + 1);
          }
          Xr(i);
        }
        return !0;
      },
      ownKeys(o) {
        g(i);
        var l = Reflect.ownKeys(o).filter((h) => {
          var v = r.get(h);
          return v === void 0 || v.v !== ge;
        });
        for (var [d, f] of r)
          f.v !== ge && !(d in o) && l.push(d);
        return l;
      },
      setPrototypeOf() {
        ro();
      }
    }
  );
}
var Mi, Sa, Ea, Ca;
function Vn() {
  if (Mi === void 0) {
    Mi = window, Sa = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Ea = Lt(t, "firstChild").get, Ca = Lt(t, "nextSibling").get, Ci(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), Ci(r) && (r.__t = void 0);
  }
}
function ke(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function ce(e) {
  return (
    /** @type {TemplateNode | null} */
    Ea.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Qe(e) {
  return (
    /** @type {TemplateNode | null} */
    Ca.call(e)
  );
}
function F(e, t) {
  if (!j)
    return /* @__PURE__ */ ce(e);
  var r = /* @__PURE__ */ ce(N);
  if (r === null)
    r = N.appendChild(ke());
  else if (t && r.nodeType !== An) {
    var n = ke();
    return r == null || r.before(n), ve(n), n;
  }
  return ve(r), r;
}
function Et(e, t = !1) {
  if (!j) {
    var r = /* @__PURE__ */ ce(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Qe(r) : r;
  }
  if (t && (N == null ? void 0 : N.nodeType) !== An) {
    var n = ke();
    return N == null || N.before(n), ve(n), n;
  }
  return N;
}
function V(e, t = 1, r = !1) {
  let n = j ? N : e;
  for (var i; t--; )
    i = n, n = /** @type {TemplateNode} */
    /* @__PURE__ */ Qe(n);
  if (!j)
    return n;
  if (r && (n == null ? void 0 : n.nodeType) !== An) {
    var a = ke();
    return n === null ? i == null || i.after(a) : n.before(a), ve(a), a;
  }
  return ve(n), n;
}
function ci(e) {
  e.textContent = "";
}
function Ta() {
  return !1;
}
function qo(e) {
  j && /* @__PURE__ */ ce(e) !== null && ci(e);
}
let qi = !1;
function Aa() {
  qi || (qi = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        var t;
        if (!e.defaultPrevented)
          for (
            const r of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            (t = r.__on_r) == null || t.call(r);
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Nr(e) {
  var t = B, r = H;
  _e(null), at(null);
  try {
    return e();
  } finally {
    _e(t), at(r);
  }
}
function Io(e, t, r, n = r) {
  e.addEventListener(t, () => Nr(r));
  const i = e.__on_r;
  i ? e.__on_r = () => {
    i(), n(!0);
  } : e.__on_r = () => n(!0), Aa();
}
function Do(e) {
  H === null && (B === null && Ks(), Vs()), Vt && Xs();
}
function zo(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function lt(e, t, r) {
  var n = H;
  n !== null && n.f & Me && (e |= Me);
  var i = {
    ctx: Se,
    deps: null,
    nodes: null,
    f: e | Ie | Ye,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: n,
    b: n && n.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  if (r)
    try {
      Jr(i), i.f |= an;
    } catch (o) {
      throw we(i), o;
    }
  else t !== null && Gt(i);
  var a = i;
  if (r && a.deps === null && a.teardown === null && a.nodes === null && a.first === a.last && // either `null`, or a singular child
  !(a.f & Qt) && (a = a.first, e & ot && e & Ut && a !== null && (a.f |= Ut)), a !== null && (a.parent = n, n !== null && zo(a, n), B !== null && B.f & fe && !(e & Tt))) {
    var s = (
      /** @type {Derived} */
      B
    );
    (s.effects ?? (s.effects = [])).push(a);
  }
  return i;
}
function Kr() {
  return B !== null && !nt;
}
function Ma(e) {
  const t = lt(si, null, !1);
  return pe(t, he), t.teardown = e, t;
}
function St(e) {
  Do();
  var t = (
    /** @type {Effect} */
    H.f
  ), r = !B && (t & pt) !== 0 && (t & an) === 0;
  if (r) {
    var n = (
      /** @type {ComponentContext} */
      Se
    );
    (n.e ?? (n.e = [])).push(e);
  } else
    return qa(e);
}
function qa(e) {
  return lt(ai | Gs, e, !1);
}
function Oo(e) {
  rt.ensure();
  const t = lt(Tt | Qt, e, !0);
  return () => {
    we(t);
  };
}
function $o(e) {
  rt.ensure();
  const t = lt(Tt | Qt, e, !0);
  return (r = {}) => new Promise((n) => {
    r.outro ? Pt(t, () => {
      we(t), n(void 0);
    }) : (we(t), n(void 0));
  });
}
function ui(e) {
  return lt(ai, e, !1);
}
function No(e) {
  return lt(oi | Qt, e, !0);
}
function Dn(e, t = 0) {
  return lt(si | t, e, !0);
}
function J(e, t = [], r = [], n = []) {
  Eo(n, t, r, (i) => {
    lt(si, () => e(...i.map(g)), !0);
  });
}
function fi(e, t = 0) {
  var r = lt(ot | t, e, !0);
  return r;
}
function Re(e) {
  return lt(pt | Qt, e, !0);
}
function Ia(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Vt, n = B;
    Ii(!0), _e(null);
    try {
      t.call(null);
    } finally {
      Ii(r), _e(n);
    }
  }
}
function Da(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const i = r.ac;
    i !== null && Nr(() => {
      i.abort(rr);
    });
    var n = r.next;
    r.f & Tt ? r.parent = null : we(r, t), r = n;
  }
}
function jo(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    t.f & pt || we(t), t = r;
  }
}
function we(e, t = !0) {
  var r = !1;
  (t || e.f & Ji) && e.nodes !== null && e.nodes.end !== null && (za(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), Da(e, t && !r), _n(e, 0), pe(e, vt);
  var n = e.nodes && e.nodes.t;
  if (n !== null)
    for (const a of n)
      a.stop();
  Ia(e);
  var i = e.parent;
  i !== null && i.first !== null && Oa(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = null;
}
function za(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Qe(e);
    e.remove(), e = r;
  }
}
function Oa(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Pt(e, t, r = !0) {
  var n = [];
  $a(e, n, !0);
  var i = () => {
    r && we(e), t && t();
  }, a = n.length;
  if (a > 0) {
    var s = () => --a || i();
    for (var o of n)
      o.out(s);
  } else
    i();
}
function $a(e, t, r) {
  if (!(e.f & Me)) {
    e.f ^= Me;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const o of n)
        (o.is_global || r) && t.push(o);
    for (var i = e.first; i !== null; ) {
      var a = i.next, s = (i.f & Ut) !== 0 || // If this is a branch effect without a block effect parent,
      // it means the parent block effect was pruned. In that case,
      // transparency information was transferred to the branch effect.
      (i.f & pt) !== 0 && (e.f & ot) !== 0;
      $a(i, t, s ? r : !1), i = a;
    }
  }
}
function gi(e) {
  Na(e, !0);
}
function Na(e, t) {
  if (e.f & Me) {
    e.f ^= Me, e.f & he || (pe(e, Ie), Gt(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, i = (r.f & Ut) !== 0 || (r.f & pt) !== 0;
      Na(r, i ? t : !1), r = n;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const s of a)
        (s.is_global || t) && s.in();
  }
}
function ja(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, n = e.nodes.end; r !== null; ) {
      var i = r === n ? null : /* @__PURE__ */ Qe(r);
      t.append(r), r = i;
    }
}
let Ft = !1;
function xn(e) {
  Ft = e;
}
let Vt = !1;
function Ii(e) {
  Vt = e;
}
let B = null, nt = !1;
function _e(e) {
  B = e;
}
let H = null;
function at(e) {
  H = e;
}
let be = null;
function Ra(e) {
  B !== null && (be === null ? be = [e] : be.push(e));
}
let me = null, Ce = 0, ze = null;
function Ro(e) {
  ze = e;
}
let La = 1, Zr = 0, Bt = Zr;
function Di(e) {
  Bt = e;
}
function Pa() {
  return ++La;
}
function on(e) {
  var t = e.f;
  if (t & Ie)
    return !0;
  if (t & fe && (e.f &= ~Ht), t & it) {
    var r = e.deps;
    if (r !== null)
      for (var n = r.length, i = 0; i < n; i++) {
        var a = r[i];
        if (on(
          /** @type {Derived} */
          a
        ) && ya(
          /** @type {Derived} */
          a
        ), a.wv > e.wv)
          return !0;
      }
    t & Ye && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    se === null && pe(e, he);
  }
  return !1;
}
function Fa(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null && !(be != null && be.includes(e)))
    for (var i = 0; i < n.length; i++) {
      var a = n[i];
      a.f & fe ? Fa(
        /** @type {Derived} */
        a,
        t,
        !1
      ) : t === a && (r ? pe(a, Ie) : a.f & he && pe(a, it), Gt(
        /** @type {Effect} */
        a
      ));
    }
}
function Ba(e) {
  var x;
  var t = me, r = Ce, n = ze, i = B, a = be, s = Se, o = nt, l = Bt, d = e.f;
  me = /** @type {null | Value[]} */
  null, Ce = 0, ze = null, B = d & (pt | Tt) ? null : e, be = null, zr(e.ctx), nt = !1, Bt = ++Zr, e.ac !== null && (Nr(() => {
    e.ac.abort(rr);
  }), e.ac = null);
  try {
    e.f |= Un;
    var f = (
      /** @type {Function} */
      e.fn
    ), h = f(), v = e.deps;
    if (me !== null) {
      var m;
      if (_n(e, Ce), v !== null && Ce > 0)
        for (v.length = Ce + me.length, m = 0; m < me.length; m++)
          v[Ce + m] = me[m];
      else
        e.deps = v = me;
      if (Kr() && e.f & Ye)
        for (m = Ce; m < v.length; m++)
          ((x = v[m]).reactions ?? (x.reactions = [])).push(e);
    } else v !== null && Ce < v.length && (_n(e, Ce), v.length = Ce);
    if (la() && ze !== null && !nt && v !== null && !(e.f & (fe | it | Ie)))
      for (m = 0; m < /** @type {Source[]} */
      ze.length; m++)
        Fa(
          ze[m],
          /** @type {Effect} */
          e
        );
    return i !== null && i !== e && (Zr++, ze !== null && (n === null ? n = ze : n.push(.../** @type {Source[]} */
    ze))), e.f & _t && (e.f ^= _t), h;
  } catch (_) {
    return ca(_);
  } finally {
    e.f ^= Un, me = t, Ce = r, ze = n, B = i, be = a, zr(s), nt = o, Bt = l;
  }
}
function Lo(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Ls.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  r === null && t.f & fe && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (me === null || !me.includes(t)) && (pe(t, it), t.f & Ye && (t.f ^= Ye, t.f &= ~Ht), ba(
    /** @type {Derived} **/
    t
  ), _n(
    /** @type {Derived} **/
    t,
    0
  ));
}
function _n(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var n = t; n < r.length; n++)
      Lo(e, r[n]);
}
function Jr(e) {
  var t = e.f;
  if (!(t & vt)) {
    pe(e, he);
    var r = H, n = Ft;
    H = e, Ft = !0;
    try {
      t & (ot | Ws) ? jo(e) : Da(e), Ia(e);
      var i = Ba(e);
      e.teardown = typeof i == "function" ? i : null, e.wv = La;
      var a;
    } finally {
      Ft = n, H = r;
    }
  }
}
async function Ua() {
  await Promise.resolve(), M();
}
function g(e) {
  var t = e.f, r = (t & fe) !== 0;
  if (B !== null && !nt) {
    var n = H !== null && (H.f & vt) !== 0;
    if (!n && !(be != null && be.includes(e))) {
      var i = B.deps;
      if (B.f & Un)
        e.rv < Zr && (e.rv = Zr, me === null && i !== null && i[Ce] === e ? Ce++ : me === null ? me = [e] : me.includes(e) || me.push(e));
      else {
        (B.deps ?? (B.deps = [])).push(e);
        var a = e.reactions;
        a === null ? e.reactions = [B] : a.includes(B) || a.push(B);
      }
    }
  }
  if (Vt) {
    if (kt.has(e))
      return kt.get(e);
    if (r) {
      var s = (
        /** @type {Derived} */
        e
      ), o = s.v;
      return (!(s.f & he) && s.reactions !== null || Wa(s)) && (o = di(s)), kt.set(s, o), o;
    }
  } else r && (!(se != null && se.has(e)) || L != null && L.is_fork && !Kr()) && (s = /** @type {Derived} */
  e, on(s) && ya(s), Ft && Kr() && !(s.f & Ye) && Ha(s));
  if (se != null && se.has(e))
    return se.get(e);
  if (e.f & _t)
    throw e.v;
  return e.v;
}
function Ha(e) {
  if (e.deps !== null) {
    e.f ^= Ye;
    for (const t of e.deps)
      (t.reactions ?? (t.reactions = [])).push(e), t.f & fe && !(t.f & Ye) && Ha(
        /** @type {Derived} */
        t
      );
  }
}
function Wa(e) {
  if (e.v === ge) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (kt.has(t) || t.f & fe && Wa(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Kt(e) {
  var t = nt;
  try {
    return nt = !0, e();
  } finally {
    nt = t;
  }
}
const Po = -7169;
function pe(e, t) {
  e.f = e.f & Po | t;
}
const Fo = ["touchstart", "touchmove"];
function Bo(e) {
  return Fo.includes(e);
}
const Ga = /* @__PURE__ */ new Set(), Kn = /* @__PURE__ */ new Set();
function Uo(e, t, r, n = {}) {
  function i(a) {
    if (n.capture || Wr.call(t, a), !a.cancelBubble)
      return Nr(() => r == null ? void 0 : r.call(this, a));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? At(() => {
    t.addEventListener(e, i, n);
  }) : t.addEventListener(e, i, n), i;
}
function Ya(e, t, r, n, i) {
  var a = { capture: n, passive: i }, s = Uo(e, t, r, a);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ma(() => {
    t.removeEventListener(e, s, a);
  });
}
function Mt(e) {
  for (var t = 0; t < e.length; t++)
    Ga.add(e[t]);
  for (var r of Kn)
    r(e);
}
let zi = null;
function Wr(e) {
  var u;
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), n = e.type, i = ((u = e.composedPath) == null ? void 0 : u.call(e)) || [], a = (
    /** @type {null | Element} */
    i[0] || e.target
  );
  zi = e;
  var s = 0, o = zi === e && e.__root;
  if (o) {
    var l = i.indexOf(o);
    if (l !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e.__root = t;
      return;
    }
    var d = i.indexOf(t);
    if (d === -1)
      return;
    l <= d && (s = l);
  }
  if (a = /** @type {Element} */
  i[s] || e.target, a !== t) {
    wn(e, "currentTarget", {
      configurable: !0,
      get() {
        return a || r;
      }
    });
    var f = B, h = H;
    _e(null), at(null);
    try {
      for (var v, m = []; a !== null; ) {
        var x = a.assignedSlot || a.parentNode || /** @type {any} */
        a.host || null;
        try {
          var _ = a["__" + n];
          _ != null && (!/** @type {any} */
          a.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === a) && _.call(a, e);
        } catch (w) {
          v ? m.push(w) : v = w;
        }
        if (e.cancelBubble || x === t || x === null)
          break;
        a = x;
      }
      if (v) {
        for (let w of m)
          queueMicrotask(() => {
            throw w;
          });
        throw v;
      }
    } finally {
      e.__root = t, delete e.currentTarget, _e(f), at(h);
    }
  }
}
function hi(e) {
  var t = document.createElement("template");
  return t.innerHTML = e.replaceAll("<!>", "<!---->"), t.content;
}
function qe(e, t) {
  var r = (
    /** @type {Effect} */
    H
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function W(e, t) {
  var r = (t & na) !== 0, n = (t & vo) !== 0, i, a = !e.startsWith("<!>");
  return () => {
    if (j)
      return qe(N, null), N;
    i === void 0 && (i = hi(a ? e : "<!>" + e), r || (i = /** @type {TemplateNode} */
    /* @__PURE__ */ ce(i)));
    var s = (
      /** @type {TemplateNode} */
      n || Sa ? document.importNode(i, !0) : i.cloneNode(!0)
    );
    if (r) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ce(s)
      ), l = (
        /** @type {TemplateNode} */
        s.lastChild
      );
      qe(o, l);
    } else
      qe(s, s);
    return s;
  };
}
// @__NO_SIDE_EFFECTS__
function Ho(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), i = (t & na) !== 0, a = `<${r}>${n ? e : "<!>" + e}</${r}>`, s;
  return () => {
    if (j)
      return qe(N, null), N;
    if (!s) {
      var o = (
        /** @type {DocumentFragment} */
        hi(a)
      ), l = (
        /** @type {Element} */
        /* @__PURE__ */ ce(o)
      );
      if (i)
        for (s = document.createDocumentFragment(); /* @__PURE__ */ ce(l); )
          s.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ ce(l)
          );
      else
        s = /** @type {Element} */
        /* @__PURE__ */ ce(l);
    }
    var d = (
      /** @type {TemplateNode} */
      s.cloneNode(!0)
    );
    if (i) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ce(d)
      ), h = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      qe(f, h);
    } else
      qe(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function zn(e, t) {
  return /* @__PURE__ */ Ho(e, t, "svg");
}
function Wo(e = "") {
  if (!j) {
    var t = ke(e + "");
    return qe(t, t), t;
  }
  var r = N;
  return r.nodeType !== An && (r.before(r = ke()), ve(r)), qe(r, r), r;
}
function jr() {
  if (j)
    return qe(N, null), N;
  var e = document.createDocumentFragment(), t = document.createComment(""), r = ke();
  return e.append(t, r), qe(t, r), e;
}
function O(e, t) {
  if (j) {
    var r = (
      /** @type {Effect & { nodes: EffectNodes }} */
      H
    );
    (!(r.f & an) || r.nodes.end === null) && (r.nodes.end = N), Dr();
    return;
  }
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Zn = !0;
function Ge(e, t) {
  var r = t == null ? "" : typeof t == "object" ? t + "" : t;
  r !== (e.__t ?? (e.__t = e.nodeValue)) && (e.__t = r, e.nodeValue = r + "");
}
function On(e, t) {
  return Qa(e, t);
}
function Go(e, t) {
  Vn(), t.intro = t.intro ?? !1;
  const r = t.target, n = j, i = N;
  try {
    for (var a = /* @__PURE__ */ ce(r); a && (a.nodeType !== Xt || /** @type {Comment} */
    a.data !== ia); )
      a = /* @__PURE__ */ Qe(a);
    if (!a)
      throw Wt;
    ht(!0), ve(
      /** @type {Comment} */
      a
    );
    const s = Qa(e, { ...t, anchor: a });
    return ht(!1), /**  @type {Exports} */
    s;
  } catch (s) {
    if (s instanceof Error && s.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/")))
      throw s;
    return s !== Wt && console.warn("Failed to hydrate: ", s), t.recover === !1 && Js(), Vn(), ci(r), ht(!1), On(e, t);
  } finally {
    ht(n), ve(i);
  }
}
const er = /* @__PURE__ */ new Map();
function Qa(e, { target: t, anchor: r, props: n = {}, events: i, context: a, intro: s = !0 }) {
  Vn();
  var o = /* @__PURE__ */ new Set(), l = (h) => {
    for (var v = 0; v < h.length; v++) {
      var m = h[v];
      if (!o.has(m)) {
        o.add(m);
        var x = Bo(m);
        t.addEventListener(m, Wr, { passive: x });
        var _ = er.get(m);
        _ === void 0 ? (document.addEventListener(m, Wr, { passive: x }), er.set(m, 1)) : er.set(m, _ + 1);
      }
    }
  };
  l(Cn(Ga)), Kn.add(l);
  var d = void 0, f = $o(() => {
    var h = r ?? t.appendChild(ke());
    return ko(
      /** @type {TemplateNode} */
      h,
      {
        pending: () => {
        }
      },
      (v) => {
        if (a) {
          Pe({});
          var m = (
            /** @type {ComponentContext} */
            Se
          );
          m.c = a;
        }
        if (i && (n.$$events = i), j && qe(
          /** @type {TemplateNode} */
          v,
          null
        ), Zn = s, d = e(v, n) || {}, Zn = !0, j && (H.nodes.end = N, N === null || N.nodeType !== Xt || /** @type {Comment} */
        N.data !== li))
          throw sn(), Wt;
        a && Fe();
      }
    ), () => {
      var x;
      for (var v of o) {
        t.removeEventListener(v, Wr);
        var m = (
          /** @type {number} */
          er.get(v)
        );
        --m === 0 ? (document.removeEventListener(v, Wr), er.delete(v)) : er.set(v, m);
      }
      Kn.delete(l), h !== r && ((x = h.parentNode) == null || x.removeChild(h));
    };
  });
  return Jn.set(d, f), d;
}
let Jn = /* @__PURE__ */ new WeakMap();
function nr(e, t) {
  const r = Jn.get(e);
  return r ? (Jn.delete(e), r(t)) : Promise.resolve();
}
var We, tt, Ae, Rt, rn, nn, En;
class Yo {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    /** @type {TemplateNode} */
    ie(this, "anchor");
    /** @type {Map<Batch, Key>} */
    T(this, We, /* @__PURE__ */ new Map());
    /**
     * Map of keys to effects that are currently rendered in the DOM.
     * These effects are visible and actively part of the document tree.
     * Example:
     * ```
     * {#if condition}
     * 	foo
     * {:else}
     * 	bar
     * {/if}
     * ```
     * Can result in the entries `true->Effect` and `false->Effect`
     * @type {Map<Key, Effect>}
     */
    T(this, tt, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    T(this, Ae, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    T(this, Rt, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    T(this, rn, !0);
    T(this, nn, () => {
      var t = (
        /** @type {Batch} */
        L
      );
      if (c(this, We).has(t)) {
        var r = (
          /** @type {Key} */
          c(this, We).get(t)
        ), n = c(this, tt).get(r);
        if (n)
          gi(n), c(this, Rt).delete(r);
        else {
          var i = c(this, Ae).get(r);
          i && (c(this, tt).set(r, i.effect), c(this, Ae).delete(r), i.fragment.lastChild.remove(), this.anchor.before(i.fragment), n = i.effect);
        }
        for (const [a, s] of c(this, We)) {
          if (c(this, We).delete(a), a === t)
            break;
          const o = c(this, Ae).get(s);
          o && (we(o.effect), c(this, Ae).delete(s));
        }
        for (const [a, s] of c(this, tt)) {
          if (a === r || c(this, Rt).has(a)) continue;
          const o = () => {
            if (Array.from(c(this, We).values()).includes(a)) {
              var d = document.createDocumentFragment();
              ja(s, d), d.append(ke()), c(this, Ae).set(a, { effect: s, fragment: d });
            } else
              we(s);
            c(this, Rt).delete(a), c(this, tt).delete(a);
          };
          c(this, rn) || !n ? (c(this, Rt).add(a), Pt(s, o, !1)) : o();
        }
      }
    });
    /**
     * @param {Batch} batch
     */
    T(this, En, (t) => {
      c(this, We).delete(t);
      const r = Array.from(c(this, We).values());
      for (const [n, i] of c(this, Ae))
        r.includes(n) || (we(i.effect), c(this, Ae).delete(n));
    });
    this.anchor = t, S(this, rn, r);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var n = (
      /** @type {Batch} */
      L
    ), i = Ta();
    if (r && !c(this, tt).has(t) && !c(this, Ae).has(t))
      if (i) {
        var a = document.createDocumentFragment(), s = ke();
        a.append(s), c(this, Ae).set(t, {
          effect: Re(() => r(s)),
          fragment: a
        });
      } else
        c(this, tt).set(
          t,
          Re(() => r(this.anchor))
        );
    if (c(this, We).set(n, t), i) {
      for (const [o, l] of c(this, tt))
        o === t ? n.skipped_effects.delete(l) : n.skipped_effects.add(l);
      for (const [o, l] of c(this, Ae))
        o === t ? n.skipped_effects.delete(l.effect) : n.skipped_effects.add(l.effect);
      n.oncommit(c(this, nn)), n.ondiscard(c(this, En));
    } else
      j && (this.anchor = N), c(this, nn).call(this);
  }
}
We = new WeakMap(), tt = new WeakMap(), Ae = new WeakMap(), Rt = new WeakMap(), rn = new WeakMap(), nn = new WeakMap(), En = new WeakMap();
function Q(e, t, r = !1) {
  j && Dr();
  var n = new Yo(e), i = r ? Ut : 0;
  function a(s, o) {
    if (j) {
      const d = aa(e) === Mn;
      if (s === d) {
        var l = bn();
        ve(l), n.anchor = l, ht(!1), n.ensure(s, o), ht(!0);
        return;
      }
    }
    n.ensure(s, o);
  }
  fi(() => {
    var s = !1;
    t((o, l = !0) => {
      s = !0, a(l, o);
    }), s || a(!1, null);
  }, i);
}
function Qo(e, t, r) {
  for (var n = [], i = t.length, a, s = t.length, o = 0; o < i; o++) {
    let h = t[o];
    Pt(
      h,
      () => {
        if (a) {
          if (a.pending.delete(h), a.done.add(h), a.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            ei(Cn(a.done)), v.delete(a), v.size === 0 && (e.outrogroups = null);
          }
        } else
          s -= 1;
      },
      !1
    );
  }
  if (s === 0) {
    var l = n.length === 0 && r !== null;
    if (l) {
      var d = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        d.parentNode
      );
      ci(f), f.append(d), e.items.clear();
    }
    ei(t, !l);
  } else
    a = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(a);
}
function ei(e, t = !0) {
  for (var r = 0; r < e.length; r++)
    we(e[r], t);
}
var Oi;
function ti(e, t, r, n, i, a = null) {
  var s = e, o = /* @__PURE__ */ new Map(), l = (t & ra) !== 0;
  if (l) {
    var d = (
      /** @type {Element} */
      e
    );
    s = j ? ve(/* @__PURE__ */ ce(d)) : d.appendChild(ke());
  }
  j && Dr();
  var f = null, h = /* @__PURE__ */ wa(() => {
    var w = r();
    return Vi(w) ? w : w == null ? [] : Cn(w);
  }), v, m = !0;
  function x() {
    u.fallback = f, Xo(u, v, s, t, n), f !== null && (v.length === 0 ? f.f & gt ? (f.f ^= gt, Gr(f, null, s)) : gi(f) : Pt(f, () => {
      f = null;
    }));
  }
  var _ = fi(() => {
    v = /** @type {V[]} */
    g(h);
    var w = v.length;
    let D = !1;
    if (j) {
      var p = aa(s) === Mn;
      p !== (w === 0) && (s = bn(), ve(s), ht(!1), D = !0);
    }
    for (var b = /* @__PURE__ */ new Set(), C = (
      /** @type {Batch} */
      L
    ), q = Ta(), $ = 0; $ < w; $ += 1) {
      j && N.nodeType === Xt && /** @type {Comment} */
      N.data === li && (s = /** @type {Comment} */
      N, D = !0, ht(!1));
      var U = v[$], k = n(U, $), y = m ? null : o.get(k);
      y ? (y.v && $r(y.v, U), y.i && $r(y.i, $), q && C.skipped_effects.delete(y.e)) : (y = Vo(
        o,
        m ? s : Oi ?? (Oi = ke()),
        U,
        k,
        $,
        i,
        t,
        r
      ), m || (y.e.f |= gt), o.set(k, y)), b.add(k);
    }
    if (w === 0 && a && !f && (m ? f = Re(() => a(s)) : (f = Re(() => a(Oi ?? (Oi = ke()))), f.f |= gt)), j && w > 0 && ve(bn()), !m)
      if (q) {
        for (const [R, G] of o)
          b.has(R) || C.skipped_effects.add(G.e);
        C.oncommit(x), C.ondiscard(() => {
        });
      } else
        x();
    D && ht(!0), g(h);
  }), u = { effect: _, items: o, outrogroups: null, fallback: f };
  m = !1, j && (s = N);
}
function Xo(e, t, r, n, i) {
  var y, R, G, Z, ye, Ee, mt, Rr, Jt;
  var a = (n & oo) !== 0, s = t.length, o = e.items, l = e.effect.first, d, f = null, h, v = [], m = [], x, _, u, w;
  if (a)
    for (w = 0; w < s; w += 1)
      x = t[w], _ = i(x, w), u = /** @type {EachItem} */
      o.get(_).e, u.f & gt || ((R = (y = u.nodes) == null ? void 0 : y.a) == null || R.measure(), (h ?? (h = /* @__PURE__ */ new Set())).add(u));
  for (w = 0; w < s; w += 1) {
    if (x = t[w], _ = i(x, w), u = /** @type {EachItem} */
    o.get(_).e, e.outrogroups !== null)
      for (const Be of e.outrogroups)
        Be.pending.delete(u), Be.done.delete(u);
    if (u.f & gt)
      if (u.f ^= gt, u === l)
        Gr(u, null, r);
      else {
        var D = f ? f.next : l;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), wt(e, f, u), wt(e, u, D), Gr(u, D, r), f = u, v = [], m = [], l = f.next;
        continue;
      }
    if (u.f & Me && (gi(u), a && ((Z = (G = u.nodes) == null ? void 0 : G.a) == null || Z.unfix(), (h ?? (h = /* @__PURE__ */ new Set())).delete(u))), u !== l) {
      if (d !== void 0 && d.has(u)) {
        if (v.length < m.length) {
          var p = m[0], b;
          f = p.prev;
          var C = v[0], q = v[v.length - 1];
          for (b = 0; b < v.length; b += 1)
            Gr(v[b], p, r);
          for (b = 0; b < m.length; b += 1)
            d.delete(m[b]);
          wt(e, C.prev, q.next), wt(e, f, C), wt(e, q, p), l = p, f = q, w -= 1, v = [], m = [];
        } else
          d.delete(u), Gr(u, l, r), wt(e, u.prev, u.next), wt(e, u, f === null ? e.effect.first : f.next), wt(e, f, u), f = u;
        continue;
      }
      for (v = [], m = []; l !== null && l !== u; )
        (d ?? (d = /* @__PURE__ */ new Set())).add(l), m.push(l), l = l.next;
      if (l === null)
        continue;
    }
    u.f & gt || v.push(u), f = u, l = u.next;
  }
  if (e.outrogroups !== null) {
    for (const Be of e.outrogroups)
      Be.pending.size === 0 && (ei(Cn(Be.done)), (ye = e.outrogroups) == null || ye.delete(Be));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || d !== void 0) {
    var $ = [];
    if (d !== void 0)
      for (u of d)
        u.f & Me || $.push(u);
    for (; l !== null; )
      !(l.f & Me) && l !== e.fallback && $.push(l), l = l.next;
    var U = $.length;
    if (U > 0) {
      var k = n & ra && s === 0 ? r : null;
      if (a) {
        for (w = 0; w < U; w += 1)
          (mt = (Ee = $[w].nodes) == null ? void 0 : Ee.a) == null || mt.measure();
        for (w = 0; w < U; w += 1)
          (Jt = (Rr = $[w].nodes) == null ? void 0 : Rr.a) == null || Jt.fix();
      }
      Qo(e, $, k);
    }
  }
  a && At(() => {
    var Be, Lr;
    if (h !== void 0)
      for (u of h)
        (Lr = (Be = u.nodes) == null ? void 0 : Be.a) == null || Lr.apply();
  });
}
function Vo(e, t, r, n, i, a, s, o) {
  var l = s & ao ? s & lo ? Yt(r) : /* @__PURE__ */ _a(r, !1, !1) : null, d = s & so ? Yt(i) : null;
  return {
    v: l,
    i: d,
    e: Re(() => (a(t, l ?? r, d ?? i, o), () => {
      e.delete(n);
    }))
  };
}
function Gr(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, a = t && !(t.f & gt) ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; n !== null; ) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Qe(n)
      );
      if (a.before(n), n === i)
        return;
      n = s;
    }
}
function wt(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ko(e, t, r = !1, n = !1, i = !1) {
  var a = e, s = "";
  J(() => {
    var o = (
      /** @type {Effect} */
      H
    );
    if (s === (s = t() ?? "")) {
      j && Dr();
      return;
    }
    if (o.nodes !== null && (za(
      o.nodes.start,
      /** @type {TemplateNode} */
      o.nodes.end
    ), o.nodes = null), s !== "") {
      if (j) {
        N.data;
        for (var l = Dr(), d = l; l !== null && (l.nodeType !== Xt || /** @type {Comment} */
        l.data !== ""); )
          d = l, l = /* @__PURE__ */ Qe(l);
        if (l === null)
          throw sn(), Wt;
        qe(N, d), a = ve(l);
        return;
      }
      var f = s + "";
      r ? f = `<svg>${f}</svg>` : n && (f = `<math>${f}</math>`);
      var h = hi(f);
      if ((r || n) && (h = /** @type {Element} */
      /* @__PURE__ */ ce(h)), qe(
        /** @type {TemplateNode} */
        /* @__PURE__ */ ce(h),
        /** @type {TemplateNode} */
        h.lastChild
      ), r || n)
        for (; /* @__PURE__ */ ce(h); )
          a.before(
            /** @type {TemplateNode} */
            /* @__PURE__ */ ce(h)
          );
      else
        a.before(h);
    }
  });
}
const Zo = () => performance.now(), ft = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Zo(),
  tasks: /* @__PURE__ */ new Set()
};
function Xa() {
  const e = ft.now();
  ft.tasks.forEach((t) => {
    t.c(e) || (ft.tasks.delete(t), t.f());
  }), ft.tasks.size !== 0 && ft.tick(Xa);
}
function Jo(e) {
  let t;
  return ft.tasks.size === 0 && ft.tick(Xa), {
    promise: new Promise((r) => {
      ft.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      ft.tasks.delete(t);
    }
  };
}
function cn(e, t) {
  Nr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function el(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function $i(e) {
  const t = {}, r = e.split(";");
  for (const n of r) {
    const [i, a] = n.split(":");
    if (!i || a === void 0) break;
    const s = el(i.trim());
    t[s] = a.trim();
  }
  return t;
}
const tl = (e) => e;
function Ni(e, t, r, n) {
  var u;
  var i = (e & ho) !== 0, a = "both", s, o = t.inert, l = t.style.overflow, d, f;
  function h() {
    return Nr(() => s ?? (s = r()(t, (n == null ? void 0 : n()) ?? /** @type {P} */
    {}, {
      direction: a
    })));
  }
  var v = {
    is_global: i,
    in() {
      t.inert = o, cn(t, "introstart"), d = ri(t, h(), f, 1, () => {
        cn(t, "introend"), d == null || d.abort(), d = s = void 0, t.style.overflow = l;
      });
    },
    out(w) {
      t.inert = !0, cn(t, "outrostart"), f = ri(t, h(), d, 0, () => {
        cn(t, "outroend"), w == null || w();
      });
    },
    stop: () => {
      d == null || d.abort(), f == null || f.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    H
  );
  if (((u = m.nodes).t ?? (u.t = [])).push(v), Zn) {
    var x = i;
    if (!x) {
      for (var _ = (
        /** @type {Effect | null} */
        m.parent
      ); _ && _.f & Ut; )
        for (; (_ = _.parent) && !(_.f & ot); )
          ;
      x = !_ || (_.f & an) !== 0;
    }
    x && ui(() => {
      Kt(() => v.in());
    });
  }
}
function ri(e, t, r, n, i) {
  var a = n === 1;
  if (Us(t)) {
    var s, o = !1;
    return At(() => {
      if (!o) {
        var u = t({ direction: a ? "in" : "out" });
        s = ri(e, u, r, n, i);
      }
    }), {
      abort: () => {
        o = !0, s == null || s.abort();
      },
      deactivate: () => s.deactivate(),
      reset: () => s.reset(),
      t: () => s.t()
    };
  }
  if (r == null || r.deactivate(), !(t != null && t.duration))
    return i(), {
      abort: Br,
      deactivate: Br,
      reset: Br,
      t: () => n
    };
  const { delay: l = 0, css: d, tick: f, easing: h = tl } = t;
  var v = [];
  if (a && r === void 0 && (f && f(0, 1), d)) {
    var m = $i(d(0, 1));
    v.push(m, m);
  }
  var x = () => 1 - n, _ = e.animate(v, { duration: l, fill: "forwards" });
  return _.onfinish = () => {
    _.cancel();
    var u = (r == null ? void 0 : r.t()) ?? 1 - n;
    r == null || r.abort();
    var w = n - u, D = (
      /** @type {number} */
      t.duration * Math.abs(w)
    ), p = [];
    if (D > 0) {
      var b = !1;
      if (d)
        for (var C = Math.ceil(D / 16.666666666666668), q = 0; q <= C; q += 1) {
          var $ = u + w * h(q / C), U = $i(d($, 1 - $));
          p.push(U), b || (b = U.overflow === "hidden");
        }
      b && (e.style.overflow = "hidden"), x = () => {
        var k = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return u + w * h(k / D);
      }, f && Jo(() => {
        if (_.playState !== "running") return !1;
        var k = x();
        return f(k, 1 - k), !0;
      });
    }
    _ = e.animate(p, { duration: D, fill: "forwards" }), _.onfinish = () => {
      x = () => n, f == null || f(n, 1 - n), i();
    };
  }, {
    abort: () => {
      _ && (_.cancel(), _.effect = null, _.onfinish = Br);
    },
    deactivate: () => {
      i = Br;
    },
    reset: () => {
      n === 0 && (f == null || f(1, 0));
    },
    t: () => x()
  };
}
function Xe(e, t) {
  ui(() => {
    var r = e.getRootNode(), n = (
      /** @type {ShadowRoot} */
      r.host ? (
        /** @type {ShadowRoot} */
        r
      ) : (
        /** @type {Document} */
        r.head ?? /** @type {Document} */
        r.ownerDocument.head
      )
    );
    if (!n.querySelector("#" + t.hash)) {
      const i = document.createElement("style");
      i.id = t.hash, i.textContent = t.code, n.appendChild(i);
    }
  });
}
const ji = [...` 	
\r\f \v\uFEFF`];
function rl(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r) {
    for (var i in r)
      if (r[i])
        n = n ? n + " " + i : i;
      else if (n.length)
        for (var a = i.length, s = 0; (s = n.indexOf(i, s)) >= 0; ) {
          var o = s + a;
          (s === 0 || ji.includes(n[s - 1])) && (o === n.length || ji.includes(n[o])) ? n = (s === 0 ? "" : n.substring(0, s)) + n.substring(o + 1) : s = o;
        }
  }
  return n === "" ? null : n;
}
function nl(e, t) {
  return e == null ? null : String(e);
}
function Zt(e, t, r, n, i, a) {
  var s = e.__className;
  if (j || s !== r || s === void 0) {
    var o = rl(r, n, a);
    (!j || o !== e.getAttribute("class")) && (o == null ? e.removeAttribute("class") : e.className = o), e.__className = r;
  } else if (a && i !== a)
    for (var l in a) {
      var d = !!a[l];
      (i == null || d !== !!i[l]) && e.classList.toggle(l, d);
    }
  return a;
}
function vn(e, t, r, n) {
  var i = e.__style;
  if (j || i !== t) {
    var a = nl(t);
    (!j || a !== e.getAttribute("style")) && (a == null ? e.removeAttribute("style") : e.style.cssText = a), e.__style = t;
  }
  return n;
}
const il = Symbol("is custom element"), al = Symbol("is html");
function sl(e) {
  if (j) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, e.hasAttribute("value")) {
          var n = e.value;
          re(e, "value", null), e.value = n;
        }
        if (e.hasAttribute("checked")) {
          var i = e.checked;
          re(e, "checked", null), e.checked = i;
        }
      }
    };
    e.__on_r = r, At(r), Aa();
  }
}
function re(e, t, r, n) {
  var i = ol(e);
  j && (i[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === "LINK") || i[t] !== (i[t] = r) && (t === "loading" && (e[Ys] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && ll(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function ol(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    // @ts-expect-error
    e.__attributes ?? (e.__attributes = {
      [il]: e.nodeName.includes("-"),
      [al]: e.namespaceURI === po
    })
  );
}
var Ri = /* @__PURE__ */ new Map();
function ll(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Ri.get(t);
  if (r) return r;
  Ri.set(t, r = []);
  for (var n, i = e, a = Element.prototype; a !== i; ) {
    n = Ps(i);
    for (var s in n)
      n[s].set && r.push(s);
    i = Ki(i);
  }
  return r;
}
function Va(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Io(e, "input", async (i) => {
    var a = i ? e.defaultValue : e.value;
    if (a = Pn(e) ? Fn(a) : a, r(a), L !== null && n.add(L), await Ua(), a !== (a = t())) {
      var s = e.selectionStart, o = e.selectionEnd, l = e.value.length;
      if (e.value = a ?? "", o !== null) {
        var d = e.value.length;
        s === o && o === l && d > l ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = s, e.selectionEnd = Math.min(o, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  (j && e.defaultValue !== e.value || // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Kt(t) == null && e.value) && (r(Pn(e) ? Fn(e.value) : e.value), L !== null && n.add(L)), Dn(() => {
    var i = t();
    if (e === document.activeElement) {
      var a = (
        /** @type {Batch} */
        fn ?? L
      );
      if (n.has(a))
        return;
    }
    Pn(e) && i === Fn(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function Pn(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Fn(e) {
  return e === "" ? null : +e;
}
function Li(e, t) {
  return e === t || (e == null ? void 0 : e[Yr]) === t;
}
function ln(e = {}, t, r, n) {
  return ui(() => {
    var i, a;
    return Dn(() => {
      i = a, a = [], Kt(() => {
        e !== r(...a) && (t(e, ...a), i && Li(r(...i), e) && t(null, ...i));
      });
    }), () => {
      At(() => {
        a && Li(r(...a), e) && t(null, ...a);
      });
    };
  }), e;
}
let un = !1;
function dl(e) {
  var t = un;
  try {
    return un = !1, [e(), un];
  } finally {
    un = t;
  }
}
function I(e, t, r, n) {
  var D;
  var i = (r & fo) !== 0, a = (r & go) !== 0, s = (
    /** @type {V} */
    n
  ), o = !0, l = () => (o && (o = !1, s = a ? Kt(
    /** @type {() => V} */
    n
  ) : (
    /** @type {V} */
    n
  )), s), d;
  if (i) {
    var f = Yr in e || ea in e;
    d = ((D = Lt(e, t)) == null ? void 0 : D.set) ?? (f && t in e ? (p) => e[t] = p : void 0);
  }
  var h, v = !1;
  i ? [h, v] = dl(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && n !== void 0 && (h = l(), d && (eo(), d(h)));
  var m;
  if (m = () => {
    var p = (
      /** @type {V} */
      e[t]
    );
    return p === void 0 ? l() : (o = !0, p);
  }, !(r & uo))
    return m;
  if (d) {
    var x = e.$$legacy;
    return (
      /** @type {() => V} */
      function(p, b) {
        return arguments.length > 0 ? ((!b || x || v) && d(b ? m() : p), p) : m();
      }
    );
  }
  var _ = !1, u = (r & co ? In : wa)(() => (_ = !1, m()));
  i && g(u);
  var w = (
    /** @type {Effect} */
    H
  );
  return (
    /** @type {() => V} */
    function(p, b) {
      if (arguments.length > 0) {
        const C = b ? g(u) : i ? ae(p) : p;
        return A(u, C), _ = !0, s !== void 0 && (s = C), p;
      }
      return Vt && _ || w.f & vt ? u.v : g(u);
    }
  );
}
function cl(e) {
  return new ul(e);
}
var ut, Ne;
class ul {
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(t) {
    /** @type {any} */
    T(this, ut);
    /** @type {Record<string, any>} */
    T(this, Ne);
    var a;
    var r = /* @__PURE__ */ new Map(), n = (s, o) => {
      var l = /* @__PURE__ */ _a(o, !1, !1);
      return r.set(s, l), l;
    };
    const i = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(s, o) {
          return g(r.get(o) ?? n(o, Reflect.get(s, o)));
        },
        has(s, o) {
          return o === ea ? !0 : (g(r.get(o) ?? n(o, Reflect.get(s, o))), Reflect.has(s, o));
        },
        set(s, o, l) {
          return A(r.get(o) ?? n(o, l), l), Reflect.set(s, o, l);
        }
      }
    );
    S(this, Ne, (t.hydrate ? Go : On)(t.component, {
      target: t.target,
      anchor: t.anchor,
      props: i,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover
    })), (!((a = t == null ? void 0 : t.props) != null && a.$$host) || t.sync === !1) && M(), S(this, ut, i.$$events);
    for (const s of Object.keys(c(this, Ne)))
      s === "$set" || s === "$destroy" || s === "$on" || wn(this, s, {
        get() {
          return c(this, Ne)[s];
        },
        /** @param {any} value */
        set(o) {
          c(this, Ne)[s] = o;
        },
        enumerable: !0
      });
    c(this, Ne).$set = /** @param {Record<string, any>} next */
    (s) => {
      Object.assign(i, s);
    }, c(this, Ne).$destroy = () => {
      nr(c(this, Ne));
    };
  }
  /** @param {Record<string, any>} props */
  $set(t) {
    c(this, Ne).$set(t);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(t, r) {
    c(this, ut)[t] = c(this, ut)[t] || [];
    const n = (...i) => r.call(this, ...i);
    return c(this, ut)[t].push(n), () => {
      c(this, ut)[t] = c(this, ut)[t].filter(
        /** @param {any} fn */
        (i) => i !== n
      );
    };
  }
  $destroy() {
    c(this, Ne).$destroy();
  }
}
ut = new WeakMap(), Ne = new WeakMap();
let Ka;
typeof HTMLElement == "function" && (Ka = class extends HTMLElement {
  /**
   * @param {*} $$componentCtor
   * @param {*} $$slots
   * @param {*} use_shadow_dom
   */
  constructor(t, r, n) {
    super();
    /** The Svelte component constructor */
    ie(this, "$$ctor");
    /** Slots */
    ie(this, "$$s");
    /** @type {any} The Svelte component instance */
    ie(this, "$$c");
    /** Whether or not the custom element is connected */
    ie(this, "$$cn", !1);
    /** @type {Record<string, any>} Component props data */
    ie(this, "$$d", {});
    /** `true` if currently in the process of reflecting component props back to attributes */
    ie(this, "$$r", !1);
    /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
    ie(this, "$$p_d", {});
    /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
    ie(this, "$$l", {});
    /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
    ie(this, "$$l_u", /* @__PURE__ */ new Map());
    /** @type {any} The managed render effect for reflecting attributes */
    ie(this, "$$me");
    this.$$ctor = t, this.$$s = r, n && this.attachShadow({ mode: "open" });
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  addEventListener(t, r, n) {
    if (this.$$l[t] = this.$$l[t] || [], this.$$l[t].push(r), this.$$c) {
      const i = this.$$c.$on(t, r);
      this.$$l_u.set(r, i);
    }
    super.addEventListener(t, r, n);
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  removeEventListener(t, r, n) {
    if (super.removeEventListener(t, r, n), this.$$c) {
      const i = this.$$l_u.get(r);
      i && (i(), this.$$l_u.delete(r));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let t = function(i) {
        return (a) => {
          const s = document.createElement("slot");
          i !== "default" && (s.name = i), O(a, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const r = {}, n = fl(this);
      for (const i of this.$$s)
        i in n && (i === "default" && !this.$$d.children ? (this.$$d.children = t(i), r.default = !0) : r[i] = t(i));
      for (const i of this.attributes) {
        const a = this.$$g_p(i.name);
        a in this.$$d || (this.$$d[a] = pn(a, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d)
        !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = cl({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: r,
          $$host: this
        }
      }), this.$$me = Oo(() => {
        Dn(() => {
          var i;
          this.$$r = !0;
          for (const a of mn(this.$$c)) {
            if (!((i = this.$$p_d[a]) != null && i.reflect)) continue;
            this.$$d[a] = this.$$c[a];
            const s = pn(
              a,
              this.$$d[a],
              this.$$p_d,
              "toAttribute"
            );
            s == null ? this.removeAttribute(this.$$p_d[a].attribute || a) : this.setAttribute(this.$$p_d[a].attribute || a, s);
          }
          this.$$r = !1;
        });
      });
      for (const i in this.$$l)
        for (const a of this.$$l[i]) {
          const s = this.$$c.$on(i, a);
          this.$$l_u.set(a, s);
        }
      this.$$l = {};
    }
  }
  // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
  // and setting attributes through setAttribute etc, this is helpful
  /**
   * @param {string} attr
   * @param {string} _oldValue
   * @param {string} newValue
   */
  attributeChangedCallback(t, r, n) {
    var i;
    this.$$r || (t = this.$$g_p(t), this.$$d[t] = pn(t, n, this.$$p_d, "toProp"), (i = this.$$c) == null || i.$set({ [t]: this.$$d[t] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  /**
   * @param {string} attribute_name
   */
  $$g_p(t) {
    return mn(this.$$p_d).find(
      (r) => this.$$p_d[r].attribute === t || !this.$$p_d[r].attribute && r.toLowerCase() === t
    ) || t;
  }
});
function pn(e, t, r, n) {
  var a;
  const i = (a = r[e]) == null ? void 0 : a.type;
  if (t = i === "Boolean" && typeof t != "boolean" ? t != null : t, !n || !r[e])
    return t;
  if (n === "toAttribute")
    switch (i) {
      case "Object":
      case "Array":
        return t == null ? null : JSON.stringify(t);
      case "Boolean":
        return t ? "" : null;
      case "Number":
        return t ?? null;
      default:
        return t;
    }
  else
    switch (i) {
      case "Object":
      case "Array":
        return t && JSON.parse(t);
      case "Boolean":
        return t;
      case "Number":
        return t != null ? +t : t;
      default:
        return t;
    }
}
function fl(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[
      /** @type {Element} node */
      r.slot || "default"
    ] = !0;
  }), t;
}
function Ve(e, t, r, n, i, a) {
  let s = class extends Ka {
    constructor() {
      super(e, r, i), this.$$p_d = t;
    }
    static get observedAttributes() {
      return mn(t).map(
        (o) => (t[o].attribute || o).toLowerCase()
      );
    }
  };
  return mn(t).forEach((o) => {
    wn(s.prototype, o, {
      get() {
        return this.$$c && o in this.$$c ? this.$$c[o] : this.$$d[o];
      },
      set(l) {
        var h;
        l = pn(o, l, t), this.$$d[o] = l;
        var d = this.$$c;
        if (d) {
          var f = (h = Lt(d, o)) == null ? void 0 : h.get;
          f ? d[o] = l : d.$set({ [o]: l });
        }
      }
    });
  }), n.forEach((o) => {
    wn(s.prototype, o, {
      get() {
        var l;
        return (l = this.$$c) == null ? void 0 : l[o];
      }
    });
  }), e.element = /** @type {any} */
  s, s;
}
function $n(e) {
  Se === null && ta(), St(() => {
    const t = Kt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Za(e) {
  Se === null && ta(), $n(() => () => Kt(e));
}
const gl = "5";
var Xi;
typeof window < "u" && ((Xi = window.__svelte ?? (window.__svelte = {})).v ?? (Xi.v = /* @__PURE__ */ new Set())).add(gl);
const hl = (e) => e;
function vl(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Pi(e) {
  const t = typeof e == "string" && e.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
  return t ? [parseFloat(t[1]), t[2] || "px"] : [
    /** @type {number} */
    e,
    "px"
  ];
}
function pl(e, { delay: t = 0, duration: r = 400, easing: n = hl } = {}) {
  const i = +getComputedStyle(e).opacity;
  return {
    delay: t,
    duration: r,
    easing: n,
    css: (a) => `opacity: ${a * i}`
  };
}
function ml(e, { delay: t = 0, duration: r = 400, easing: n = vl, x: i = 0, y: a = 0, opacity: s = 0 } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, d = o.transform === "none" ? "" : o.transform, f = l * (1 - s), [h, v] = Pi(i), [m, x] = Pi(a);
  return {
    delay: t,
    duration: r,
    easing: n,
    css: (_, u) => `
			transform: ${d} translate(${(1 - _) * h}${v}, ${(1 - _) * m}${x});
			opacity: ${l - f * u}`
  };
}
var lr, dr, cr, ur, fr;
class Ja {
  constructor() {
    T(this, lr);
    T(this, dr);
    T(this, cr);
    T(this, ur);
    T(this, fr);
    S(this, lr, /* @__PURE__ */ z(!1)), S(this, dr, /* @__PURE__ */ z(!1)), S(this, cr, /* @__PURE__ */ z(!1)), S(this, ur, /* @__PURE__ */ z(!1)), S(this, fr, /* @__PURE__ */ z(!1));
  }
  get isOpen() {
    return g(c(this, lr));
  }
  set isOpen(t) {
    A(c(this, lr), t, !0);
  }
  get isMinimized() {
    return g(c(this, dr));
  }
  set isMinimized(t) {
    A(c(this, dr), t, !0);
  }
  get isLoading() {
    return g(c(this, cr));
  }
  set isLoading(t) {
    A(c(this, cr), t, !0);
  }
  get hasUnreadMessages() {
    return g(c(this, ur));
  }
  set hasUnreadMessages(t) {
    A(c(this, ur), t, !0);
  }
  get hasEngaged() {
    return g(c(this, fr));
  }
  set hasEngaged(t) {
    A(c(this, fr), t, !0);
  }
  toggle() {
    this.isOpen = !this.isOpen, this.isOpen && (this.hasUnreadMessages = !1);
  }
  open() {
    this.isOpen = !0, this.hasUnreadMessages = !1;
  }
  close() {
    this.isOpen = !1;
  }
  minimize() {
    this.isMinimized = !0;
  }
  restore() {
    this.isMinimized = !1;
  }
  setLoading(t) {
    this.isLoading = t;
  }
  markUnread() {
    this.isOpen || (this.hasUnreadMessages = !0);
  }
  /**
   * Mark the widget as engaged. After the first engagement the closed
   * state is always the bubble. Idempotent.
   */
  markEngaged() {
    this.hasEngaged = !0;
  }
}
lr = new WeakMap(), dr = new WeakMap(), cr = new WeakMap(), ur = new WeakMap(), fr = new WeakMap();
function es() {
  return new Ja();
}
const Ct = new Ja(), wl = {
  /** Streaming message batch delay for smooth updates: 16ms (~60fps) */
  STREAMING_BATCH_DELAY: 16
}, bl = {
  /** Maximum message length */
  MAX_LENGTH: 4e3
}, tr = {
  /** Maximum number of quick questions */
  MAX_COUNT: 6,
  /** Maximum character length per question */
  MAX_LENGTH: 100
};
var gr, hr, vr, pr, mr, wr;
class ts {
  constructor() {
    T(this, gr);
    T(this, hr);
    T(this, vr);
    T(this, pr);
    T(this, mr);
    T(this, wr);
    S(this, gr, /* @__PURE__ */ z(ae([]))), S(this, hr, /* @__PURE__ */ z(null)), S(this, vr, /* @__PURE__ */ z(!1)), S(this, pr, /* @__PURE__ */ z(null)), S(this, mr, /* @__PURE__ */ z(null)), this.streamingBuffer = "", this.streamingTimeout = null, S(this, wr, /* @__PURE__ */ z(0));
  }
  get messages() {
    return g(c(this, gr));
  }
  set messages(t) {
    A(c(this, gr), t, !0);
  }
  get currentSession() {
    return g(c(this, hr));
  }
  set currentSession(t) {
    A(c(this, hr), t, !0);
  }
  get isTyping() {
    return g(c(this, vr));
  }
  set isTyping(t) {
    A(c(this, vr), t, !0);
  }
  get error() {
    return g(c(this, pr));
  }
  set error(t) {
    A(c(this, pr), t, !0);
  }
  get streamingMessageId() {
    return g(c(this, mr));
  }
  set streamingMessageId(t) {
    A(c(this, mr), t, !0);
  }
  get streamingUpdateSignal() {
    return g(c(this, wr));
  }
  set streamingUpdateSignal(t) {
    A(c(this, wr), t, !0);
  }
  // Derived state
  get unreadCount() {
    return this.messages.filter((t) => t.role === "assistant" && t.status !== "sent").length;
  }
  get hasMessages() {
    return this.messages.length > 0;
  }
  addMessage(t, r = "user") {
    const n = {
      id: crypto.randomUUID(),
      role: r,
      content: t,
      timestamp: /* @__PURE__ */ new Date(),
      status: r === "user" ? "sending" : "sent"
    };
    return this.messages = [...this.messages, n], n;
  }
  updateMessageStatus(t, r) {
    this.messages = this.messages.map((n) => n.id === t ? { ...n, status: r } : n);
  }
  setTyping(t) {
    this.isTyping = t;
  }
  clearMessages() {
    this.messages = [], this.error = null, this.streamingMessageId = null, this.streamingBuffer = "", this.streamingTimeout && (clearTimeout(this.streamingTimeout), this.streamingTimeout = null);
  }
  setError(t) {
    this.error = t, this.isTyping = !1;
  }
  // Streaming message methods for real-time accumulation
  startStreamingMessage() {
    const t = this.addMessage("", "assistant");
    return this.streamingMessageId = t.id, t.id;
  }
  appendToStreamingMessage(t) {
    var r;
    if (this.streamingMessageId) {
      if (this.streamingBuffer += t, this.streamingTimeout && clearTimeout(this.streamingTimeout), typeof process < "u" && ((r = process.env) == null ? void 0 : r.NODE_ENV) === "test") {
        this.flushStreamingBuffer();
        return;
      }
      this.streamingTimeout = window.setTimeout(
        () => {
          this.flushStreamingBuffer(), this.streamingTimeout = null;
        },
        wl.STREAMING_BATCH_DELAY
      );
    }
  }
  flushStreamingBuffer() {
    if (this.streamingMessageId && this.streamingBuffer) {
      const t = this.messages.find((r) => r.id === this.streamingMessageId);
      t ? (t.content += this.streamingBuffer, this.streamingUpdateSignal++) : console.warn("ChatStore: Streaming message not found", { id: this.streamingMessageId }), this.streamingBuffer = "";
    }
  }
  finishStreamingMessage() {
    this.streamingTimeout && (clearTimeout(this.streamingTimeout), this.streamingTimeout = null), this.flushStreamingBuffer(), this.streamingMessageId = null;
  }
  updateMessageContent(t, r) {
    this.messages = this.messages.map((n) => n.id === t ? { ...n, content: r(n.content) } : n);
  }
  // Getters for streaming state (useful for debugging and testing)
  get isStreaming() {
    return this.streamingMessageId !== null;
  }
  get currentStreamingMessageId() {
    return this.streamingMessageId;
  }
  startSession(t) {
    this.currentSession = {
      id: crypto.randomUUID(),
      clientId: t,
      startedAt: /* @__PURE__ */ new Date(),
      messages: []
    }, this.clearMessages();
  }
  endSession() {
    this.currentSession && (this.currentSession.endedAt = /* @__PURE__ */ new Date(), this.currentSession.messages = [...this.messages]);
  }
  loadSession(t) {
    this.currentSession = t, this.messages = [...t.messages];
  }
}
gr = new WeakMap(), hr = new WeakMap(), vr = new WeakMap(), pr = new WeakMap(), mr = new WeakMap(), wr = new WeakMap();
function rs() {
  return new ts();
}
const st = new ts(), Fi = {
  "client-id": "clientId",
  theme: "theme",
  position: "position",
  title: "title",
  "logo-url": "logoUrl",
  placeholder: "placeholder",
  "accent-color": "accentColor",
  "avatar-emoji": "avatarEmoji",
  "company-name": "companyName",
  "initial-message": "initialMessage",
  "quick-questions": "quickQuestions",
  debug: "debug",
  "auto-init": "autoInit",
  "voice-input": "voiceInput"
}, Ue = {
  theme: "modern",
  position: "bottom-right",
  title: "AI Assistant",
  placeholder: "Type your message...",
  avatarEmoji: "🤖",
  initialMessage: void 0,
  quickQuestions: void 0,
  voiceInput: !1
}, yl = {
  /**
   * Convert camelCase config to snake_case for backend API
   */
  toBackendFormat(e) {
    return {
      client_id: e.clientId,
      theme: e.theme,
      position: e.position,
      title: e.title,
      logo_url: e.logoUrl,
      placeholder: e.placeholder,
      accent_color: e.accentColor,
      avatar_emoji: e.avatarEmoji,
      company_name: e.companyName,
      initial_message: e.initialMessage,
      quick_questions: e.quickQuestions,
      debug: e.debug,
      auto_init: e.autoInit
    };
  },
  /**
   * Convert snake_case backend response to camelCase config
   */
  fromBackendFormat(e) {
    return {
      clientId: e.client_id,
      theme: e.theme,
      position: e.position,
      title: e.title,
      logoUrl: e.logo_url,
      placeholder: e.placeholder,
      accentColor: e.accent_color,
      avatarEmoji: e.avatar_emoji,
      companyName: e.company_name,
      initialMessage: e.initial_message,
      quickQuestions: e.quick_questions,
      debug: e.debug,
      autoInit: e.auto_init
    };
  },
  /**
   * Convert HTML attribute name to property name
   */
  attributeToProperty(e) {
    return Fi[e] || null;
  },
  /**
   * Convert property name to HTML attribute name
   */
  propertyToAttribute(e) {
    const r = Object.entries(Fi).find(([, n]) => n === e);
    return r ? r[0] : null;
  }
}, xl = [
  "bot-brewers",
  "modern",
  "dark",
  "friendly",
  "minimal",
  "elegant",
  "bold",
  "corporate",
  "light"
];
function _l(e) {
  return xl.includes(e);
}
function Nn(e) {
  return !e || typeof e != "string" ? !1 : /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(e);
}
function ns(e, t = "#6b46c1") {
  return Nn(e) ? e : t;
}
function vi(e) {
  if (!Nn(e)) return e;
  if (e.length === 4) {
    const t = e.slice(1);
    return "#" + t[0] + t[0] + t[1] + t[1] + t[2] + t[2];
  }
  return e;
}
function kl(e) {
  const t = vi(e), r = parseInt(t.slice(1, 3), 16) / 255, n = parseInt(t.slice(3, 5), 16) / 255, i = parseInt(t.slice(5, 7), 16) / 255, a = Math.max(r, n, i), s = Math.min(r, n, i);
  let o = 0, l = 0;
  const d = (a + s) / 2;
  if (a !== s) {
    const f = a - s;
    switch (l = d > 0.5 ? f / (2 - a - s) : f / (a + s), a) {
      case r:
        o = ((n - i) / f + (n < i ? 6 : 0)) / 6;
        break;
      case n:
        o = ((i - r) / f + 2) / 6;
        break;
      case i:
        o = ((r - n) / f + 4) / 6;
        break;
    }
  }
  return { h: o * 360, s: l * 100, l: d * 100 };
}
function Sl(e, t, r) {
  t /= 100, r /= 100;
  const n = t * Math.min(r, 1 - r), i = (a) => {
    const s = (a + e / 30) % 12, o = r - n * Math.max(Math.min(s - 3, 9 - s, 1), -1);
    return Math.round(255 * o).toString(16).padStart(2, "0");
  };
  return `#${i(0)}${i(8)}${i(4)}`.toUpperCase();
}
function ni(e) {
  if (!Nn(e)) return null;
  const t = vi(e), r = parseInt(t.slice(1, 3), 16), n = parseInt(t.slice(3, 5), 16), i = parseInt(t.slice(5, 7), 16);
  return `${r}, ${n}, ${i}`;
}
function It(e, t) {
  if (!Nn(e)) return e;
  const r = kl(e), n = Math.max(0, Math.min(100, r.l + t));
  return Sl(r.h, r.s, n);
}
const El = [
  "--widget-primary",
  "--widget-primary-hover",
  "--widget-primary-light",
  "--widget-primary-dark",
  "--widget-primary-rgb",
  "--widget-gradient",
  "--widget-gradient-hover",
  "--widget-gradient-subtle",
  "--widget-accent",
  "--widget-accent-light",
  "--widget-accent-dark",
  "--widget-accent-rgb",
  "--widget-accent-warm",
  "--widget-accent-warm-rgb"
];
function is(e, t = "#6b46c1") {
  const r = ns(e, t), n = vi(r), i = It(n, -20), a = It(n, 20), s = It(n, -30), o = ni(n) ?? "107, 70, 193", l = It(n, 15), d = It(n, -15), f = It(n, 10), h = ni(f) ?? o;
  return {
    "--widget-primary": n,
    "--widget-primary-hover": i,
    "--widget-primary-light": a,
    "--widget-primary-dark": s,
    "--widget-primary-rgb": o,
    "--widget-gradient": `linear-gradient(135deg, ${n} 0%, ${a} 100%)`,
    "--widget-gradient-hover": `linear-gradient(135deg, ${i} 0%, ${n} 100%)`,
    // hex-alpha suffix requires 6-digit hex — expansion above guarantees this
    "--widget-gradient-subtle": `linear-gradient(135deg, ${n}1a 0%, ${It(n, -30)}0d 100%)`,
    "--widget-accent": n,
    "--widget-accent-light": l,
    "--widget-accent-dark": d,
    "--widget-accent-rgb": o,
    "--widget-accent-warm": f,
    "--widget-accent-warm-rgb": h
  };
}
function Cl(e, t) {
  if (!e) return;
  const r = is(t);
  for (const [n, i] of Object.entries(r))
    e.style.setProperty(n, i);
}
function Tl(e) {
  if (e)
    for (const t of El)
      e.style.removeProperty(t);
}
class Al {
  constructor(t) {
    this.isDebugMode = t.debug ?? !1;
  }
  /**
   * Log debug information - only shows in debug mode
   */
  log(t, r, n) {
    this.isDebugMode && (n !== void 0 ? console.log(`[${t}] ${r}:`, n) : console.log(`[${t}] ${r}`));
  }
  /**
   * Log warning information - only shows in debug mode
   */
  warn(t, r, n) {
    this.isDebugMode && (n !== void 0 ? console.warn(`[${t}] ${r}:`, n) : console.warn(`[${t}] ${r}`));
  }
  /**
   * Log error information - always shows (even in production)
   */
  error(t, r, n) {
    n !== void 0 ? console.error(`[${t}] ${r}:`, n) : console.error(`[${t}] ${r}`);
  }
  /**
   * Update debug mode setting
   */
  setDebugMode(t) {
    this.isDebugMode = t;
  }
  /**
   * Check if debug mode is enabled
   */
  get isEnabled() {
    return this.isDebugMode;
  }
}
function Ml(e) {
  return new Al(e);
}
function Bn() {
  var e;
  try {
    return typeof process < "u" && ((e = process.env) == null ? void 0 : e.NODE_ENV) === "test" ? process.env.ENABLE_TEST_DEBUG === "true" : localStorage.getItem("ai-widget-debug") === "true" || window._aiWidgetDebug === !0 || !1;
  } catch {
    return !1;
  }
}
const le = {
  isDebugEnabled: Bn,
  log: (e, t, r) => {
    Bn() && (r !== void 0 ? console.log(`[${e}] ${t}:`, r) : console.log(`[${e}] ${t}`));
  },
  warn: (e, t, r) => {
    Bn() && (r !== void 0 ? console.warn(`[${e}] ${t}:`, r) : console.warn(`[${e}] ${t}`));
  },
  error: (e, t, r) => {
    r !== void 0 ? console.error(`[${e}] ${t}:`, r) : console.error(`[${e}] ${t}`);
  }
};
class as {
  constructor() {
    this.currentId = null, this.messageMap = /* @__PURE__ */ new Map();
  }
  /**
   * Generate a new correlation ID
   */
  generate() {
    const t = Date.now(), r = Math.random().toString(36).substr(2, 9), n = `msg_${t}_${r}`;
    return this.currentId = n, n;
  }
  /**
   * Get current correlation ID
   */
  getCurrent() {
    return this.currentId || this.generateFallback();
  }
  /**
   * Set current correlation ID
   */
  setCurrent(t) {
    this.currentId = t;
  }
  /**
   * Clear current correlation ID
   */
  clear() {
    this.currentId = null;
  }
  /**
   * Store data associated with a correlation ID
   */
  setData(t, r) {
    this.messageMap.set(t, r);
  }
  /**
   * Retrieve data associated with a correlation ID
   */
  getData(t) {
    return this.messageMap.get(t);
  }
  /**
   * Remove data associated with a correlation ID
   */
  removeData(t) {
    this.messageMap.delete(t);
  }
  /**
   * Generate fallback correlation ID when none exists
   */
  generateFallback() {
    const r = `api_${Date.now()}_fallback`;
    return this.currentId = r, r;
  }
  /**
   * Clean up old correlation data (call periodically to prevent memory leaks)
   */
  cleanup(t = 3e5) {
    const r = Date.now();
    for (const [n] of this.messageMap.entries()) {
      const i = n.match(/(\d+)/);
      if (i) {
        const a = parseInt(i[1], 10);
        r - a > t && this.messageMap.delete(n);
      }
    }
  }
  /**
   * Get current memory usage stats
   */
  getStats() {
    return {
      totalEntries: this.messageMap.size,
      currentId: this.currentId
    };
  }
}
function ql() {
  return new as();
}
const Il = new as();
function Bi() {
  return Il;
}
class pi {
  static validate(t, r) {
    const n = [];
    for (const i of t) {
      if (typeof i != "string") {
        le.warn(r, `quick-questions: item skipped (type: ${typeof i})`);
        continue;
      }
      if (i.trim().length === 0) {
        le.warn(r, "quick-questions: item skipped (empty or whitespace-only)");
        continue;
      }
      i.length > tr.MAX_LENGTH ? (le.warn(r, `quick-questions: item truncated to ${tr.MAX_LENGTH} chars`), n.push(i.slice(0, tr.MAX_LENGTH))) : n.push(i);
    }
    return n.length > tr.MAX_COUNT ? (le.warn(r, `quick-questions: array capped at ${tr.MAX_COUNT} items (${n.length} provided)`), n.slice(0, tr.MAX_COUNT)) : n;
  }
}
var br, yr, xr, _r, kr, Sr, Er, Cr, Tr, Ar, Mr, qr, Ir;
class ss {
  constructor() {
    T(this, br);
    T(this, yr);
    T(this, xr);
    T(this, _r);
    T(this, kr);
    T(this, Sr);
    T(this, Er);
    T(this, Cr);
    T(this, Tr);
    T(this, Ar);
    T(this, Mr);
    T(this, qr);
    T(this, Ir);
    S(this, br, /* @__PURE__ */ z("")), S(this, yr, /* @__PURE__ */ z(ae(Ue.theme))), S(this, xr, /* @__PURE__ */ z(ae(Ue.position))), S(this, _r, /* @__PURE__ */ z(ae(Ue.title))), S(this, kr, /* @__PURE__ */ z(ae(Ue.logoUrl))), S(this, Sr, /* @__PURE__ */ z(ae(Ue.placeholder))), S(this, Er, /* @__PURE__ */ z(ae(Ue.accentColor))), S(this, Cr, /* @__PURE__ */ z(ae(Ue.avatarEmoji))), S(this, Tr, /* @__PURE__ */ z(ae(Ue.companyName))), S(this, Ar, /* @__PURE__ */ z(ae(Ue.initialMessage))), S(this, Mr, /* @__PURE__ */ z(ae(Ue.quickQuestions))), S(this, qr, /* @__PURE__ */ z(ae(Ue.voiceInput))), S(this, Ir, /* @__PURE__ */ z("default"));
  }
  get clientId() {
    return g(c(this, br));
  }
  set clientId(t) {
    A(c(this, br), t, !0);
  }
  get theme() {
    return g(c(this, yr));
  }
  set theme(t) {
    A(c(this, yr), t, !0);
  }
  get position() {
    return g(c(this, xr));
  }
  set position(t) {
    A(c(this, xr), t, !0);
  }
  get title() {
    return g(c(this, _r));
  }
  set title(t) {
    A(c(this, _r), t, !0);
  }
  get logoUrl() {
    return g(c(this, kr));
  }
  set logoUrl(t) {
    A(c(this, kr), t, !0);
  }
  get placeholder() {
    return g(c(this, Sr));
  }
  set placeholder(t) {
    A(c(this, Sr), t, !0);
  }
  get accentColor() {
    return g(c(this, Er));
  }
  set accentColor(t) {
    A(c(this, Er), t, !0);
  }
  get avatarEmoji() {
    return g(c(this, Cr));
  }
  set avatarEmoji(t) {
    A(c(this, Cr), t, !0);
  }
  get companyName() {
    return g(c(this, Tr));
  }
  set companyName(t) {
    A(c(this, Tr), t, !0);
  }
  get initialMessage() {
    return g(c(this, Ar));
  }
  set initialMessage(t) {
    A(c(this, Ar), t, !0);
  }
  get quickQuestions() {
    return g(c(this, Mr));
  }
  set quickQuestions(t) {
    A(c(this, Mr), t, !0);
  }
  get voiceInput() {
    return g(c(this, qr));
  }
  set voiceInput(t) {
    A(c(this, qr), t, !0);
  }
  get titleSource() {
    return g(c(this, Ir));
  }
  set titleSource(t) {
    A(c(this, Ir), t, !0);
  }
  updateConfig(t, r = "default") {
    if (t.title !== void 0) {
      this.setTitle(t.title, r);
      const { title: n, ...i } = t;
      Object.assign(this, i);
    } else
      Object.assign(this, t);
  }
  /**
   * Set title with priority enforcement
   * Priority: user > backend > default
   */
  setTitle(t, r) {
    const n = ["user", "backend", "default"], i = n.indexOf(this.titleSource);
    n.indexOf(r) <= i && (this.title = t, this.titleSource = r);
  }
  /**
   * Set user-configured title (highest priority)
   */
  setUserTitle(t) {
    this.setTitle(t, "user");
  }
  /**
   * Set backend-provided title (medium priority)
   */
  setBackendTitle(t) {
    this.setTitle(t, "backend");
  }
  /**
   * Legacy method for backwards compatibility - now uses backend priority
   */
  updateTitle(t) {
    this.setBackendTitle(t);
  }
  /**
   * Set custom quick questions
   */
  setQuickQuestions(t) {
    this.quickQuestions = t;
  }
  /**
   * Set backend-provided initial message (only if not user-configured).
   * Respects priority: client attribute > backend message > default.
   */
  setBackendInitialMessage(t) {
    this.initialMessage === void 0 && (this.initialMessage = t);
  }
  loadFromAttributes(t) {
    const r = this.parseElementAttributes(t);
    this.updateConfig(r, "user"), this.applyTheme(t);
  }
  /**
   * Parse HTML element attributes into configuration object
   * Reuses unified configuration attribute mapping logic
   */
  parseElementAttributes(t) {
    const r = {}, n = t.getAttributeNames();
    for (const i of n) {
      const a = yl.attributeToProperty(i);
      if (!a) continue;
      const s = t.getAttribute(i);
      if (a === "initialMessage") {
        r.initialMessage = s === "" ? void 0 : s || void 0;
        continue;
      }
      if (s)
        switch (a) {
          case "clientId":
          case "title":
          case "logoUrl":
          case "placeholder":
          case "avatarEmoji":
            r[a] = s;
            break;
          case "accentColor":
            r.accentColor = ns(s, this.accentColor);
            break;
          case "theme":
            _l(s) && (r.theme = s);
            break;
          case "position":
            (s === "bottom-left" || s === "bottom-right") && (r.position = s);
            break;
          case "companyName":
            r.companyName = s, t.hasAttribute("title") || (r.title = `${s} Assistant`);
            break;
          case "quickQuestions":
            try {
              const o = JSON.parse(s);
              Array.isArray(o) && (r.quickQuestions = pi.validate(o, "ConfigStore"));
            } catch {
            }
            break;
          case "voiceInput":
            r.voiceInput = s === "true";
            break;
        }
    }
    return r;
  }
  get cssVariables() {
    return this.accentColor ? is(this.accentColor) : {};
  }
  applyTheme(t) {
    t.setAttribute("data-theme", this.theme);
    const r = this.cssVariables;
    for (const [n, i] of Object.entries(r))
      t.style.setProperty(n, i);
  }
}
br = new WeakMap(), yr = new WeakMap(), xr = new WeakMap(), _r = new WeakMap(), kr = new WeakMap(), Sr = new WeakMap(), Er = new WeakMap(), Cr = new WeakMap(), Tr = new WeakMap(), Ar = new WeakMap(), Mr = new WeakMap(), qr = new WeakMap(), Ir = new WeakMap();
function os() {
  return new ss();
}
const Le = new ss(), ls = "data:image/webp;base64,UklGRugJAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSFACAAABkEXbtik59777XleN2LZt27Zt27ZtW99tuzuF2LbtpKpGp3BivHNujIiYAPZ3d2OLGUu7p5aXUmc/AMCFdkJWtWzwQVcXLqdUZ+GjtzPIqSt84jAp8UWfsppLaemnrJUS6/spA5iUM9/72O2McmKdnB9ydmCS5h2vv3e1oyIrxjKdBjiZnklcDQOIFjLTogFiValFyU6Eyk4Jll6Q7ESI9EJlpwTLgxu+pJemBQDEGDUvwxc0KqQYig/fGmf+TJPJZIqP8LkP8MQ/LHavyfz5O4eUSUSFoWNcAqB0WnsmooDXMANiczWOzjjRDqhf9RHI1OWA3T1eoFLGAH7PIAVTzQQCwFYNUaJDQOLBRGj4CCCyJ5okl6iwGrG0ASqdpZAoW8iAGUgSHaMj0oAj81M6LifFUc5Jx8tcOJoAnfa8CFRV1CXElkNVVX2lHuYTGnKQEFd8SKjviJQ6qngGSD5WVDcZrwLRZ9PpZSqQPVgnmj9de4Q+kp2gy0fVySm6vL+VTkrv1C8/p2WXyEKXn074erpWKfpg1ZxUJZRiOhWTifKMEnphSlvrC9srOyUOm+2VtaVgOvbKnjNHcxcdjto5c+UwMt3XBzrtORnKRpTkxVHIIbsMj+i4nhKHYS8d/ioOvpSO2RwHq+6iwlmWITUeoCJQw8LaEvG6OkOrBdCwTeBh+e5TcC4Dw9zcge9BeYaat3iE7W51hr3ccVym4gx/qqUv8TyanIRRqBRdcQ3Hxbm5OCOSp2owaX2wvv2Xja6ahDNSuRCKjoXg7L//f54CVlA4IHIHAACwKACdASqAAIAAPlEkkEWjoiGTST0YOAUEoA1fIQfqvZTa57fyGW9PeP90OkinbzF+UP87/Q/yk+AH9V9mfmC/p5/hPzA9zP1a+YD+Wf13/Xf6L2M/2c9yPoAfrV1iXoMfwf+x+mH+2HwSftD+0/wFfrd/7+sAs5dANxsoF2Qp/XuKnjE8Gvwf1Gf6x/wvUPz4PRP7B/AP/Mf6v/0OuF+5Hsi/ryxHk0B48YBTRtdB5WCf3dKxN+Z3e0Bap21U4g0QNgmgt9PszIvWmrmvDr/zjzLxO1+KHiMxSwKbP/CmfQapmXy8GPwlWwZzWyDJKSzuSxG3oImZ+aAV5K6ukJTpOOPfUdUnNUrs2CTonYo1/mdtQnYigkahltolBX+gz3dswlpDn7EPz3ifxMbj6L/yfEgMvWzgisK1N1dy/5lC7Zwr0NTM81DtakR50uAAAP7+pTZc//8cSrMe16Db1wMrZOlPVcrZyaAcPVhS95237FTuuF4m977CEVAwBMUJwFRGDoEKQipeVQdPqKdnp9YwI89N2eTzoo27BX3l7acdt+NGQnnZqQnzMeC4MS7ryzaHFab9GApUauHd9b9i37aLi79SW9CeZWyZGfdtJaSaE1b467r48k/kEszB3I0cGm0JQq+Hlbn+SCl5MG63ApAqG8Lud8FVHMrY5xH0PC4ah5djicc1c/XvyZJAVH+KbeG19UFXrf8X1ffTOuOjvVCn8bFf8T5gUAZ5rOo4daVYTbhMt1efaL2SetLP+XRxxDPNYwYHbD7K5eOKdAFOQ+mG4MKDXvQJBAC50HrqnKo9O405Q8Z8O/+ZRXeFiV6vKdDVGdVUluUVIq3t7wryRVmKAwiDOc1qi9TnXHTUWfXCeCFNC7Y5EPmc7li11DywVw84gE+NnXo/p8YDJM4SBeFEznUonSd2j9ie/azILWu7JVZfb+zlEWKboli0MsIBUYOS3KQsZ7779L9ogSjLn4n49yfimFO1AYn3qOz+HlTle3rPzLols3XLqkvp5yFLLr31gT+lHXXiEAXgAFn2JWJepcnEq0CfPs9nhwmhMoh4Am5PzzVXbe1RK/RYnKIoEz5YEv3yEl7PEw3+g3+Nvdx7dXV+61BaRRFYdprsKFb2Q9og3it+vCd4r4npE3l0a6SuBklxIiRQ7McizSDzhUgm2joVcDjjjFjF3Rp+1asiMHqJ6Tlz46aRB+F/FvPJq24HNEM+vKuhmpOdKnC3EWm8UT334DI8ItBX/MMxgirhjjGH2XxvjVEGwOymA93sFadiIimsN+u6QrXwl12/vMeuYr33Tr8mJEdp6tRVYZFXxEfc41n0meSi2ibjmu0wBtu1iqjnRan5xKMGDonKLqcAFzGILwkdHc3/Yewg6OY4zVMpmIvq2FIVieitjQbY8LW9nsKes5pOGr7tQQ6MqWAVW2eBIPJl8PmShHRgYzrjD9eWeQ6uINH+sp1XeWhsy1c64ummq+LnJCaV7HoqnQKiRjS1LFyxFPyvzKOpb03K1Z/Fj8v8Z66/SwiLAt+EtdhfrgPWxb69TZSFv+srYe/kve4aU6WzJGW7qUid4BiKSiHlvbo3MJFq2c/5PYveMTFX8qUtyBRDX5pevb//fG/6xm2ymF0XRY4/lyUprmi0po9xoz5IzHz368qsmPl+g3lCG29YWnJGFX/HviGuKm5o1ZdOTiPu/V6G20ih+v8fMnUDhJ6T5D530RgLx8n6Ya4xMDvuVlf4/6tmAJne81CE+mV00oIXwEoPYBt8sEvGb6bkPBm+er+sYRy0WDSKdt7Jb/wxos7jYmqiHy96cp6mmRa7nARocgS+eOzmcRhceaUf00neRyBWf2pvNc/VOnUir2hvXD1I8sZ9WsZ2cko1O1qM9SQX5LmBk+VE6lDUfMB8NuaZrMFye30QJXYrRnMDhPHRQMYJeP39qXPPhTCbeK56GkFc/vBXz4/ByRaOYorLlSw62qs4CF+GguMponNWuIIOuxmMgkZXOg9KeKzHzK+QfzxtQDPnlI0vTocV6YvIQoqxevmEdQ+ZJ/tYfBkXGNEuH12Wyv/+Dmmj/vJ6o3vP7gPfWbMvDH445D3Nw/lCYSNTKJ7ZJxwVDNbcLSKYgGgNigtMh/erRSzs7AY7IJ5R2y/i0uN/YcWF+SdBga8mdvUVlPg8adxHMXRo6hcgg3SL97JJCLeOmQGgt0Pj9EFVKXA/FZH0lQ7WuU1WnnwhnBX97rNb+77R/HstinK6Vy4/ZE3F/r3s6qEPQsJoEqArQO1BLIKS6TucRxCwFIP/cUvW49Onm283s/qdn4YhPbidHpkFW1rd6nkG+MwD1qe9h80gBM0MJx0cR5e7G2dVtUNurZqIXpXx2jABNlADHjbqBYcAGR93bylmP89clRe0pLc78uD/r4yf8vygxwrqooTDCnFh045zBwvryQ7xk1M3D7sYJAHyU6H74HI4eL/iITAjvoT8f+6klN4/114TfGrAYuX+b89XZEdxQSqx+bsya/c9Udon6nBJcRIqCfYPh7JysWSPhAAAAAAAAAAA", Dl = ls, zl = ls;
var Ol = /* @__PURE__ */ W('<img alt="Chat" class="button-logo svelte-bkcus6"/>'), $l = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="svelte-bkcus6"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" fill="currentColor" class="svelte-bkcus6"></path></svg>'), Nl = /* @__PURE__ */ W('<span class="unread-indicator svelte-bkcus6"></span>'), jl = /* @__PURE__ */ W("<button><!> <!></button>");
const Rl = {
  hash: "svelte-bkcus6",
  code: `.floating-button.svelte-bkcus6 {width:64px;height:64px;border-radius:var(--widget-radius-full);background:transparent;
    /* Bot Gold ring border */border:3px solid var(--widget-accent);color:var(--widget-text);cursor:pointer;display:flex;align-items:center;justify-content:center;
    /* Enhancement 3: Static shadow only (glow moved to ::after) */box-shadow:var(--widget-shadow-lg);
    /* Spring-based transition */transition:transform 0.2s var(--widget-ease-spring),
                border-color 0.2s ease;position:relative;
    animation: messageFadeIn 0.3s var(--widget-ease-out-expo);padding:0;overflow:visible; /* Allow pseudo-elements to show */}

  /* Enhancement 1: Entrance attention pulse */.floating-button.svelte-bkcus6::before {content:'';position:absolute;inset:0;border-radius:inherit;border:2px solid var(--widget-accent);
    animation: svelte-bkcus6-entrancePulse 0.8s var(--widget-ease-out-expo) forwards;pointer-events:none;}

  @keyframes svelte-bkcus6-entrancePulse {
    0% {
      transform: scale(1);
      opacity: 0.6;
    }
    100% {
      transform: scale(1.8);
      opacity: 0;
    }
  }

  /* Enhancement 3: Gold glow as pseudo-element for GPU-accelerated transitions */.floating-button.svelte-bkcus6::after {content:'';position:absolute;inset:-4px;border-radius:inherit;background:transparent;box-shadow:0 0 20px rgba(var(--widget-accent-rgb), 0.5);opacity:0.5;transition:opacity 0.2s var(--widget-ease-spring);pointer-events:none;z-index:-1;}.floating-button.svelte-bkcus6:hover::after {opacity:1;}.floating-button.svelte-bkcus6:hover {transform:translateY(-3px);border-color:var(--widget-accent-light);}.floating-button.svelte-bkcus6:active {transform:translateY(-1px) scale(0.97);transition-duration:0.1s;}

  /* Focus-visible for accessibility.
     Note: ring and glow use the integrator's accent-color; very dark accents
     reduce contrast against dark host pages — see "Choosing an accent color"
     in docs/integration-guide.md and README.md. */.floating-button.svelte-bkcus6:focus-visible {outline:2px solid var(--widget-accent);outline-offset:3px;}.floating-button.svelte-bkcus6:focus-visible::after {opacity:1;box-shadow:0 0 0 4px rgba(var(--widget-accent-rgb), 0.25),
                0 0 20px rgba(var(--widget-accent-rgb), 0.5);}.floating-button.open.svelte-bkcus6 {
    /* When open, use blue border to match header */background:var(--widget-primary);border-color:var(--widget-primary);}.floating-button.open.svelte-bkcus6::after {box-shadow:0 0 20px rgba(var(--widget-primary-rgb), 0.5);}.floating-button.svelte-bkcus6 svg:where(.svelte-bkcus6) {width:24px;height:24px;transition:transform 0.25s var(--widget-ease-spring);position:relative;z-index:1;
    /* Subtle drop shadow on icon */filter:drop-shadow(0 1px 2px rgba(0, 0, 0, 0.15));}.floating-button.svelte-bkcus6 .button-logo:where(.svelte-bkcus6) {
    /* Logo fills most of the button */width:100%;height:100%;border-radius:var(--widget-radius-full);object-fit:cover;transition:transform 0.25s var(--widget-ease-spring);position:relative;z-index:1;}.floating-button.open.svelte-bkcus6 svg:where(.svelte-bkcus6) {transform:rotate(90deg);}.unread-indicator.svelte-bkcus6 {position:absolute;top:-2px;right:-2px;width:16px;height:16px;background:var(--widget-accent);border-radius:var(--widget-radius-full);border:2px solid var(--widget-background);
    /* Bot Gold glow effect */box-shadow:0 0 8px rgba(var(--widget-accent-rgb), 0.5);
    animation: svelte-bkcus6-unreadPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;z-index:2;}

  @keyframes svelte-bkcus6-unreadPulse {
    0%, 100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.7;
      transform: scale(1.05);
    }
  }

  /* Mobile: Fixed positioning for floating button */
  /* Enhancement 4: Reduced from 60px to 56px */
  @media (max-width: 767px) {.floating-button.svelte-bkcus6 {width:56px;height:56px;position:fixed;bottom:20px;right:20px;z-index:var(--widget-z-fixed);}.floating-button.svelte-bkcus6 svg:where(.svelte-bkcus6) {width:24px;height:24px;}.floating-button.svelte-bkcus6 .button-logo:where(.svelte-bkcus6) {width:100%;height:100%;}
  }

  /* Accessibility: Respect reduced motion preference */
  @media (prefers-reduced-motion: reduce) {.floating-button.svelte-bkcus6::before {
      animation: none;}.floating-button.svelte-bkcus6::after {transition:none;opacity:0.7;}.floating-button.svelte-bkcus6 {
      animation: none;}
  }`
};
function ds(e, t) {
  Pe(t, !0), Xe(e, Rl);
  let r = I(t, "onclick", 7), n = I(t, "ui", 7, Ct), i = I(t, "buttonRef", 15, null);
  const a = /* @__PURE__ */ te(() => n().isOpen), s = /* @__PURE__ */ te(() => n().hasUnreadMessages);
  function o() {
    var u;
    (u = r()) == null || u();
  }
  var l = {
    get onclick() {
      return r();
    },
    set onclick(u) {
      r(u), M();
    },
    get ui() {
      return n();
    },
    set ui(u = Ct) {
      n(u), M();
    },
    get buttonRef() {
      return i();
    },
    set buttonRef(u = null) {
      i(u), M();
    }
  }, d = jl();
  let f;
  d.__click = o;
  var h = F(d);
  {
    var v = (u) => {
      var w = Ol();
      J(() => re(w, "src", Dl)), O(u, w);
    }, m = (u) => {
      var w = $l();
      O(u, w);
    };
    Q(h, (u) => {
      g(a) ? u(m, !1) : u(v);
    });
  }
  var x = V(h, 2);
  {
    var _ = (u) => {
      var w = Nl();
      O(u, w);
    };
    Q(x, (u) => {
      g(s) && !g(a) && u(_);
    });
  }
  return P(d), ln(d, (u) => i(u), () => i()), J(() => {
    f = Zt(d, 1, "floating-button svelte-bkcus6", null, f, { open: g(a) }), re(d, "aria-label", g(a) ? "Close chat" : "Open chat");
  }), O(e, d), Fe(l);
}
Mt(["click"]);
Ve(ds, { onclick: {}, ui: {}, buttonRef: {} }, [], [], !0);
const Ll = 0.2, Pl = 0.1;
function Ui(e, t) {
  return e + t * Ll;
}
function Fl(e) {
  return Math.max(0, e - Pl);
}
var Bl = /* @__PURE__ */ W('<button class="question-chip svelte-otpvm8" type="button"> </button>'), Ul = /* @__PURE__ */ W('<div class="chip-scroll svelte-otpvm8"></div>'), Hl = /* @__PURE__ */ W('<button class="question-chip svelte-otpvm8" type="button"> </button>'), Wl = /* @__PURE__ */ W('<div role="group" aria-label="Suggested questions" part="quick-questions"><div class="section-label svelte-otpvm8">Suggested questions</div> <!></div>');
const Gl = {
  hash: "svelte-otpvm8",
  code: `.quick-questions.svelte-otpvm8 {display:flex;flex-direction:column;align-items:center;align-self:center;gap:10px;padding:var(--widget-space-xs) 0;width:100%;max-width:280px;}

  /* Compact: small chips in a horizontal scrolling row, no visible label.
     Used under the resting bar so suggestions stay unobtrusive.
     The outer .quick-questions.compact is now a non-scrolling WRAPPER that owns
     ONLY the right-edge fade mask; the inner .chip-scroll owns overflow + focus
     so a focused chip's :focus-visible ring is never clipped by the mask
     (WCAG 2.4.11). */.quick-questions.compact.svelte-otpvm8 {flex-flow:row nowrap;justify-content:flex-start;gap:0;width:100%;max-width:100%;min-width:0; /* flex fix: respect the bar width so the inner row clips+scrolls
                     instead of growing to content width and escaping the bar */padding:0;
    /* Fade the right edge so the overflow reads as "scroll for more", not "cut".
       Mask is on the wrapper (not the scroller) so focus rings stay visible. */-webkit-mask-image:linear-gradient(to right, #000 calc(100% - 22px), transparent);mask-image:linear-gradient(to right, #000 calc(100% - 22px), transparent);}

  /* Inner scroll row: the actual horizontal scroller (and focus host). Because
     :focus-visible outlines render on the chips inside THIS element — which is
     not masked — a Tab-focused chip's ring is fully visible. Native scroll also
     brings a keyboard-focused chip into view past the fade. */.chip-scroll.svelte-otpvm8 {display:flex;flex-flow:row nowrap;align-items:center;justify-content:flex-start; /* first chip flush-left, fully visible */gap:6px;width:100%;min-width:0;overflow-x:auto;scrollbar-width:none; /* Firefox */
    /* Padding keeps a focused chip's 2px outline (offset 2px) from being clipped
       by the scroll container's own edge. */padding:4px 0;}.chip-scroll.svelte-otpvm8::-webkit-scrollbar {display:none; /* WebKit — keep the row clean */}.quick-questions.compact.svelte-otpvm8 .section-label:where(.svelte-otpvm8) {display:none;}.quick-questions.compact.svelte-otpvm8 .question-chip:where(.svelte-otpvm8) {flex:0 0 auto; /* keep natural width + readable; scroll instead of shrink */min-height:30px;padding:3px 10px;font-size:0.7rem;
    /* Frosted glass: a translucent tint over a strong blur — frosted, NOT opaque.
       The 85% frost keeps the chip label (--widget-primary #1e5ba8, L=0.106)
       above WCAG AA 4.5:1 against ANY backdrop: even a pure-black worst case the
       frost composites to L≈0.69 → 4.76:1; over mid/light backdrops it clears
       comfortably (~5.5:1+). 60% was the prior value and failed (2.36:1 over a
       dark backdrop). The blur stays so soft colour/light still reads through
       (glass), while background TEXT is obscured so the label reads cleanly.
       Theme-aware via --widget-background (dark in dark theme — see dark block). */background:color-mix(in srgb, var(--widget-background) calc(clamp(0, var(--widget-bar-rest-opacity, 0.85), 1) * 100%), transparent);-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);}

  /* Restore the fill-on-hover (the compact bg rule above would otherwise win). */.quick-questions.compact.svelte-otpvm8 .question-chip:where(.svelte-otpvm8):hover:not(:disabled) {background:var(--widget-primary);}.section-label.svelte-otpvm8 {font-size:var(--widget-font-size-xs);color:var(--widget-text-muted);margin-bottom:var(--widget-space-xs);
    /* animation-delay is set inline, driven by animationDelayBase, so the
       label stays in sync with the chips in both bar and in-window modes. */
    animation: svelte-otpvm8-fadeInUp 0.3s var(--widget-ease-out-expo) backwards;}.question-chip.svelte-otpvm8 {min-height:44px;padding:var(--widget-space-sm) var(--widget-space-lg);border:1.5px solid var(--widget-primary);border-radius:var(--widget-radius-full);background:transparent;color:var(--widget-primary);cursor:pointer;transition:background var(--widget-transition),
                color var(--widget-transition),
                transform var(--widget-transition),
                box-shadow var(--widget-transition);font-family:var(--widget-font-family);font-size:0.875rem;font-weight:var(--widget-font-weight-medium);text-align:center;
    animation: svelte-otpvm8-fadeInUp 0.3s var(--widget-ease-out-expo) backwards;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}

  @keyframes svelte-otpvm8-fadeInUp {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {.section-label.svelte-otpvm8 {
      animation: none !important;}.question-chip.svelte-otpvm8 {
      animation: none !important;}
  }.question-chip.svelte-otpvm8:hover {background:var(--widget-primary);color:var(--widget-text-inverse);transform:translateY(-1px);box-shadow:var(--widget-shadow-md);}.question-chip.svelte-otpvm8:active {transform:translateY(0) scale(0.98);}.question-chip.svelte-otpvm8:focus-visible {outline:2px solid var(--widget-primary);outline-offset:2px;box-shadow:var(--widget-shadow-focus);}.question-chip.svelte-otpvm8:disabled {opacity:0.7;cursor:not-allowed;border:1.5px solid var(--widget-text-muted);color:var(--widget-text-secondary);pointer-events:none;}.question-chip.svelte-otpvm8:disabled:hover,
  .question-chip.svelte-otpvm8:disabled:active {background:transparent;color:var(--widget-text-secondary);transform:none;box-shadow:none;}[data-theme="dark"] .question-chip.svelte-otpvm8:disabled {border:1.5px solid var(--widget-text-muted);color:var(--widget-text-muted);}[data-theme="dark"] .question-chip.svelte-otpvm8 {border-color:var(--widget-primary-light);color:var(--widget-primary-light);}[data-theme="dark"] .question-chip.svelte-otpvm8:hover {background:var(--widget-primary-light);color:var(--widget-text-inverse);}

  /* Dark compact chip: --widget-background resolves dark, so the 85% frost is a
     DARK frost. color-mix(in srgb, var(--widget-primary-light) 55%, white) lifts
     the chip label to a lighter tint that follows the accent color when set.
     Derivation: dark frost composite = 0.85·#0a0e14 + 0.15·black ≈ #090c11
     (L≈0.002); inside the Shadow DOM --widget-primary-light comes from
     DARK_THEME.primaryLight = #fbbf24 (bright gold, themes.ts:72) — NOT #3b82f6.
     color-mix result for default dark primary-light: 0.55·#fbbf24 + 0.45·white
     ≈ #fdd07f (light amber, L≈0.731) → contrast vs dark frost ≈ 15:1 (well above
     AA 4.5:1). With accent-color set, --widget-primary-light re-derives from the
     accent's light variant via adjustColor(accent, +20); the worst-case #222222
     accent still produces ≥7:1 contrast. Resting bar in light theme keeps the
     #1e5ba8 label (the light-frost path). */[data-theme="dark"] .quick-questions.compact.svelte-otpvm8 .question-chip:where(.svelte-otpvm8) {color:color-mix(in srgb, var(--widget-primary-light) 55%, white);border-color:color-mix(in srgb, var(--widget-primary-light) 55%, white);}[data-theme="dark"] .quick-questions.compact.svelte-otpvm8 .question-chip:where(.svelte-otpvm8):hover:not(:disabled) {color:var(--widget-text-inverse);}`
};
function mi(e, t) {
  Pe(t, !0), Xe(e, Gl);
  const r = [
    "What's Leo's professional background?",
    "What technologies does Leo work with?",
    "How can I get in touch with Leo?"
  ];
  let n = I(t, "questions", 7, r), i = I(t, "onsend", 7), a = I(t, "disabled", 7, !1), s = I(t, "animationDelayBase", 7, 2.8), o = I(t, "compact", 7, !1);
  function l(u) {
    var w;
    a() || (w = i()) == null || w(u);
  }
  var d = {
    get questions() {
      return n();
    },
    set questions(u = r) {
      n(u), M();
    },
    get onsend() {
      return i();
    },
    set onsend(u) {
      i(u), M();
    },
    get disabled() {
      return a();
    },
    set disabled(u = !1) {
      a(u), M();
    },
    get animationDelayBase() {
      return s();
    },
    set animationDelayBase(u = 2.8) {
      s(u), M();
    },
    get compact() {
      return o();
    },
    set compact(u = !1) {
      o(u), M();
    }
  }, f = Wl();
  let h;
  var v = F(f), m = V(v, 2);
  {
    var x = (u) => {
      var w = Ul();
      ti(w, 22, n, (D) => D, (D, p, b) => {
        var C = Bl();
        C.__click = () => l(p);
        var q = F(C, !0);
        P(C), J(
          ($) => {
            C.disabled = a(), re(C, "title", p), vn(C, `animation-delay: ${$ ?? ""}s`), re(C, "aria-disabled", a() ? "true" : "false"), Ge(q, p);
          },
          [() => Ui(s(), g(b))]
        ), O(D, C);
      }), P(w), O(u, w);
    }, _ = (u) => {
      var w = jr(), D = Et(w);
      ti(D, 18, n, (p) => p, (p, b, C) => {
        var q = Hl();
        q.__click = () => l(b);
        var $ = F(q, !0);
        P(q), J(
          (U) => {
            q.disabled = a(), re(q, "title", b), vn(q, `animation-delay: ${U ?? ""}s`), re(q, "aria-disabled", a() ? "true" : "false"), Ge($, b);
          },
          [() => Ui(s(), g(C))]
        ), O(p, q);
      }), O(u, w);
    };
    Q(m, (u) => {
      o() ? u(x) : u(_, !1);
    });
  }
  return P(f), J(
    (u) => {
      h = Zt(f, 1, "quick-questions svelte-otpvm8", null, h, { compact: o() }), vn(v, `animation-delay: ${u ?? ""}s`);
    },
    [() => Fl(s())]
  ), O(e, f), Fe(d);
}
Mt(["click"]);
Ve(
  mi,
  {
    questions: {},
    onsend: {},
    disabled: {},
    animationDelayBase: {},
    compact: {}
  },
  [],
  [],
  !0
);
function Yl(e) {
  var r;
  const t = e.getValue().trim();
  return t ? (e.setValue(""), (r = e.onsubmit) == null || r.call(e, t), !0) : !1;
}
function Ql(e, t) {
  return e === "Enter" && !t;
}
function cs(e) {
  return typeof e == "string" && e.trim().toLowerCase() === "collapsed" ? "collapsed" : "visible";
}
var Xl = /* @__PURE__ */ zn('<svg class="bar-glow widget-glow-ring svelte-6j7vcd" aria-hidden="true"><rect x="0" y="0" width="100%" height="100%" rx="24" ry="24" pathLength="100"></rect></svg>'), Vl = /* @__PURE__ */ W('<div class="resting-chips svelte-6j7vcd"><div class="resting-chips-inner svelte-6j7vcd"><!></div></div>'), Kl = /* @__PURE__ */ W('<div part="resting-bar-wrapper"><!> <div class="resting-bar svelte-6j7vcd" role="search" aria-label="Chat with assistant" part="resting-bar"><input type="text" class="resting-input svelte-6j7vcd" placeholder="Ask a question…" aria-label="Ask a question" part="resting-input"/> <button class="resting-send svelte-6j7vcd" part="resting-send" aria-label="Send message"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></button></div> <!></div>');
const Zl = {
  hash: "svelte-6j7vcd",
  code: `
  /*
   * Resting bar: fixed, bottom-center, slim footprint. Always centered
   * regardless of the \`position\` attribute (which only seeds the open
   * animation's target corner).
   */.resting-bar-wrapper.svelte-6j7vcd {position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:var(--widget-z-base, 9000);display:flex;flex-direction:column;align-items:center;gap:var(--widget-space, 12px);

    /* Match the desktop chat window width so the pill's footprint lines up with
       the window's, letting the window unfold upward out of it. Read from the
       integrator-tunable --widget-bar-width token; the chat window reads the
       SAME token (ChatWidget.svelte) so the bar→window morph stays aligned. The
       100vw clamp keeps the bar on-screen on narrow viewports and MUST use the
       same inset as the window's clamp (ChatWidget.svelte: \`2 * --widget-space-lg\`)
       so the two resolve to identical widths even when the clamp binds — else a
       large --widget-bar-width desyncs the morph. */width:min(var(--widget-bar-width, 400px), calc(100vw - 2 * var(--widget-space-lg)));font-family:var(--widget-font-family);}

  /* The chip-row wrappers must span the bar width (not shrink-to-fit) so the
     compact QuickQuestions row clips + horizontally scrolls WITHIN the bar
     instead of escaping its edges. As centered column-flex items these divs
     would otherwise size to content; width:100% pins them to the bar, and
     min-width:0 lets the inner row's scroll-clip work. Applies in both rest-chips
     modes. */.resting-chips.svelte-6j7vcd,
  .resting-chips-inner.svelte-6j7vcd {width:100%;min-width:0;}

  /*
   * Collapsed chips (rest-chips="collapsed"): hide the chip row at rest and
   * reveal it on focus via pure CSS :focus-within (zero $state). The pill is the
   * last flex child and stays put; the chips animate to ZERO intrinsic height
   * when collapsed (grid-template-rows:0fr on the grid wrapper + collapsed gap),
   * so the row grows UPWARD on reveal to the content's natural height — no magic
   * max-height cap, no clip at any zoom. visibility:hidden at rest removes the
   * chip buttons from BOTH the a11y tree and the tab order, so screen-reader and
   * keyboard users skip them entirely until focus enters the bar (the input/send
   * pill precedes .resting-chips in DOM, so :focus-within flips visibility:visible
   * before a Tab can reach a chip). visibility is sequenced after the fade so the
   * chips fade out THEN go inert; on reveal it flips instantly.
   * Note: interpolating grid-template-rows (0fr↔1fr) needs Chrome 107+/FF 66+/
   * Safari 16+. On older engines the reveal degrades gracefully to an instant
   * height change (still fully functional; only the grow animation is lost).
   */.resting-bar-wrapper.chips-collapsed.svelte-6j7vcd {gap:0; /* collapse the column gap so no reserved sliver shows at rest */}.chips-collapsed.svelte-6j7vcd .resting-chips:where(.svelte-6j7vcd) {display:grid;grid-template-rows:0fr;opacity:0;visibility:hidden;pointer-events:none;transition:opacity 200ms var(--widget-ease-out-expo),
                grid-template-rows 200ms var(--widget-ease-out-expo),
                visibility 0s linear 200ms; /* flip to hidden AFTER the fade */}

  /* The immediate grid child must clip its own overflow and be able to shrink to
     0fr — min-height:0 lets the grid track collapse fully. */.chips-collapsed.svelte-6j7vcd .resting-chips-inner:where(.svelte-6j7vcd) {overflow:hidden;min-height:0;}

  /* Reveal on focus anywhere in the bar (input focus, or a chip itself). */.resting-bar-wrapper.chips-collapsed.svelte-6j7vcd:focus-within {gap:var(--widget-space, 12px);}.chips-collapsed.svelte-6j7vcd:focus-within .resting-chips:where(.svelte-6j7vcd) {grid-template-rows:1fr; /* animate to the chip strip's intrinsic height */opacity:1;visibility:visible; /* instant — no delay — so chips are focusable on reveal */pointer-events:auto;transition:opacity 200ms var(--widget-ease-out-expo),
                grid-template-rows 200ms var(--widget-ease-out-expo),
                visibility 0s linear 0s;}

  /* Mobile: near-full width with side margins */
  @media (max-width: 480px) {.resting-bar-wrapper.svelte-6j7vcd {width:calc(100vw - 2rem);bottom:16px;}
  }

  /*
   * Transition A Phase 1 (desktop only): slide the centered pill toward the
   * target corner while fading out, masking the swap to the scaling window.
   * The resting transform is translateX(-50%); the keyframe preserves that
   * offset and adds the corner shift. Mobile keeps the bar centered (the
   * window is a full-screen takeover, so Phase 1 is skipped).
   */
  @media (min-width: 768px) {.resting-bar-wrapper.translating.svelte-6j7vcd {
      animation: svelte-6j7vcd-barToCornerRight 450ms cubic-bezier(0.4, 0, 0.2, 1) forwards;}.resting-bar-wrapper.translating[data-position="bottom-left"].svelte-6j7vcd {
      animation-name: svelte-6j7vcd-barToCornerLeft;}

    /*
     * Glide the centered pill so its RIGHT edge lands exactly on the chat
     * window's right edge (viewport_right − --widget-space-lg). The resting
     * transform is translateX(-50%) off a left:50% base, so the target delta
     * subtracts the FULL element width (100%) — subtracting half (50%) is what
     * overshot the right edge ~width/2 off-screen. The pill stays fully OPAQUE
     * through the glide: when it lands, the window unmounts the bar and unfolds
     * upward from the same footprint (see ChatWidget barExpandUp), so fading the
     * pill here would read as "disappears then pops" instead of a morph.
     */
    @keyframes svelte-6j7vcd-barToCornerRight {
      from {
        transform: translateX(-50%);
      }
      to {
        transform: translateX(calc(50vw - var(--widget-space-lg, 16px) - 100%));
      }
    }

    /* Mirror: left edge lands on the window's left edge (--widget-space-lg). */
    @keyframes svelte-6j7vcd-barToCornerLeft {
      from {
        transform: translateX(-50%);
      }
      to {
        transform: translateX(calc(var(--widget-space-lg, 16px) - 50vw));
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {.resting-bar-wrapper.translating.svelte-6j7vcd {
      animation: none !important;opacity:0;}

    /* No collapse/reveal easing for vestibular-sensitive users — the grid/opacity
       reveal snaps instantly. The chips still toggle on focus; only the motion is
       removed. visibility flips with 0s delay too (no lingering 200ms that would
       leave a flash of inert-but-visible chips). */.chips-collapsed.svelte-6j7vcd .resting-chips:where(.svelte-6j7vcd),
    .chips-collapsed.svelte-6j7vcd:focus-within .resting-chips:where(.svelte-6j7vcd) {transition:visibility 0s !important;}
  }

  /* Comet overlays the pill: absolutely positioned (out of flex flow via
     .widget-glow-ring), width:100%/height:48px match the 48px pill; chips sit
     below in normal flow. The rect's rx/ry="24" attributes = half the pill
     height, giving a true capsule. */.bar-glow.svelte-6j7vcd {top:0;left:0;width:100%;height:48px;}.resting-bar.svelte-6j7vcd {display:flex;align-items:center;gap:0;

    /* iOS-style frosted glass — UNIFIED with the compact quick-question chips
       (QuickQuestions.svelte): same 85% color-mix frost + blur so bar and chips
       render as one consistent frosted surface in light AND dark themes. 85%
       (was --widget-glass ~0.98) keeps the surface translucent/frosted while
       guaranteeing the bar's input text (--widget-text #0f172a) and placeholder
       (--widget-text-secondary) clear WCAG AA over any backdrop: input ≥12.6:1,
       placeholder ≥5.35:1 even over the worst-case dark backdrop. Theme-aware
       via --widget-background (dark in dark theme → dark frost). */
    /* Frost ratio is integrator-tunable via --widget-bar-rest-opacity (default
       0.85). Lower = more transparent until engaged. The ratio composites
       against the theme-aware --widget-background, so it stays dark-theme-aware
       without recoloring the shared surface. */background:color-mix(in srgb, var(--widget-background) calc(clamp(0, var(--widget-bar-rest-opacity, 0.85), 1) * 100%), transparent);-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);border:1px solid var(--widget-border-light);border-radius:var(--widget-radius-full); /* Fully rounded pill */box-shadow:var(--widget-shadow-bar, 0 8px 32px rgba(0, 0, 0, 0.12)); /* literal fallback for non-Shadow-DOM (app.css) context */overflow:hidden;width:100%;height:48px;transition:background var(--widget-transition);}

  /* Lift the frost to fully opaque once the visitor engages (hover or focus) so
     the input reads at maximum contrast while typing. At rest it honors the
     tunable --widget-bar-rest-opacity. */.resting-bar-wrapper.svelte-6j7vcd:hover .resting-bar:where(.svelte-6j7vcd),
  .resting-bar-wrapper.svelte-6j7vcd:focus-within .resting-bar:where(.svelte-6j7vcd) {background:var(--widget-background);}.resting-input.svelte-6j7vcd {flex:1;min-width:0;height:100%;padding:0 1rem 0 1.25rem;border:none;background:transparent;outline:none;font-size:0.9375rem;
    /* --widget-text-primary is not a defined token; use --widget-text (the
       canonical high-contrast body color, #0f172a light / #f8fafc dark) so the
       typed text contrast over the 85% frost is guaranteed, not inherited. */color:var(--widget-text);font-family:var(--widget-font-family);caret-color:var(--widget-primary);}.resting-input.svelte-6j7vcd::placeholder {color:var(--widget-text-secondary, #718096);}.resting-send.svelte-6j7vcd {flex-shrink:0;
    /* WCAG 2.5.5: 44x44 minimum touch target. margin 2px keeps the 48px pill. */width:44px;height:44px;margin:2px;border:none;border-radius:var(--widget-radius-full);background:var(--widget-primary);color:var(--widget-text-inverse, #fff);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background var(--widget-transition), opacity var(--widget-transition);}.resting-send.svelte-6j7vcd:hover:not(:disabled) {background:var(--widget-primary-hover);}.resting-send.svelte-6j7vcd:disabled {opacity:0.4;cursor:default;}.resting-send.svelte-6j7vcd:focus-visible {outline:2px solid var(--widget-primary);outline-offset:2px;}

  /* Dark theme adjustments */[data-theme="dark"] .resting-bar.svelte-6j7vcd {
    /* --widget-background resolves dark here, so the same 85% color-mix frost
       (inherited from .resting-bar above) produces a dark frost — matching the
       compact chips. Keep the blur; just firm up the border for contrast. */border-color:var(--widget-border);}`
};
function us(e, t) {
  Pe(t, !0), Xe(e, Zl);
  let r = I(t, "config", 7, Le), n = I(t, "position", 7, "bottom-right"), i = I(t, "onsubmit", 7), a = I(t, "onchip", 7), s = I(t, "translating", 7, !1), o = I(t, "onanimationend", 7), l = I(t, "restChips", 7, "visible"), d = I(t, "attentionGlow", 7, "off");
  const f = /* @__PURE__ */ te(() => cs(l()));
  let h = /* @__PURE__ */ z("");
  function v() {
    Yl({
      getValue: () => g(h),
      setValue: (k) => {
        A(h, k, !0);
      },
      onsubmit: i()
    });
  }
  function m(k) {
    Ql(k.key, k.shiftKey) && (k.preventDefault(), v());
  }
  const x = /* @__PURE__ */ te(() => {
    var k;
    return (k = r()) == null ? void 0 : k.quickQuestions;
  });
  var _ = {
    get config() {
      return r();
    },
    set config(k = Le) {
      r(k), M();
    },
    get position() {
      return n();
    },
    set position(k = "bottom-right") {
      n(k), M();
    },
    get onsubmit() {
      return i();
    },
    set onsubmit(k) {
      i(k), M();
    },
    get onchip() {
      return a();
    },
    set onchip(k) {
      a(k), M();
    },
    get translating() {
      return s();
    },
    set translating(k = !1) {
      s(k), M();
    },
    get onanimationend() {
      return o();
    },
    set onanimationend(k) {
      o(k), M();
    },
    get restChips() {
      return l();
    },
    set restChips(k = "visible") {
      l(k), M();
    },
    get attentionGlow() {
      return d();
    },
    set attentionGlow(k = "off") {
      d(k), M();
    }
  }, u = Kl();
  let w;
  var D = F(u);
  {
    var p = (k) => {
      var y = Xl();
      O(k, y);
    };
    Q(D, (k) => {
      d() === "brand" && k(p);
    });
  }
  var b = V(D, 2), C = F(b);
  sl(C), C.__keydown = m;
  var q = V(C, 2);
  q.__click = v, P(b);
  var $ = V(b, 2);
  {
    var U = (k) => {
      var y = Vl(), R = F(y), G = F(R);
      mi(G, {
        get questions() {
          return g(x);
        },
        get onsend() {
          return a();
        },
        animationDelayBase: 0.3,
        compact: !0
      }), P(R), P(y), O(k, y);
    };
    Q($, (k) => {
      g(x) && g(x).length > 0 && k(U);
    });
  }
  return P(u), J(
    (k) => {
      w = Zt(u, 1, "resting-bar-wrapper svelte-6j7vcd", null, w, {
        translating: s(),
        "chips-collapsed": g(f) === "collapsed"
      }), re(u, "data-position", n()), q.disabled = k;
    },
    [() => !g(h).trim()]
  ), Ya("animationend", u, function(...k) {
    var y;
    (y = o()) == null || y.apply(this, k);
  }), Va(C, () => g(h), (k) => A(h, k)), O(e, u), Fe(_);
}
Mt(["keydown", "click"]);
Ve(
  us,
  {
    config: {},
    position: {},
    onsubmit: {},
    onchip: {},
    translating: {},
    onanimationend: {},
    restChips: {},
    attentionGlow: {}
  },
  [],
  [],
  !0
);
function Jl() {
  try {
    const e = "__storage_test__";
    return localStorage.setItem(e, e), localStorage.removeItem(e), !0;
  } catch {
    return !1;
  }
}
Jl();
var ee = /* @__PURE__ */ ((e) => (e.DISCONNECTED = "disconnected", e.CONNECTING = "connecting", e.CONNECTED = "connected", e.ERROR = "error", e))(ee || {});
function ed(e) {
  return e === "connected" || e === "connecting";
}
var td = /* @__PURE__ */ W('<button class="close-button svelte-g5m62x" aria-label="Close chat" type="button"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true" class="svelte-g5m62x"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" fill="currentColor" class="svelte-g5m62x"></path></svg></button>'), rd = /* @__PURE__ */ W('<header class="chat-header svelte-g5m62x"><div class="header-content svelte-g5m62x"><div role="status"></div> <h2 class="header-title svelte-g5m62x"> </h2></div> <!></header>');
const nd = {
  hash: "svelte-g5m62x",
  code: `.chat-header.svelte-g5m62x {display:flex;align-items:center;justify-content:space-between;padding:var(--widget-space-sm) var(--widget-space-md);background:var(--widget-surface-elevated);color:var(--widget-text);border-radius:var(--widget-radius-xl) var(--widget-radius-xl) 0 0;border-bottom:1px solid var(--widget-border);position:relative;box-shadow:var(--widget-shadow-sm);min-height:48px;gap:var(--widget-space-md);}

  /* Subtle gradient overlay for premium feel */.chat-header.svelte-g5m62x::before {content:'';position:absolute;inset:0;background:linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 100%);border-radius:inherit;pointer-events:none;}.header-content.svelte-g5m62x {display:flex;align-items:center;gap:var(--widget-space-sm); /* 8px between dot and title */flex:1;min-width:0;position:relative;z-index:1;}.header-title.svelte-g5m62x {margin:0;font-size:var(--widget-font-size-lg);font-weight:var(--widget-font-weight-semibold);color:var(--widget-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0; /* Critical for ellipsis */}

  /* Status dot - positioned BEFORE title for Material Design compliance */.status-dot.svelte-g5m62x {width:7px;height:7px;border-radius:50%;background:var(--status-color);flex-shrink:0;transition:background-color 0.3s ease;cursor:help;}

  /* Animations */
  @keyframes svelte-g5m62x-pulse-slow {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.6; transform: scale(0.85); }
  }

  @keyframes svelte-g5m62x-blink-slow {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }.status-dot.pulse-slow.svelte-g5m62x { animation: svelte-g5m62x-pulse-slow 1.5s ease-in-out infinite;}.status-dot.blink-slow.svelte-g5m62x { animation: svelte-g5m62x-blink-slow 1.5s ease-in-out infinite;}.close-button.svelte-g5m62x {background:var(--widget-surface);border:1px solid var(--widget-border);color:var(--widget-text-secondary);cursor:pointer;padding:var(--widget-space-xs);display:flex;align-items:center;justify-content:center;border-radius:var(--widget-radius-md);transition:transform 0.15s var(--widget-ease-spring),
                background 0.15s ease,
                color 0.15s ease;box-shadow:var(--widget-shadow-sm);flex-shrink:0;position:relative;z-index:1;}.close-button.svelte-g5m62x:hover {background:var(--widget-surface-hover);color:var(--widget-text);transform:scale(1.08);}.close-button.svelte-g5m62x:active {transform:scale(0.95);transition-duration:0.1s;}.close-button.svelte-g5m62x:focus-visible {outline:2px solid var(--widget-primary);outline-offset:2px;}.close-button.svelte-g5m62x svg:where(.svelte-g5m62x) {width:16px;height:16px;transition:transform 0.15s var(--widget-ease-spring);}.close-button.svelte-g5m62x:hover svg:where(.svelte-g5m62x) {transform:rotate(90deg);}

  /* Mobile: 44x44px touch targets */
  @media (max-width: 767px) {.chat-header.svelte-g5m62x {border-radius:0;min-height:56px;}.close-button.svelte-g5m62x {min-width:44px;min-height:44px;padding:var(--widget-space-sm);}.close-button.svelte-g5m62x svg:where(.svelte-g5m62x) {width:20px;height:20px;}
  }

  /* Very narrow screens */
  @media (max-width: 374px) {.header-title.svelte-g5m62x {font-size:var(--widget-font-size-base);}
  }

  /* Landscape: Compact */
  @media (max-width: 767px) and (orientation: landscape) {.chat-header.svelte-g5m62x {min-height:48px;}
  }

  /* Respect reduced motion */
  @media (prefers-reduced-motion: reduce) {.status-dot.pulse-slow.svelte-g5m62x,
    .status-dot.blink-slow.svelte-g5m62x {
      animation: none;}.status-dot.svelte-g5m62x {transition:none;}
  }

  /* Dark theme adjustments - Use CSS variables for maintainability */[data-theme="dark"] .chat-header.svelte-g5m62x {background:var(--widget-surface);border-color:var(--widget-border);}`
};
function wi(e, t) {
  Pe(t, !0), Xe(e, nd);
  let r = I(t, "onclose", 7), n = I(t, "connectionState", 23, () => ee.DISCONNECTED), i = I(t, "connectionFailed", 7, !1), a = I(t, "showCloseButton", 7, !0), s = I(t, "ui", 7, Ct), o = I(t, "config", 7, Le);
  const l = /* @__PURE__ */ te(() => {
    if (i()) return "var(--widget-error)";
    switch (n()) {
      case ee.CONNECTED:
        return "var(--widget-success)";
      case ee.CONNECTING:
        return "var(--widget-warning, #ca8a04)";
      case /* Darker yellow for WCAG AA */
      ee.ERROR:
        return "var(--widget-error)";
      default:
        return "var(--widget-text-secondary)";
    }
  }), d = /* @__PURE__ */ te(() => {
    if (i()) return "Connection lost";
    switch (n()) {
      case ee.CONNECTED:
        return "Connected";
      case ee.CONNECTING:
        return "Connecting";
      case ee.ERROR:
        return "Connection error";
      case ee.DISCONNECTED:
        return "Disconnected";
      default:
        return "";
    }
  }), f = /* @__PURE__ */ te(() => n() === ee.CONNECTING ? "pulse-slow" : n() === ee.ERROR ? "blink-slow" : "");
  function h() {
    var b;
    s().close(), (b = r()) == null || b();
  }
  var v = {
    get onclose() {
      return r();
    },
    set onclose(b) {
      r(b), M();
    },
    get connectionState() {
      return n();
    },
    set connectionState(b = ee.DISCONNECTED) {
      n(b), M();
    },
    get connectionFailed() {
      return i();
    },
    set connectionFailed(b = !1) {
      i(b), M();
    },
    get showCloseButton() {
      return a();
    },
    set showCloseButton(b = !0) {
      a(b), M();
    },
    get ui() {
      return s();
    },
    set ui(b = Ct) {
      s(b), M();
    },
    get config() {
      return o();
    },
    set config(b = Le) {
      o(b), M();
    }
  }, m = rd(), x = F(m), _ = F(x), u = V(_, 2), w = F(u, !0);
  P(u), P(x);
  var D = V(x, 2);
  {
    var p = (b) => {
      var C = td();
      C.__click = h, O(b, C);
    };
    Q(D, (b) => {
      a() && b(p);
    });
  }
  return P(m), J(() => {
    Zt(_, 1, `status-dot ${g(f) ?? ""}`, "svelte-g5m62x"), vn(_, `--status-color: ${g(l) ?? ""}`), re(_, "aria-label", g(d)), re(_, "title", g(d)), Ge(w, o().title);
  }), O(e, m), Fe(v);
}
Mt(["click"]);
Ve(
  wi,
  {
    onclose: {},
    connectionState: {},
    connectionFailed: {},
    showCloseButton: {},
    ui: {},
    config: {}
  },
  [],
  [],
  !0
);
let Ur = null;
function id() {
  return Ur || (Ur = Promise.all([import("./assistant-widget-marked.esm-BBzvOr5D.js"), import("./assistant-widget-purify.es-BpFm6ZGf.js")]).then(([e, t]) => {
    const r = e.marked, n = t.default;
    return r.setOptions({
      breaks: !0,
      // Convert \n to <br>
      gfm: !0
      // GitHub Flavored Markdown (tables, strikethrough)
    }), n.addHook("afterSanitizeAttributes", (i) => {
      var a;
      if (i.tagName === "A") {
        if (!i.getAttribute("href")) {
          const o = document.createTextNode(i.textContent || "");
          (a = i.parentNode) == null || a.replaceChild(o, i);
          return;
        }
        i.setAttribute("target", "_blank"), i.setAttribute("rel", "noopener noreferrer");
      }
      if (i.tagName === "IMG") {
        const s = i.getAttribute("src");
        s && s.startsWith("data:") && (/^data:image\/(png|jpeg|jpg|gif|webp);base64,/i.test(s) || i.removeAttribute("src"));
      }
    }), { marked: r, DOMPurify: n };
  }).catch((e) => {
    throw Ur = null, e;
  }), Ur);
}
function ad(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
async function sd(e) {
  if (!e) return "";
  let t, r;
  try {
    ({ marked: t, DOMPurify: r } = await id());
  } catch {
    return ad(e);
  }
  const n = await t.parse(e);
  return r.sanitize(n, {
    ALLOWED_TAGS: [
      "p",
      "br",
      "strong",
      "em",
      "del",
      "s",
      "div",
      "span",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "ul",
      "ol",
      "li",
      "blockquote",
      "pre",
      "code",
      "a",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "hr",
      "img"
    ],
    // Explicitly block SVG and MathML namespaces which have XSS vectors
    FORBID_TAGS: ["svg", "math"],
    // Note: 'class' intentionally excluded to prevent CSS-based attacks
    ALLOWED_ATTR: ["href", "title", "alt", "src"],
    // Only allow http, https, and mailto schemes - blocks javascript:, data:, etc.
    ALLOWED_URI_REGEXP: /^(?:https?|mailto):/i
  });
}
var od = /* @__PURE__ */ W('<div class="message-content markdown-body svelte-1uqoiy7"><!></div>'), ld = /* @__PURE__ */ W('<span class="message-content"> </span>'), dd = /* @__PURE__ */ W('<span class="sending-indicator svelte-1uqoiy7" aria-label="Sending message" role="status"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="svelte-1uqoiy7"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z" fill="currentColor" opacity="0.3"></path><path d="M12 2C6.48 2 2 6.48 2 12H4C4 7.58 7.58 4 12 4V2Z" fill="currentColor"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"></animateTransform></path></svg></span>'), cd = /* @__PURE__ */ W('<span class="failed-indicator svelte-1uqoiy7" aria-label="Message failed to send" role="alert"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="svelte-1uqoiy7"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z" fill="#ef4444"></path><path d="M11 7H13V13H11V7ZM11 15H13V17H11V15Z" fill="#ef4444"></path></svg></span>'), ud = /* @__PURE__ */ W('<div role="listitem"><div class="message-bubble svelte-1uqoiy7"><!> <!> <!></div> <div class="message-time svelte-1uqoiy7"> </div></div>');
const fd = {
  hash: "svelte-1uqoiy7",
  code: `.message.svelte-1uqoiy7 {max-width:85%;display:flex;flex-direction:column;gap:var(--widget-space-xs);
    /* Subtle entrance animation */
    animation: messageFadeIn 0.25s var(--widget-ease-out-expo) backwards;margin-bottom:var(--widget-space-md);}.message.user.svelte-1uqoiy7 {align-self:flex-end;align-items:flex-end;}.message.assistant.svelte-1uqoiy7 {align-self:flex-start;align-items:flex-start;}.message-bubble.svelte-1uqoiy7 {padding:var(--widget-space-sm) var(--widget-space-md);
    /* Asymmetric radius - creates "pointing" effect */border-radius:18px 18px 18px 18px;font-size:var(--widget-font-size-base);line-height:var(--widget-line-height-normal);font-weight:var(--widget-font-weight-normal);word-wrap:break-word;position:relative;display:inline-flex;align-items:flex-start;gap:var(--widget-space-sm);
    /* Multi-layer shadow for depth */box-shadow:var(--widget-shadow-card);
    /* Spring-based transition */transition:transform 0.15s var(--widget-ease-spring),
                box-shadow 0.2s ease;font-family:var(--widget-font-family);border:1px solid var(--widget-border-subtle);}

  /* User bubble - points right */.message.user.svelte-1uqoiy7 .message-bubble:where(.svelte-1uqoiy7) {background:var(--widget-gradient);color:var(--widget-text-inverse);border-color:transparent;
    /* Asymmetric: rounded top, pointed bottom-right */border-radius:18px 18px 4px 18px;box-shadow:var(--widget-shadow-card),
                inset 0 1px 0 rgba(255, 255, 255, 0.1);font-weight:var(--widget-font-weight-medium);}

  /* Assistant bubble - points left */.message.assistant.svelte-1uqoiy7 .message-bubble:where(.svelte-1uqoiy7) {background:var(--widget-surface);color:var(--widget-text);border-color:var(--widget-border);
    /* Asymmetric: rounded top, pointed bottom-left */border-radius:18px 18px 18px 4px;box-shadow:var(--widget-shadow-card);}

  /* Subtle hover effect */.message-bubble.svelte-1uqoiy7:hover {box-shadow:var(--widget-shadow-md);transform:translateY(-1px);}.message-time.svelte-1uqoiy7 {font-size:var(--widget-font-size-xs);color:var(--widget-text-muted);font-weight:var(--widget-font-weight-normal);padding:0 var(--widget-space-sm);margin-top:2px;letter-spacing:var(--widget-letter-spacing-wide);opacity:0.8;}.sending-indicator.svelte-1uqoiy7,
  .failed-indicator.svelte-1uqoiy7 {display:inline-flex;align-items:center;justify-content:center;margin-left:var(--widget-space-sm);padding:var(--widget-space-xs);border-radius:var(--widget-radius-full);background:rgba(255, 255, 255, 0.15);}.sending-indicator.svelte-1uqoiy7 svg:where(.svelte-1uqoiy7),
  .failed-indicator.svelte-1uqoiy7 svg:where(.svelte-1uqoiy7) {width:14px;height:14px;}.message.user.svelte-1uqoiy7 .sending-indicator:where(.svelte-1uqoiy7) svg:where(.svelte-1uqoiy7) {color:rgba(255, 255, 255, 0.8);}.failed-indicator.svelte-1uqoiy7 {background:rgba(239, 68, 68, 0.15);}

  /* Responsive adjustments */
  @media (max-width: 480px) {.message.svelte-1uqoiy7 {max-width:90%;}.message-bubble.svelte-1uqoiy7 {font-size:var(--widget-font-size-base);padding:var(--widget-space-sm) var(--widget-space);}.message-time.svelte-1uqoiy7 {padding:0 var(--widget-space);}
  }

  /* Dark theme adjustments - Use CSS variables for maintainability */[data-theme="dark"] .message.assistant.svelte-1uqoiy7 .message-bubble:where(.svelte-1uqoiy7) {background:var(--widget-surface);border-color:var(--widget-border);}

  /* ============================================
     Markdown Rendering Styles
     ============================================ */.markdown-body.svelte-1uqoiy7 {font-size:var(--widget-font-size-base);line-height:var(--widget-line-height-relaxed);color:var(--widget-text);word-wrap:break-word;}

  /* Headers - use :global() for dynamically rendered content */.markdown-body.svelte-1uqoiy7 h1,
  .markdown-body.svelte-1uqoiy7 h2,
  .markdown-body.svelte-1uqoiy7 h3,
  .markdown-body.svelte-1uqoiy7 h4,
  .markdown-body.svelte-1uqoiy7 h5,
  .markdown-body.svelte-1uqoiy7 h6 {margin-top:var(--widget-space);margin-bottom:var(--widget-space-sm);font-weight:var(--widget-font-weight-semibold);line-height:var(--widget-line-height-tight);color:var(--widget-text);}.markdown-body.svelte-1uqoiy7 h1 {font-size:1.5em;}.markdown-body.svelte-1uqoiy7 h2 {font-size:1.35em;}.markdown-body.svelte-1uqoiy7 h3 {font-size:1.2em;}.markdown-body.svelte-1uqoiy7 h4 {font-size:1.1em;}.markdown-body.svelte-1uqoiy7 h5 {font-size:1.05em;}.markdown-body.svelte-1uqoiy7 h6 {font-size:1em;}

  /* Paragraphs */.markdown-body.svelte-1uqoiy7 p {margin-top:0;margin-bottom:var(--widget-space-sm);}.markdown-body.svelte-1uqoiy7 p:last-child {margin-bottom:0;}

  /* Code blocks */.markdown-body.svelte-1uqoiy7 pre {background:var(--widget-surface-hover);border:1px solid var(--widget-border);border-radius:var(--widget-radius);padding:var(--widget-space-sm);margin:var(--widget-space-sm) 0;overflow-x:auto;font-family:'Courier New', Courier, monospace;font-size:0.9em;line-height:var(--widget-line-height-normal);}.markdown-body.svelte-1uqoiy7 pre code {background:transparent;padding:0;border:none;font-size:inherit;}

  /* Inline code */.markdown-body.svelte-1uqoiy7 code {background:var(--widget-surface-hover);border:1px solid var(--widget-border-subtle);border-radius:3px;padding:2px 6px;font-family:'Courier New', Courier, monospace;font-size:0.9em;color:var(--widget-text);}

  /* Tables */.markdown-body.svelte-1uqoiy7 table {border-collapse:collapse;width:100%;margin:var(--widget-space-sm) 0;font-size:0.95em;}.markdown-body.svelte-1uqoiy7 table th,
  .markdown-body.svelte-1uqoiy7 table td {border:1px solid var(--widget-border);padding:var(--widget-space-xs) var(--widget-space-sm);text-align:left;}.markdown-body.svelte-1uqoiy7 table th {background:var(--widget-surface-hover);font-weight:var(--widget-font-weight-semibold);color:var(--widget-text);}.markdown-body.svelte-1uqoiy7 table tr:nth-child(even) {background:var(--widget-surface);}

  /* Blockquotes */.markdown-body.svelte-1uqoiy7 blockquote {margin:var(--widget-space-sm) 0;padding-left:var(--widget-space);border-left:4px solid var(--widget-primary);color:var(--widget-text-secondary);font-style:italic;}.markdown-body.svelte-1uqoiy7 blockquote p {margin:0;}

  /* Lists */.markdown-body.svelte-1uqoiy7 ul,
  .markdown-body.svelte-1uqoiy7 ol {margin:var(--widget-space-sm) 0;padding-left:var(--widget-space-lg);}.markdown-body.svelte-1uqoiy7 li {margin-bottom:var(--widget-space-xs);}.markdown-body.svelte-1uqoiy7 ul ul,
  .markdown-body.svelte-1uqoiy7 ol ol,
  .markdown-body.svelte-1uqoiy7 ul ol,
  .markdown-body.svelte-1uqoiy7 ol ul {margin-top:var(--widget-space-xs);margin-bottom:0;}

  /* Links */.markdown-body.svelte-1uqoiy7 a {color:var(--widget-primary);text-decoration:underline;transition:color 0.15s ease;}.markdown-body.svelte-1uqoiy7 a:hover {color:var(--widget-primary-hover);}

  /* Horizontal rules */.markdown-body.svelte-1uqoiy7 hr {border:none;border-top:1px solid var(--widget-border);margin:var(--widget-space) 0;}

  /* Strong and emphasis */.markdown-body.svelte-1uqoiy7 strong {font-weight:var(--widget-font-weight-semibold);}.markdown-body.svelte-1uqoiy7 em {font-style:italic;}

  /* Strikethrough */.markdown-body.svelte-1uqoiy7 del {text-decoration:line-through;opacity:0.7;}

  /* Images (if allowed) */.markdown-body.svelte-1uqoiy7 img {max-width:100%;height:auto;border-radius:var(--widget-radius);margin:var(--widget-space-sm) 0;}

  /* Dark theme markdown adjustments */[data-theme="dark"] .markdown-body.svelte-1uqoiy7 {color:var(--widget-text);}[data-theme="dark"] .markdown-body.svelte-1uqoiy7 pre {background:var(--widget-surface-hover);border-color:var(--widget-border);}[data-theme="dark"] .markdown-body.svelte-1uqoiy7 code {background:var(--widget-surface-hover);border-color:var(--widget-border-subtle);}[data-theme="dark"] .markdown-body.svelte-1uqoiy7 table th {background:var(--widget-surface-hover);}[data-theme="dark"] .markdown-body.svelte-1uqoiy7 table td {border-color:var(--widget-border);}`
};
function fs(e, t) {
  Pe(t, !0), Xe(e, fd);
  let r = I(t, "message", 7);
  function n(p) {
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: !0 }).format(p);
  }
  const i = /* @__PURE__ */ te(() => r().role === "user");
  let a = /* @__PURE__ */ z(null);
  St(() => {
    const p = r().role, b = r().content;
    if (p !== "assistant") {
      A(a, null);
      return;
    }
    let C = !1;
    return sd(b).then((q) => {
      C || A(a, q, !0);
    }).catch(() => {
      C || A(a, null);
    }), () => {
      C = !0;
    };
  });
  var s = {
    get message() {
      return r();
    },
    set message(p) {
      r(p), M();
    }
  }, o = ud();
  let l;
  var d = F(o), f = F(d);
  {
    var h = (p) => {
      var b = od(), C = F(b);
      {
        var q = (U) => {
          var k = jr(), y = Et(k);
          Ko(y, () => g(a)), O(U, k);
        }, $ = (U) => {
          var k = Wo();
          J(() => Ge(k, r().content)), O(U, k);
        };
        Q(C, (U) => {
          g(a) ? U(q) : U($, !1);
        });
      }
      P(b), O(p, b);
    }, v = (p) => {
      var b = ld(), C = F(b, !0);
      P(b), J(() => Ge(C, r().content)), O(p, b);
    };
    Q(f, (p) => {
      r().role === "assistant" ? p(h) : p(v, !1);
    });
  }
  var m = V(f, 2);
  {
    var x = (p) => {
      var b = dd();
      O(p, b);
    };
    Q(m, (p) => {
      r().status === "sending" && p(x);
    });
  }
  var _ = V(m, 2);
  {
    var u = (p) => {
      var b = cd();
      O(p, b);
    };
    Q(_, (p) => {
      r().status === "failed" && p(u);
    });
  }
  P(d);
  var w = V(d, 2), D = F(w, !0);
  return P(w), P(o), J(
    (p, b) => {
      l = Zt(o, 1, "message svelte-1uqoiy7", null, l, { user: g(i), assistant: !g(i) }), re(o, "aria-label", g(i) ? "Your message" : "Assistant message"), re(w, "aria-label", p), Ge(D, b);
    },
    [
      () => `Sent at ${n(r().timestamp)}`,
      () => n(r().timestamp)
    ]
  ), O(e, o), Fe(s);
}
Ve(fs, { message: {} }, [], [], !0);
var gd = /* @__PURE__ */ W('<div class="typing-indicator svelte-ej4x60" role="status" aria-live="polite" aria-label="Assistant is typing"><span aria-hidden="true" class="svelte-ej4x60"></span> <span aria-hidden="true" class="svelte-ej4x60"></span> <span aria-hidden="true" class="svelte-ej4x60"></span> <span class="sr-only svelte-ej4x60">Assistant is typing a response</span></div>');
const hd = {
  hash: "svelte-ej4x60",
  code: `.typing-indicator.svelte-ej4x60 {display:inline-flex;align-items:center;justify-content:center;gap:var(--widget-space-xs);padding:var(--widget-space-sm) var(--widget-space-md);background:var(--widget-surface-elevated);border:1px solid var(--widget-border-subtle);border-radius:var(--widget-radius-2xl);box-shadow:var(--widget-shadow-card);margin-bottom:var(--widget-space-md);width:fit-content;
    animation: svelte-ej4x60-fadeInScale 0.3s ease-out;}
  
  @keyframes svelte-ej4x60-fadeInScale {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }.typing-indicator.svelte-ej4x60 span:where(.svelte-ej4x60) {width:6px;height:6px;background:var(--widget-primary);border-radius:var(--widget-radius-full);
    animation: modernTyping 1.4s ease-in-out infinite;animation-fill-mode:none; /* Prevent state persistence when hiding */opacity:0.8;}
  
  /* Staggered animation delays for sequential bouncing effect */.typing-indicator.svelte-ej4x60 span:where(.svelte-ej4x60):nth-child(1) {animation-delay:0s;}.typing-indicator.svelte-ej4x60 span:where(.svelte-ej4x60):nth-child(2) {animation-delay:0.2s;}.typing-indicator.svelte-ej4x60 span:where(.svelte-ej4x60):nth-child(3) {animation-delay:0.4s;}
  
  /* Screen reader only content */.sr-only.svelte-ej4x60 {position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;}

  /* Dark theme adjustments - Use CSS variables for maintainability */[data-theme="dark"] .typing-indicator.svelte-ej4x60 {background:var(--widget-surface);border-color:var(--widget-border);}[data-theme="dark"] .typing-indicator.svelte-ej4x60 span:where(.svelte-ej4x60) {background:var(--widget-accent-warm); /* Warm highlight (gold by default, derived from accent when set) */}`
};
function gs(e, t) {
  Pe(t, !0), Xe(e, hd);
  let r = I(t, "chat", 7, st);
  var n = {
    get chat() {
      return r();
    },
    set chat(o = st) {
      r(o), M();
    }
  }, i = jr(), a = Et(i);
  {
    var s = (o) => {
      var l = gd();
      O(o, l);
    };
    Q(a, (o) => {
      r().isTyping && o(s);
    });
  }
  return O(e, i), Fe(n);
}
Ve(gs, { chat: {} }, [], [], !0);
var vd = /* @__PURE__ */ W('<p class="initial-message svelte-qha2j"> </p>'), pd = /* @__PURE__ */ W('<div class="empty-state svelte-qha2j" role="status" aria-label="botbrewers.ca assistant ready"><div class="branding-phase svelte-qha2j" aria-hidden="true"><div class="empty-icon svelte-qha2j"><img alt="" class="brand-logo svelte-qha2j" width="68" height="68"/></div> <span class="brand-name svelte-qha2j">botbrewers.ca</span></div> <!> <!></div>'), md = /* @__PURE__ */ W('<div class="messages-container svelte-qha2j" role="list" aria-label="Messages"><!> <!></div>'), wd = /* @__PURE__ */ W('<div class="error-message svelte-qha2j"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="svelte-qha2j"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z" fill="#ef4444" class="svelte-qha2j"></path><path d="M11 7H13V13H11V7ZM11 15H13V17H11V15Z" fill="#ef4444" class="svelte-qha2j"></path></svg> <p class="svelte-qha2j"> </p></div>'), bd = /* @__PURE__ */ W('<div class="message-list svelte-qha2j" role="log" aria-live="polite" aria-label="Chat conversation"><!> <!></div>');
const yd = {
  hash: "svelte-qha2j",
  code: `.message-list.svelte-qha2j {flex:1;overflow-y:auto;padding:var(--widget-space-md);display:flex;flex-direction:column;background:var(--widget-gradient-subtle);position:relative;
    /* iOS momentum scrolling */-webkit-overflow-scrolling:touch;}.empty-state.svelte-qha2j {display:flex;flex-direction:column;align-items:center;justify-content:flex-start;flex:1;padding:var(--widget-space-md) var(--widget-space-lg);}

  /* Collapsible wrapper for logo + brand name — shrinks to 0 after fade-out */.branding-phase.svelte-qha2j {display:flex;flex-direction:column;align-items:center;align-self:center;overflow:hidden;padding-top:clamp(48px, 15vh, 120px);
    animation: svelte-qha2j-brandingCollapse 0.5s ease-in 2s forwards;}

  @keyframes svelte-qha2j-brandingCollapse {
    0%   { max-height: 400px; padding-top: clamp(48px, 15vh, 120px); }
    100% { max-height: 0; padding-top: 0; }
  }.empty-icon.svelte-qha2j {width:96px;height:96px;margin-bottom:var(--widget-space-lg);background:#ffffff; /* Always white to match logo background */backdrop-filter:blur(var(--widget-blur));border-radius:var(--widget-radius-2xl);display:flex;align-items:center;justify-content:center;box-shadow:var(--widget-shadow-md);
    animation: svelte-qha2j-logoSequence 2.4s ease-in-out forwards;}

  /* Combined float-then-fade animation — avoids stacking infinite + forwards on same property */
  @keyframes svelte-qha2j-logoSequence {
    0%      { opacity: 1; transform: translateY(0) scale(1); }
    31.25%  { transform: translateY(-8px) scale(1.02); }
    62.5%   { opacity: 1; transform: translateY(0) scale(1); }
    83.33%  { opacity: 1; transform: translateY(0) scale(1); }
    100%    { opacity: 0; transform: translateY(-8px) scale(0.95); }
  }.brand-logo.svelte-qha2j {width:68px;height:68px;object-fit:contain;filter:var(--widget-logo-filter, brightness(1));}.brand-name.svelte-qha2j {font-size:var(--widget-font-size-sm);font-weight:var(--widget-font-weight-medium);color:var(--widget-text-secondary);letter-spacing:0.02em;position:relative;
    animation: svelte-qha2j-brandSequence 2.4s ease-in-out forwards;}

  /* Combined pulse-then-fade animation — avoids stacking infinite + forwards on opacity */
  @keyframes svelte-qha2j-brandSequence {
    0%      { opacity: 0.6; }
    41.67%  { opacity: 1; }
    83.33%  { opacity: 0.6; }
    100%    { opacity: 0; }
  }.initial-message.svelte-qha2j {align-self:flex-start;max-width:280px;margin:var(--widget-space-sm) 0;padding:var(--widget-space-md) var(--widget-space-lg);background:var(--widget-surface);border:1px solid var(--widget-border);border-radius:18px 18px 18px 4px;font-size:var(--widget-font-size-sm);color:var(--widget-text);line-height:1.5;text-align:left;
    animation: svelte-qha2j-messageSlideIn 0.4s var(--widget-ease-out-expo) 2.5s backwards;}

  @keyframes svelte-qha2j-messageSlideIn {
    from {
      opacity: 0;
      transform: translateX(-12px) translateY(4px);
    }
    to {
      opacity: 1;
      transform: translateX(0) translateY(0);
    }
  }.messages-container.svelte-qha2j {display:flex;flex-direction:column;gap:var(--widget-space-md);padding-bottom:var(--widget-space-lg);}.error-message.svelte-qha2j {display:flex;align-items:center;gap:var(--widget-space);padding:var(--widget-space) var(--widget-space-md);background:var(--widget-glass);backdrop-filter:blur(var(--widget-blur));border:1px solid var(--widget-error-light);border-radius:var(--widget-radius-lg);color:var(--widget-error);margin-top:var(--widget-space);box-shadow:var(--widget-shadow);
    animation: slideUp var(--widget-transition-slow);}.error-message.svelte-qha2j svg:where(.svelte-qha2j) {width:20px;height:20px;flex-shrink:0;}.error-message.svelte-qha2j p:where(.svelte-qha2j) {margin:0;font-size:var(--widget-font-size-sm);font-weight:500;}
  
  /* Custom scrollbar */.message-list.svelte-qha2j::-webkit-scrollbar {width:6px;}.message-list.svelte-qha2j::-webkit-scrollbar-track {background:transparent;}.message-list.svelte-qha2j::-webkit-scrollbar-thumb {background:var(--widget-border);border-radius:var(--widget-radius-full);}.message-list.svelte-qha2j::-webkit-scrollbar-thumb:hover {background:var(--widget-text-muted);}

  /* Reduced motion: keep opacity fades (safe), remove transforms and delays */
  @media (prefers-reduced-motion: reduce) {.branding-phase.svelte-qha2j {
      animation: svelte-qha2j-brandingCollapseReduced 0.3s ease-in forwards;}.empty-icon.svelte-qha2j {
      animation: svelte-qha2j-fadeOnly 0.3s ease-in forwards;}.brand-name.svelte-qha2j {
      animation: svelte-qha2j-fadeOnly 0.3s ease-in forwards;}.initial-message.svelte-qha2j {
      animation: fadeIn 0.2s ease backwards;}
  }

  @keyframes svelte-qha2j-brandingCollapseReduced {
    0%   { max-height: 400px; padding-top: clamp(48px, 15vh, 120px); opacity: 1; }
    100% { max-height: 0; padding-top: 0; opacity: 0; }
  }

  @keyframes svelte-qha2j-fadeOnly {
    from { opacity: 1; }
    to { opacity: 0; }
  }

  /* Dark theme adjustments - Use CSS variables for maintainability */
  /* Note: .empty-icon stays white in dark mode to match logo's baked-in white background.
     This creates a clean, intentional "logo badge" appearance. */[data-theme="dark"] .empty-icon.svelte-qha2j {box-shadow:var(--widget-shadow-md);}[data-theme="dark"] .brand-name.svelte-qha2j {color:var(--widget-text-muted);}`
};
function xd(e, t) {
  Pe(t, !0), Xe(e, yd);
  let r = I(t, "onsend", 7), n = I(t, "connectionState", 23, () => ee.DISCONNECTED), i = I(t, "chat", 7, st), a = I(t, "config", 7, Le), s, o = !0;
  const l = /* @__PURE__ */ te(() => i().messages.length > 0), d = /* @__PURE__ */ te(() => n() !== ee.CONNECTED);
  St(() => {
    i().messages, o && g(l) && f();
  }), St(() => {
    i().isTyping, o && g(l) && f();
  }), St(() => {
    i().streamingUpdateSignal, o && i().isStreaming && f();
  });
  async function f() {
    await Ua(), s && (s.scrollTop = s.scrollHeight);
  }
  function h() {
    if (s) {
      const { scrollTop: p, scrollHeight: b, clientHeight: C } = s;
      o = b - p - C < 100;
    }
  }
  $n(() => {
    g(l) && f();
  });
  var v = {
    get onsend() {
      return r();
    },
    set onsend(p) {
      r(p), M();
    },
    get connectionState() {
      return n();
    },
    set connectionState(p = ee.DISCONNECTED) {
      n(p), M();
    },
    get chat() {
      return i();
    },
    set chat(p = st) {
      i(p), M();
    },
    get config() {
      return a();
    },
    set config(p = Le) {
      a(p), M();
    }
  }, m = bd(), x = F(m);
  {
    var _ = (p) => {
      var b = pd(), C = F(b), q = F(C), $ = F(q);
      P(q), Vr(2), P(C);
      var U = V(C, 2);
      {
        var k = (R) => {
          var G = vd(), Z = F(G, !0);
          P(G), J(() => Ge(Z, a().initialMessage)), O(R, G);
        };
        Q(U, (R) => {
          a().initialMessage && R(k);
        });
      }
      var y = V(U, 2);
      mi(y, {
        get questions() {
          return a().quickQuestions;
        },
        get onsend() {
          return r();
        },
        get disabled() {
          return g(d);
        }
      }), P(b), J(() => re($, "src", zl)), O(p, b);
    }, u = (p) => {
      var b = md(), C = F(b);
      ti(C, 17, () => i().messages, ($) => $.id, ($, U) => {
        fs($, {
          get message() {
            return g(U);
          }
        });
      });
      var q = V(C, 2);
      gs(q, {
        get chat() {
          return i();
        }
      }), P(b), O(p, b);
    };
    Q(x, (p) => {
      i().messages.length === 0 ? p(_) : p(u, !1);
    });
  }
  var w = V(x, 2);
  {
    var D = (p) => {
      var b = wd(), C = V(F(b), 2), q = F(C, !0);
      P(C), P(b), J(() => Ge(q, i().error)), O(p, b);
    };
    Q(w, (p) => {
      i().error && p(D);
    });
  }
  return P(m), ln(m, (p) => s = p, () => s), Ya("scroll", m, h), O(e, m), Fe(v);
}
Ve(xd, { onsend: {}, connectionState: {}, chat: {}, config: {} }, [], [], !0);
class Hi {
  constructor(t) {
    this.recognizer = null, this.state = "idle", this.opts = t;
  }
  static isSupported() {
    return typeof window < "u" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  }
  start() {
    if (this.state === "listening") return;
    const t = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!t) {
      this.opts.onError("not-supported");
      return;
    }
    const r = new t();
    r.lang = this.opts.lang ?? "en-US", r.continuous = this.opts.continuous ?? !1, r.interimResults = this.opts.interimResults ?? !1, r.addEventListener("result", (n) => {
      const i = n, a = i.results[i.resultIndex], o = a[0].transcript.slice(0, bl.MAX_LENGTH), l = a.isFinal;
      this.opts.onResult(o, l);
    }), r.addEventListener("end", () => {
      this.state !== "error" && this.setState("idle");
    }), r.addEventListener("error", (n) => {
      const i = n;
      this.setState("error"), this.opts.onError(i.error ?? "unknown");
    }), r.start(), this.recognizer = r, this.setState("listening");
  }
  stop() {
    var t;
    this.state === "listening" && ((t = this.recognizer) == null || t.stop());
  }
  abort() {
    var t;
    (t = this.recognizer) == null || t.abort(), this.setState("idle");
  }
  getState() {
    return this.state;
  }
  setState(t) {
    this.state = t, this.opts.onStateChange(t);
  }
}
function _d(e) {
  switch (e) {
    case "not-allowed":
    case "service-not-allowed":
      return "Microphone permission denied";
    case "no-speech":
      return "No speech detected";
    case "network":
      return "Network error";
    case "not-supported":
      return "Voice not supported in this browser";
    default:
      return "Voice input error";
  }
}
var kd = /* @__PURE__ */ W('<span role="alert" class="sr-only svelte-zcaleu"> </span>'), Sd = /* @__PURE__ */ zn('<rect x="6" y="4" width="4" height="16" rx="2" fill="currentColor" class="svelte-zcaleu"></rect><rect x="14" y="4" width="4" height="16" rx="2" fill="currentColor" class="svelte-zcaleu"></rect>', 1), Ed = /* @__PURE__ */ zn('<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" fill="currentColor" class="svelte-zcaleu"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="svelte-zcaleu"></path><line x1="12" y1="19" x2="12" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="svelte-zcaleu"></line><line x1="8" y1="23" x2="16" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="svelte-zcaleu"></line>', 1), Cd = /* @__PURE__ */ W('<!> <button type="button"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="svelte-zcaleu"><!></svg></button>', 1);
const Td = {
  hash: "svelte-zcaleu",
  code: `.voice-button.svelte-zcaleu {width:36px;height:36px;border-radius:var(--widget-radius-full, 9999px);background:transparent;border:1px solid var(--widget-border);color:var(--widget-text-muted);cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:color 0.2s ease, background 0.2s ease, border-color 0.15s ease;}.voice-button.svelte-zcaleu:hover:not(:disabled) {color:var(--widget-primary);border-color:var(--widget-primary);}.voice-button.listening.svelte-zcaleu {color:var(--widget-primary);border-color:var(--widget-primary);background:color-mix(in srgb, var(--widget-primary) 10%, transparent);
    animation: svelte-zcaleu-voicePulse 1.5s ease-in-out infinite;}.voice-button.error.svelte-zcaleu {color:var(--widget-error, #c53030);border-color:var(--widget-error, #c53030);}.voice-button.svelte-zcaleu:disabled {opacity:0.4;cursor:not-allowed;}.voice-button.svelte-zcaleu:focus-visible {outline:2px solid var(--widget-primary);outline-offset:2px;}.voice-button.svelte-zcaleu svg:where(.svelte-zcaleu) {width:16px;height:16px;}

  @keyframes svelte-zcaleu-voicePulse {
    0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--widget-primary) 40%, transparent); }
    50% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--widget-primary) 0%, transparent); }
  }

  @media (max-width: 767px) {.voice-button.svelte-zcaleu {width:44px;height:44px;}.voice-button.svelte-zcaleu svg:where(.svelte-zcaleu) {width:20px;height:20px;}
  }

  @media (prefers-reduced-motion: reduce) {.voice-button.listening.svelte-zcaleu {
      animation: none;}.voice-button.svelte-zcaleu {transition-duration:0.01ms !important;}
  }.sr-only.svelte-zcaleu {position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;}`
};
function hs(e, t) {
  Pe(t, !0), Xe(e, Td);
  let r = I(t, "disabled", 7, !1), n = I(t, "lang", 7, "en-US"), i = I(t, "onTranscript", 7), a = /* @__PURE__ */ z("idle"), s = /* @__PURE__ */ z(null);
  const o = Hi.isSupported();
  let l = !0, d = null;
  function f() {
    return d || (d = new Hi({
      lang: n(),
      continuous: !1,
      interimResults: !1,
      onResult(p, b) {
        b && p.trim() && l && i()(p.trim());
      },
      onStateChange(p) {
        A(a, p, !0), p !== "error" && A(s, null);
      },
      onError(p) {
        A(a, "error"), A(s, _d(p), !0);
      }
    })), d;
  }
  function h() {
    r() || !o || (g(a) === "listening" ? f().stop() : (A(s, null), f().start()));
  }
  St(() => () => {
    l = !1, d == null || d.abort(), d = null;
  });
  const v = /* @__PURE__ */ te(() => g(a) === "listening"), m = /* @__PURE__ */ te(() => g(a) === "error" ? `Voice input error: ${g(s) ?? "unknown"} — Start voice input` : g(v) ? "Stop listening" : "Start voice input"), x = /* @__PURE__ */ te(() => g(s) ?? (g(v) ? "Stop listening" : "Start voice input (audio processed by your browser's speech service)"));
  var _ = {
    get disabled() {
      return r();
    },
    set disabled(p = !1) {
      r(p), M();
    },
    get lang() {
      return n();
    },
    set lang(p = "en-US") {
      n(p), M();
    },
    get onTranscript() {
      return i();
    },
    set onTranscript(p) {
      i(p), M();
    }
  }, u = jr(), w = Et(u);
  {
    var D = (p) => {
      var b = Cd(), C = Et(b);
      {
        var q = (Z) => {
          var ye = kd(), Ee = F(ye, !0);
          P(ye), J(() => Ge(Ee, g(s))), O(Z, ye);
        };
        Q(C, (Z) => {
          g(s) && Z(q);
        });
      }
      var $ = V(C, 2);
      let U;
      $.__click = h;
      var k = F($), y = F(k);
      {
        var R = (Z) => {
          var ye = Sd();
          Vr(), O(Z, ye);
        }, G = (Z) => {
          var ye = Ed();
          Vr(3), O(Z, ye);
        };
        Q(y, (Z) => {
          g(v) ? Z(R) : Z(G, !1);
        });
      }
      P(k), P($), J(() => {
        U = Zt($, 1, "voice-button svelte-zcaleu", null, U, {
          listening: g(v),
          error: g(a) === "error"
        }), $.disabled = r(), re($, "aria-label", g(m)), re($, "title", g(x)), re($, "aria-pressed", g(v));
      }), O(p, b);
    };
    Q(w, (p) => {
      o && p(D);
    });
  }
  return O(e, u), Fe(_);
}
Mt(["click"]);
Ve(hs, { disabled: {}, lang: {}, onTranscript: {} }, [], [], !0);
var Ad = /* @__PURE__ */ W('<div class="connection-status svelte-1a8gd73" role="status" aria-live="polite"><span class="connecting-text svelte-1a8gd73">Connecting...</span> <span class="connecting-dot svelte-1a8gd73"></span></div>'), Md = /* @__PURE__ */ W('<div class="brand-banner svelte-1a8gd73"><a href="https://botbrewers.ca" target="_blank" rel="noopener noreferrer" class="svelte-1a8gd73">botbrewers.ca<span class="sr-only svelte-1a8gd73">(opens in new tab)</span></a></div>'), qd = /* @__PURE__ */ W('<div class="input-bar svelte-1a8gd73"><!> <div class="input-container svelte-1a8gd73"><textarea class="input-field svelte-1a8gd73" rows="1" aria-label="Message input"></textarea> <!> <button class="send-button svelte-1a8gd73" aria-label="Send message"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="svelte-1a8gd73"><path d="M2 21L23 12L2 3V10L17 12L2 14V21Z" fill="currentColor" class="svelte-1a8gd73"></path></svg></button></div> <div class="ai-disclaimer svelte-1a8gd73">AI can make mistakes. Please double-check responses.</div></div>');
const Id = {
  hash: "svelte-1a8gd73",
  code: `.input-bar.svelte-1a8gd73 {padding:var(--widget-space-sm) var(--widget-space-md);background:var(--widget-surface-elevated);border-top:1px solid var(--widget-border);border-radius:0 0 var(--widget-radius-xl) var(--widget-radius-xl);position:relative;}

  /* Contained Input Container - Material Design Pattern */.input-container.svelte-1a8gd73 {display:flex;align-items:center;gap:var(--widget-space-sm);padding:var(--widget-space-xs) var(--widget-space-sm);border:1px solid var(--widget-border);border-radius:var(--widget-radius-xl);background:var(--widget-background);
    /* Spring-based transitions */transition:border-color 0.15s ease,
                box-shadow 0.2s var(--widget-ease-out-expo),
                background 0.15s ease;
    /* Inner shadow for depth */box-shadow:var(--widget-shadow-inner);min-height:48px;}

  /* Focus state on container (not input) */.input-container.svelte-1a8gd73:focus-within {border-color:var(--widget-primary);
    /* Glow ring on focus */box-shadow:var(--widget-shadow-inner),
                0 0 0 3px rgba(var(--widget-primary-rgb), 0.12);background:var(--widget-background);}

  /* Disabled state on container */.input-container.svelte-1a8gd73:has(.input-field:where(.svelte-1a8gd73):disabled) {background:var(--widget-surface);border-color:var(--widget-border-subtle);cursor:not-allowed;opacity:0.6;}.input-field.svelte-1a8gd73 {flex:1;padding:var(--widget-space-xs) var(--widget-space-sm);border:none;background:transparent;font-size:var(--widget-font-size-sm);font-weight:var(--widget-font-weight-normal);line-height:var(--widget-line-height-normal);letter-spacing:var(--widget-letter-spacing-normal);resize:none;outline:none;font-family:var(--widget-font-family);max-height:120px;min-height:36px;height:36px;overflow-y:auto;color:var(--widget-text);}.input-field.svelte-1a8gd73:disabled {cursor:not-allowed;color:var(--widget-text-muted);}.input-field.svelte-1a8gd73::placeholder {color:var(--widget-text-muted);font-weight:var(--widget-font-weight-normal);font-style:normal;opacity:0.7;}.send-button.svelte-1a8gd73 {width:36px;height:36px;border-radius:var(--widget-radius-full);background:var(--widget-gradient);border:1px solid rgba(255, 255, 255, 0.1);color:var(--widget-text-inverse);cursor:pointer;display:flex;align-items:center;justify-content:center;
    /* Spring-based transitions */transition:transform 0.2s var(--widget-ease-spring),
                box-shadow 0.2s var(--widget-ease-out-expo),
                background 0.15s ease;flex-shrink:0;box-shadow:var(--widget-shadow-button);position:relative;overflow:hidden;}.send-button.svelte-1a8gd73:hover:not(:disabled) {background:var(--widget-gradient-hover);box-shadow:var(--widget-shadow-glow);transform:scale(1.05);}.send-button.svelte-1a8gd73:active:not(:disabled) {background:var(--widget-primary-dark);box-shadow:var(--widget-shadow-sm);transform:scale(0.97);transition-duration:0.1s;}

  /* Focus-visible for accessibility */.send-button.svelte-1a8gd73:focus-visible {outline:2px solid var(--widget-primary);outline-offset:2px;box-shadow:var(--widget-shadow-glow);}.send-button.svelte-1a8gd73:disabled {opacity:0.4;cursor:not-allowed;background:var(--widget-surface);color:var(--widget-text-muted);border-color:var(--widget-border);box-shadow:none;transform:none;}.send-button.svelte-1a8gd73 svg:where(.svelte-1a8gd73) {width:16px;height:16px;
    /* Spring-based icon animation */transition:transform 0.2s var(--widget-ease-spring);filter:drop-shadow(0 1px 1px rgba(0, 0, 0, 0.1));}.send-button.svelte-1a8gd73:hover:not(:disabled) svg:where(.svelte-1a8gd73) {
    /* Subtle rotation + scale on hover */transform:translateX(2px) rotate(12deg) scale(1.1);}
  
  /* Modern custom scrollbar for textarea */.input-field.svelte-1a8gd73::-webkit-scrollbar {width:6px;}.input-field.svelte-1a8gd73::-webkit-scrollbar-track {background:transparent;}.input-field.svelte-1a8gd73::-webkit-scrollbar-thumb {background:var(--widget-border-light);border-radius:var(--widget-radius-full);}.input-field.svelte-1a8gd73::-webkit-scrollbar-thumb:hover {background:var(--widget-border);}
  
  /* Mobile: Enhanced touch targets (WCAG 2.1 AA) */
  @media (max-width: 767px) {.input-bar.svelte-1a8gd73 {padding:var(--widget-space-xs) var(--widget-space-sm);border-radius:0; /* Full-screen on mobile */}.input-container.svelte-1a8gd73 {min-height:56px;padding:var(--widget-space-xs) var(--widget-space-sm);}.input-field.svelte-1a8gd73 {font-size:16px; /* Prevent zoom on iOS */padding:var(--widget-space-xs) var(--widget-space-sm);min-height:var(--widget-touch-target-min);height:var(--widget-touch-target-min);}.send-button.svelte-1a8gd73 {width:var(--widget-touch-target-min);height:var(--widget-touch-target-min);}.send-button.svelte-1a8gd73 svg:where(.svelte-1a8gd73) {width:20px;height:20px;}
  }

  /* Landscape: Compact height for more content area */
  @media (max-width: 767px) and (orientation: landscape) {.input-container.svelte-1a8gd73 {min-height:52px;}
  }

  /* Respect reduced motion preference (WCAG 2.3.3) */
  @media (prefers-reduced-motion: reduce) {.input-container.svelte-1a8gd73,
    .send-button.svelte-1a8gd73,
    .send-button.svelte-1a8gd73 svg:where(.svelte-1a8gd73) {transition-duration:0.01ms !important;}.send-button.svelte-1a8gd73:hover:not(:disabled) svg:where(.svelte-1a8gd73) {transform:none;}
  }

  /* Dark theme adjustments - Use CSS variables for maintainability */[data-theme="dark"] .input-container.svelte-1a8gd73 {background:var(--widget-background);border-color:var(--widget-border);}[data-theme="dark"] .input-container.svelte-1a8gd73:focus-within {border-color:var(--widget-accent-warm);box-shadow:var(--widget-shadow-inner),
                0 0 0 3px rgba(var(--widget-accent-warm-rgb), 0.2); /* Warm highlight (gold by default, derived from accent when set) */}

  /* Brand banner — fades in at 3.5s, after last quick question finishes (3.2s + 0.3s) */.brand-banner.svelte-1a8gd73 {text-align:center;font-size:var(--widget-font-size-xs);padding:6px 0;line-height:1.4;letter-spacing:0.02em;opacity:0;
    animation: svelte-1a8gd73-brandBannerIn 0.3s ease 3.5s forwards;}.brand-banner.svelte-1a8gd73 a:where(.svelte-1a8gd73) {color:var(--widget-text-muted);font-weight:var(--widget-font-weight-medium);text-decoration:none;transition:color var(--widget-transition);}.brand-banner.svelte-1a8gd73 a:where(.svelte-1a8gd73):hover {color:var(--widget-primary);text-decoration:underline;}.brand-banner.svelte-1a8gd73 a:where(.svelte-1a8gd73):focus-visible {outline:2px solid var(--widget-primary);outline-offset:2px;border-radius:2px;}

  /* Screen-reader-only utility for external link announcement */.sr-only.svelte-1a8gd73 {position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;}

  @keyframes svelte-1a8gd73-brandBannerIn {
    to { opacity: 0.85; }
  }

  @media (prefers-reduced-motion: reduce) {.brand-banner.svelte-1a8gd73 {
      animation: svelte-1a8gd73-brandBannerIn 0.2s ease forwards;}
  }

  /* Mobile: increase touch target for brand link */
  @media (max-width: 767px) {.brand-banner.svelte-1a8gd73 {padding:6px 0;}
  }

  /* Connection status indicator */.connection-status.svelte-1a8gd73 {text-align:center;font-size:var(--widget-font-size-xs);padding:6px 0;line-height:1.4;letter-spacing:0.02em;color:var(--widget-text-muted);display:flex;align-items:center;justify-content:center;gap:8px;opacity:0;
    animation: svelte-1a8gd73-brandBannerIn 0.3s ease 3.5s forwards;}.connecting-text.svelte-1a8gd73 {font-weight:var(--widget-font-weight-medium);}

  /* Pulsing dot animation */.connecting-dot.svelte-1a8gd73 {width:6px;height:6px;border-radius:50%;background:var(--widget-primary);
    animation: svelte-1a8gd73-pulse 1.5s ease-in-out infinite;}

  @keyframes svelte-1a8gd73-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
  }

  /* Dark theme */[data-theme="dark"] .connection-status.svelte-1a8gd73 {color:var(--widget-text-subtle);}[data-theme="dark"] .connecting-dot.svelte-1a8gd73 {background:var(--widget-primary-light);}

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {.connection-status.svelte-1a8gd73 {
      animation: svelte-1a8gd73-brandBannerIn 0.2s ease forwards;}.connecting-dot.svelte-1a8gd73 {
      animation: none;}
  }

  /* Mobile: increase touch target */
  @media (max-width: 767px) {.connection-status.svelte-1a8gd73 {padding:6px 0;}
  }

  /* AI Disclaimer */.ai-disclaimer.svelte-1a8gd73 {padding:var(--widget-space-xs) var(--widget-space-sm);text-align:center;font-size:var(--widget-font-size-xs);color:var(--widget-text-subtle);opacity:0.8;user-select:none;pointer-events:none;margin-top:var(--widget-space-sm);}[data-theme="dark"] .ai-disclaimer.svelte-1a8gd73 {color:var(--widget-text-muted);opacity:0.7;}

  @media (max-width: 767px) {.ai-disclaimer.svelte-1a8gd73 {font-size:0.6875rem; /* 11px */}
  }`
};
function Dd(e, t) {
  Pe(t, !0), Xe(e, Id);
  let r = I(t, "onsend", 7), n = I(t, "disabled", 7, !1), i = I(t, "showBrandBanner", 7, !1), a = I(t, "connectionState", 23, () => ee.DISCONNECTED), s = I(t, "chat", 7, st), o = I(t, "config", 7, Le), l = I(t, "correlationService", 23, Bi), d = /* @__PURE__ */ z(""), f;
  function h() {
    var Z;
    const y = l().generate(), R = g(d);
    le.log("InputBar", "handleSend() called", {
      correlationId: y,
      rawInputValue: R,
      rawLength: (R == null ? void 0 : R.length) || 0,
      rawType: typeof R,
      disabled: n(),
      isTyping: s().isTyping
    });
    const G = R.trim();
    le.log("InputBar", "After trimming", {
      correlationId: y,
      original: R,
      trimmed: G,
      originalLength: (R == null ? void 0 : R.length) || 0,
      trimmedLength: (G == null ? void 0 : G.length) || 0,
      wasEmptyAfterTrim: !G,
      hadWhitespaceOnly: ((R == null ? void 0 : R.length) || 0) > 0 && !G
    }), G && !n() && !s().isTyping && !s().isStreaming ? (le.log("InputBar", "Conditions met, calling onsend", {
      correlationId: y,
      trimmedValue: G,
      trimmedLength: G.length,
      willSend: !0
    }), l().setCurrent(y), (Z = r()) == null || Z(G), A(d, ""), m()) : le.log("InputBar", "Send blocked", {
      correlationId: y,
      hasContent: !!G,
      disabled: n(),
      isTyping: s().isTyping,
      trimmedValue: G || "(empty)",
      reason: G ? n() ? "disabled" : s().isTyping ? "typing in progress" : "unknown" : "empty content"
    });
  }
  function v(y) {
    y.key === "Enter" && !y.shiftKey && (y.preventDefault(), h());
  }
  function m() {
    f && (f.style.height = "auto", f.style.height = Math.min(f.scrollHeight, 120) + "px");
  }
  const x = /* @__PURE__ */ te(() => n() || s().isTyping || s().isStreaming || s().error !== null), _ = /* @__PURE__ */ te(() => s().isTyping ? "Waiting for response..." : s().error ? "Error occurred" : o().placeholder), u = /* @__PURE__ */ te(() => a() === ee.CONNECTING || a() === ee.DISCONNECTED);
  var w = {
    get onsend() {
      return r();
    },
    set onsend(y) {
      r(y), M();
    },
    get disabled() {
      return n();
    },
    set disabled(y = !1) {
      n(y), M();
    },
    get showBrandBanner() {
      return i();
    },
    set showBrandBanner(y = !1) {
      i(y), M();
    },
    get connectionState() {
      return a();
    },
    set connectionState(y = ee.DISCONNECTED) {
      a(y), M();
    },
    get chat() {
      return s();
    },
    set chat(y = st) {
      s(y), M();
    },
    get config() {
      return o();
    },
    set config(y = Le) {
      o(y), M();
    },
    get correlationService() {
      return l();
    },
    set correlationService(y = Bi()) {
      l(y), M();
    }
  }, D = qd(), p = F(D);
  {
    var b = (y) => {
      var R = jr(), G = Et(R);
      {
        var Z = (Ee) => {
          var mt = Ad();
          O(Ee, mt);
        }, ye = (Ee) => {
          var mt = Md();
          O(Ee, mt);
        };
        Q(G, (Ee) => {
          g(u) ? Ee(Z) : Ee(ye, !1);
        });
      }
      O(y, R);
    };
    Q(p, (y) => {
      i() && y(b);
    });
  }
  var C = V(p, 2), q = F(C);
  qo(q), q.__keydown = v, q.__input = m, ln(q, (y) => f = y, () => f);
  var $ = V(q, 2);
  {
    var U = (y) => {
      hs(y, {
        get disabled() {
          return g(x);
        },
        onTranscript: (R) => {
          A(d, R, !0), f == null || f.focus();
        }
      });
    };
    Q($, (y) => {
      o().voiceInput && y(U);
    });
  }
  var k = V($, 2);
  return k.__click = h, P(C), Vr(2), P(D), J(
    (y) => {
      re(q, "placeholder", g(_)), q.disabled = g(x), k.disabled = y;
    },
    [() => g(x) || !g(d).trim()]
  ), Va(q, () => g(d), (y) => A(d, y)), O(e, D), Fe(w);
}
Mt(["keydown", "input", "click"]);
Ve(
  Dd,
  {
    onsend: {},
    disabled: {},
    showBrandBanner: {},
    connectionState: {},
    chat: {},
    config: {},
    correlationService: {}
  },
  [],
  [],
  !0
);
const vs = "Our assistant is getting a quick upgrade and will be back online soon. Thanks for your patience!";
function zd(e) {
  return e.startsWith("barToCorner");
}
const Od = 600, $d = 420;
async function Nd(e) {
  var r;
  if (e.layout !== "bar" || e.prefersReducedMotion() || e.isMobileViewport()) {
    e.setPhase("idle"), await e.openWindow();
    return;
  }
  if (e.setPhase("translating"), await new Promise((n) => {
    var o;
    let i = !1;
    const a = () => {
      i || (i = !0, e.setTranslateResolver(null), n());
    };
    e.setTranslateResolver({ resolve: a });
    const s = e.setTimer(a, Od);
    (o = e.setSafetyTimer) == null || o.call(e, s);
  }), e.isAlive && !e.isAlive()) return;
  e.setPhase("expanding"), await e.openWindow();
  const t = e.setTimer(() => {
    e.getPhase() === "expanding" && e.setPhase("idle");
  }, $d);
  (r = e.setSettleTimer) == null || r.call(e, t);
}
async function jd(e, t) {
  const r = e.trim();
  if (!r || t.isSubmitting() || t.getPhase() !== "idle") return !1;
  t.setSubmitting(!0);
  try {
    t.markEngaged();
    const n = t.echo(r);
    return await t.openWithTransition(), await t.transmit(r, n), !0;
  } finally {
    t.setSubmitting(!1);
  }
}
async function Rd(e) {
  var i, a;
  const { content: t, messageId: r } = e;
  let n = !1;
  try {
    if (e.canUseWebSocket())
      try {
        e.wsSend(t), e.updateMessageStatus(r, "sent"), n = !0;
      } catch (s) {
        (i = e.onError) == null || i.call(e, "WebSocket send error", s), e.updateMessageStatus(r, "failed"), e.setError("Failed to send message. Please try again.");
      }
    else
      try {
        const s = await e.httpSend(t);
        e.addAssistantMessage(s.response), e.updateMessageStatus(r, "sent"), e.isOpen() || e.markUnread();
      } catch (s) {
        (a = e.onError) == null || a.call(e, "HTTP API error", s), e.setError("Failed to send message. Please try again."), e.updateMessageStatus(r, "failed");
      }
  } finally {
    n || e.setTyping(!1);
  }
}
var Ld = /* @__PURE__ */ W('<div class="error-banner svelte-zsv8oa" role="status" aria-live="polite"><span class="error-message maintenance-message svelte-zsv8oa"> </span></div>'), Pd = /* @__PURE__ */ W('<button class="backdrop svelte-zsv8oa" aria-label="Close chat overlay" tabindex="-1"></button>'), Fd = /* @__PURE__ */ W('<!> <div role="dialog" aria-label="Chat assistant" aria-modal="true" tabindex="-1"><!> <!></div> <!>', 1), Bd = /* @__PURE__ */ W('<div class="widget-container svelte-zsv8oa"><!> <!></div>');
const Ud = {
  hash: "svelte-zsv8oa",
  code: `.sr-only.svelte-zsv8oa {position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;}.widget-container.svelte-zsv8oa {position:fixed;bottom:var(--widget-space-lg);z-index:var(--widget-z-base);font-family:var(--widget-font-family);}.widget-container[data-position="bottom-right"].svelte-zsv8oa {right:var(--widget-space-lg);}.widget-container[data-position="bottom-left"].svelte-zsv8oa {left:var(--widget-space-lg);}.chat-container.svelte-zsv8oa {
    /* Mobile-first: Full-screen takeover */position:fixed;top:0;left:0;width:100%;
    /* Dynamic viewport height - adjusts when mobile keyboard appears */height:100vh;  /* Fallback for older browsers */height:100dvh; /* Modern browsers: updates with keyboard */background:var(--widget-background);border-radius:0;box-shadow:none;border:none;display:flex;flex-direction:column;overflow:hidden;z-index:var(--widget-z-modal);}.backdrop.svelte-zsv8oa {display:block;position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0, 0, 0, 0.5);z-index:calc(var(--widget-z-modal) - 1);}

  /*
   * Bar-mode Transition A, Phase 2 (desktop): the window UNFOLDS UPWARD out of
   * the resting bar's footprint. The bar (same 400px width, right-aligned, fully
   * opaque) is replaced in a single render flush by the window, which starts
   * clipped to just its bottom strip (~bar height) at full width and opacity,
   * then reveals upward. Because the bottom strip already fills the bar's spot,
   * there is no "disappears then pops" — the window grows out of the pill. The
   * \`round\` keeps the window's corner radius through the reveal. Mobile is a
   * full-screen takeover — no upward unfold.
   */
  @media (min-width: 768px) {.chat-container.bar-expanding.svelte-zsv8oa {
      animation: svelte-zsv8oa-barExpandUp 420ms cubic-bezier(0.33, 1, 0.68, 1);}

    @keyframes svelte-zsv8oa-barExpandUp {
      from {
        clip-path: inset(calc(100% - 52px) 0 0 0 round var(--widget-radius-xl));
      }
      to {
        clip-path: inset(0 0 0 0 round var(--widget-radius-xl));
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {.chat-container.bar-expanding.svelte-zsv8oa {
      animation: none !important;}
  }.error-banner.svelte-zsv8oa {position:absolute;bottom:75px;left:50%;transform:translateX(-50%);background:var(--widget-background);padding:var(--widget-space-md) var(--widget-space-lg);border-radius:var(--widget-radius-lg);box-shadow:var(--widget-shadow-lg);border:1px solid var(--widget-error);z-index:10;
    /* Stack text above button */display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--widget-space-sm);
    /* Prevent overflow on mobile */max-width:calc(100% - 2 * var(--widget-space-lg));width:max-content;min-width:200px;box-sizing:border-box;}

  /* Mobile: ensure banner fits */
  @media (max-width: 480px) {.error-banner.svelte-zsv8oa {max-width:calc(100% - 2 * var(--widget-space-md));padding:var(--widget-space) var(--widget-space-md);min-width:160px;}
  }.error-message.svelte-zsv8oa {color:var(--widget-error);font-size:var(--widget-font-size-sm);text-align:center;line-height:1.4;word-break:break-word;overflow-wrap:break-word;}

  /* Maintenance panel is the persistent (not transient) sole content on
     marketing pages and the always-open ChatPage — --widget-error (#ef4444)
     is only 3.76:1 on white, failing WCAG AA's 4.5:1. Scoped override, not a
     shared.ts token change: #c53030 measures 5.47:1 on white. Dark theme
     keeps --widget-error (5.14:1 on #0a0e14) via the override below. */.maintenance-message.svelte-zsv8oa {color:#c53030;}.restart-button.svelte-zsv8oa {background:var(--widget-primary);color:var(--widget-text-inverse);border:none;padding:var(--widget-space) var(--widget-space-lg);border-radius:var(--widget-radius-md);font-size:var(--widget-font-size-sm);font-weight:600;cursor:pointer;transition:all var(--widget-transition);font-family:var(--widget-font-family);width:100%;}.restart-button.svelte-zsv8oa:hover {background:var(--widget-primary-hover);}.restart-button.svelte-zsv8oa:active {background:var(--widget-primary-dark);}.restart-button.svelte-zsv8oa:focus-visible {outline:2px solid var(--widget-primary);outline-offset:2px;}

  /* Desktop: Floating widget (≥768px) */
  @media (min-width: 768px) {.chat-container.svelte-zsv8oa {
      /* Floating widget mode */position:absolute;top:auto;left:auto;
      /* MUST resolve to the SAME computed width as the resting bar
         (RestingBar.svelte reads --widget-bar-width too) so the bar→window
         morph stays aligned. The co-clamp keeps an over-wide token value from
         pushing the window off-screen. */width:min(var(--widget-bar-width, 400px), calc(100vw - 2 * var(--widget-space-lg)));height:600px;max-height:80vh;min-height:450px;bottom:20px;border-radius:var(--widget-radius-xl);box-shadow:var(--widget-shadow-lg);border:1px solid var(--widget-border);}.widget-container[data-position="bottom-right"].svelte-zsv8oa .chat-container:where(.svelte-zsv8oa) {right:0;transform-origin:bottom right;}.widget-container[data-position="bottom-left"].svelte-zsv8oa .chat-container:where(.svelte-zsv8oa) {left:0;transform-origin:bottom left;}.backdrop.svelte-zsv8oa {display:none;}
  }

  /* Large desktop: Taller widget (≥1200px) */
  @media (min-width: 1200px) {.chat-container.svelte-zsv8oa {height:650px;max-height:85vh;}
  }

  /* Landscape mobile: Full-screen with optimizations */
  @media (max-width: 767px) and (orientation: landscape) {.chat-container.svelte-zsv8oa {
      /* Maintain full-screen but optimize for landscape */width:100%;height:100vh;  /* Fallback */height:100dvh; /* Dynamic viewport for keyboard */}
  }

  /* Portrait: Default full-screen (already handled by base mobile styles) */
  @media (max-width: 767px) and (orientation: portrait) {.chat-container.svelte-zsv8oa {
      /* Full-screen takeover - dynamic height for keyboard */width:100%;height:100vh;  /* Fallback */height:100dvh; /* Dynamic viewport for keyboard */}
  }

  /* Dark theme adjustments - Use CSS variables for maintainability */[data-theme="dark"] .chat-container.svelte-zsv8oa {background:var(--widget-background);border-color:var(--widget-border);}[data-theme="dark"] .error-banner.svelte-zsv8oa {background:var(--widget-surface);border-color:var(--widget-error);}[data-theme="dark"] .maintenance-message.svelte-zsv8oa {color:var(--widget-error);}`
};
function ps(e, t) {
  Pe(t, !0), Xe(e, Ud);
  let r = I(t, "hostElement", 7), n = I(t, "ui", 7, Ct), i = I(t, "chat", 7, st), a = I(t, "config", 7, Le), s = I(t, "layout", 7, "bubble"), o = I(t, "restChips", 7, "visible"), l = I(t, "attentionGlow", 7, "off"), d, f, h, v;
  const m = ql();
  let x = !1, _ = null, u = /* @__PURE__ */ z(ae(ee.DISCONNECTED)), w = /* @__PURE__ */ z(
    !1
    // Track if max reconnection attempts exhausted
  ), D = /* @__PURE__ */ z("idle"), p = !1, b = null, C = null, q = !1;
  function $() {
    return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function U() {
    return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(max-width: 767px)").matches;
  }
  let k = /* @__PURE__ */ z(null), y = null, R = /* @__PURE__ */ z(null), G = /* @__PURE__ */ z(!1);
  function Z(E) {
    const Y = [
      "button:not([disabled])",
      "textarea:not([disabled])",
      "input:not([disabled])",
      '[tabindex]:not([tabindex="-1"])',
      "a[href]"
    ].join(", "), ne = E.querySelectorAll(Y);
    if (ne.length === 0) return;
    const de = ne[0], De = ne[ne.length - 1];
    return requestAnimationFrame(() => de.focus()), { firstFocusable: de, lastFocusable: De };
  }
  function ye(E) {
    if (E.key === "Escape" && n().isOpen) {
      E.preventDefault(), Jt();
      return;
    }
    if (E.key === "Tab" && g(k)) {
      const Y = [
        "button:not([disabled])",
        "textarea:not([disabled])",
        "input:not([disabled])",
        '[tabindex]:not([tabindex="-1"])',
        "a[href]"
      ].join(", "), ne = g(k).querySelectorAll(Y);
      if (ne.length === 0) return;
      const de = ne[0], De = ne[ne.length - 1];
      E.shiftKey && document.activeElement === de ? (E.preventDefault(), De.focus()) : !E.shiftKey && document.activeElement === De && (E.preventDefault(), de.focus());
    }
  }
  function Ee() {
    y = document.activeElement;
  }
  function mt() {
    y && typeof y.focus == "function" && requestAnimationFrame(() => y == null ? void 0 : y.focus()), y = null;
  }
  function Rr() {
    s() === "bar" && n().hasEngaged ? (y = null, A(G, !0)) : mt();
  }
  St(() => {
    g(G) && g(R) && (g(R).focus(), A(G, !1));
  });
  function Jt() {
    n().close(), Rr();
  }
  function Be() {
    g(k) && Z(g(k));
  }
  $n(async () => {
    var E;
    {
      v = Ml({ debug: !1 }), r() && a().loadFromAttributes(r());
      const Y = r();
      (E = Y == null ? void 0 : Y.setOnOpenChangeCallback) == null || E.call(Y, (ne) => {
        jn(ne);
      });
      return;
    }
  }), St(() => {
    const E = n().isOpen;
    if (r()) {
      const Y = r().hasAttribute("open");
      E && !Y ? r().setAttribute("open", "") : !E && Y && r().removeAttribute("open");
    }
  }), Za(() => {
    q = !0, b !== null && clearTimeout(b), C !== null && clearTimeout(C), b = null, C = null, Pr = null;
  });
  async function Lr() {
  }
  function _s(E) {
    const Y = i().addMessage(E, "user");
    return h.resetForNewMessage(), h.setTypingWithTimeout(), v.log("ChatWidget", "User message echoed to store", {
      messageId: Y.id,
      length: Y.content.length
    }), Y;
  }
  async function ks(E, Y) {
    const ne = m.getCurrent();
    let de = !1;
    try {
      x || await Lr();
      const De = ed(g(u));
      v.log("ChatWidget", "Routing message", {
        correlationId: ne,
        connectionState: g(u),
        routingTo: De ? "WebSocket" : "HTTP API"
      }), de = !0, await Rd({
        content: E,
        messageId: Y.id,
        canUseWebSocket: () => De,
        wsSend: (X) => f.send(X),
        httpSend: (X) => d.sendMessage(X),
        addAssistantMessage: (X) => i().addMessage(X, "assistant"),
        updateMessageStatus: (X, dt) => i().updateMessageStatus(X, dt),
        setTyping: (X) => i().setTyping(X),
        setError: (X) => {
          _ = X, i().setError(X);
        },
        isOpen: () => n().isOpen,
        markUnread: () => n().markUnread(),
        onError: (X, dt) => v.error("ChatWidget", X, dt)
      });
    } finally {
      de || i().setTyping(!1);
    }
  }
  async function jn(E) {
    const Y = n().isOpen;
    Y !== E && (v.log("ChatWidget", "Setting open state", { from: Y, to: E }), E && !Y && !y && Ee(), E ? n().open() : n().close(), await new Promise((ne) => setTimeout(ne, 0)), E && !x && a() && await Lr(), E ? requestAnimationFrame(() => Be()) : Rr());
  }
  async function Ss() {
    await jn(!n().isOpen);
  }
  let Pr = null;
  function Es(E) {
    zd(E.animationName) && (Pr == null || Pr.resolve());
  }
  async function Cs() {
    await Nd({
      layout: s(),
      setPhase: (E) => {
        A(D, E, !0);
      },
      openWindow: () => jn(!0),
      prefersReducedMotion: $,
      isMobileViewport: U,
      setTranslateResolver: (E) => {
        Pr = E;
      },
      setTimer: (E, Y) => setTimeout(E, Y),
      getPhase: () => g(D),
      setSafetyTimer: (E) => {
        b = E;
      },
      setSettleTimer: (E) => {
        C = E;
      },
      isAlive: () => !q
    });
  }
  async function xi(E) {
    await jd(E, {
      isSubmitting: () => p,
      setSubmitting: (Y) => {
        p = Y;
      },
      getPhase: () => g(D),
      markEngaged: () => n().markEngaged(),
      openWithTransition: Cs,
      // Echo the message + typing BEFORE the open so the window unfolds already
      // populated; transmit (init+connect+send) runs after the transition.
      echo: _s,
      transmit: ks
    });
  }
  const Rn = /* @__PURE__ */ te(() => n().isOpen), _i = /* @__PURE__ */ te(() => {
    var E;
    return ((E = a()) == null ? void 0 : E.position) || "bottom-right";
  }), Ts = /* @__PURE__ */ te(() => n().hasEngaged), As = /* @__PURE__ */ te(() => s() === "bar" && (!g(Ts) || g(D) === "translating"));
  var Ms = {
    get hostElement() {
      return r();
    },
    set hostElement(E) {
      r(E), M();
    },
    get ui() {
      return n();
    },
    set ui(E = Ct) {
      n(E), M();
    },
    get chat() {
      return i();
    },
    set chat(E = st) {
      i(E), M();
    },
    get config() {
      return a();
    },
    set config(E = Le) {
      a(E), M();
    },
    get layout() {
      return s();
    },
    set layout(E = "bubble") {
      s(E), M();
    },
    get restChips() {
      return o();
    },
    set restChips(E = "visible") {
      o(E), M();
    },
    get attentionGlow() {
      return l();
    },
    set attentionGlow(E = "off") {
      l(E), M();
    }
  }, Fr = Bd(), ki = F(Fr);
  {
    var qs = (E) => {
      var Y = jr(), ne = Et(Y);
      {
        var de = (X) => {
          {
            let dt = /* @__PURE__ */ te(() => g(D) === "translating");
            us(X, {
              get config() {
                return a();
              },
              get position() {
                return g(_i);
              },
              get restChips() {
                return o();
              },
              get attentionGlow() {
                return l();
              },
              get translating() {
                return g(dt);
              },
              onsubmit: xi,
              onchip: xi,
              onanimationend: Es
            });
          }
        }, De = (X) => {
          ds(X, {
            onclick: Ss,
            get ui() {
              return n();
            },
            get buttonRef() {
              return g(R);
            },
            set buttonRef(dt) {
              A(R, dt, !0);
            }
          });
        };
        Q(ne, (X) => {
          g(As) ? X(de) : X(De, !1);
        });
      }
      O(E, Y);
    };
    Q(ki, (E) => {
      g(Rn) || E(qs);
    });
  }
  var Is = V(ki, 2);
  {
    var Ds = (E) => {
      var Y = Fd(), ne = Et(Y);
      Q(ne, (Ke) => {
      });
      var de = V(ne, 2);
      let De;
      de.__keydown = ye;
      var X = F(de);
      wi(X, {
        onclose: Jt,
        get connectionState() {
          return g(u);
        },
        get connectionFailed() {
          return g(w);
        },
        get ui() {
          return n();
        },
        get config() {
          return a();
        }
      });
      var dt = V(X, 2);
      {
        var zs = (Ke) => {
          var qt = Ld(), Si = F(qt), Ns = F(Si, !0);
          P(Si), P(qt), J(() => Ge(Ns, vs)), O(Ke, qt);
        };
        Q(dt, (Ke) => {
          Ke(zs);
        });
      }
      P(de), ln(de, (Ke) => A(k, Ke), () => g(k));
      var Os = V(de, 2);
      {
        var $s = (Ke) => {
          var qt = Pd();
          qt.__click = Jt, Ni(3, qt, () => pl, () => ({ duration: 200 })), O(Ke, qt);
        };
        Q(Os, (Ke) => {
          g(Rn) && Ke($s);
        });
      }
      J(() => De = Zt(de, 1, "chat-container svelte-zsv8oa", null, De, { "bar-expanding": s() === "bar" })), Ni(3, de, () => ml, () => ({
        y: s() === "bar" ? 0 : 20,
        duration: s() === "bar" ? 0 : 300
      })), O(E, Y);
    };
    Q(Is, (E) => {
      g(Rn) && E(Ds);
    });
  }
  return P(Fr), J(() => {
    re(Fr, "data-position", g(_i)), re(Fr, "data-theme", a().theme);
  }), O(e, Fr), Fe(Ms);
}
Mt(["keydown", "click"]);
Ve(
  ps,
  {
    hostElement: {},
    ui: {},
    chat: {},
    config: {},
    layout: {},
    restChips: {},
    attentionGlow: {}
  },
  [],
  [],
  !0
);
function Hd(e) {
  return typeof e == "string" && e.trim().toLowerCase() === "brand" ? "brand" : "off";
}
var Wd = /* @__PURE__ */ W('<div class="error-banner svelte-12a99c7" data-panel="maintenance" role="status" aria-live="polite"><span class="error-message maintenance-message svelte-12a99c7"> </span></div>'), Gd = /* @__PURE__ */ W('<div class="chat-page svelte-12a99c7" role="region" aria-label="Chat assistant"><!> <!></div>');
const Yd = {
  hash: "svelte-12a99c7",
  code: `.chat-page.svelte-12a99c7 {width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;background:var(--widget-background);border-radius:0;border:none;min-height:400px;}.error-banner.svelte-12a99c7 {position:sticky;bottom:var(--widget-space-md);left:50%;transform:translateX(-50%);background:var(--widget-background);padding:var(--widget-space-md) var(--widget-space-lg);border-radius:var(--widget-radius-lg);box-shadow:var(--widget-shadow-lg);border:1px solid var(--widget-error);z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--widget-space-sm);max-width:calc(100% - 2 * var(--widget-space-lg));width:max-content;min-width:200px;box-sizing:border-box;}

  @media (max-width: 480px) {.error-banner.svelte-12a99c7 {max-width:calc(100% - 2 * var(--widget-space-md));padding:var(--widget-space) var(--widget-space-md);min-width:160px;}
  }

  /* ChatPage is an always-open inline panel (min-height: 400px, no scroll
     context) — the popup's sticky-bottom positioning degrades to roughly
     static here, leaving the notice pinned high with a large empty region
     below. Flex-item auto-margins center it within the panel instead. */.error-banner[data-panel="maintenance"].svelte-12a99c7 {position:static;bottom:auto;left:auto;transform:none;margin:auto;}.error-message.svelte-12a99c7 {color:var(--widget-error);font-size:var(--widget-font-size-sm);text-align:center;line-height:1.4;word-break:break-word;overflow-wrap:break-word;}

  /* Maintenance panel is the persistent (not transient) sole content on
     marketing pages and the always-open ChatPage — --widget-error (#ef4444)
     is only 3.76:1 on white, failing WCAG AA's 4.5:1. Scoped override, not a
     shared.ts token change: #c53030 measures 5.47:1 on white. Dark theme
     keeps --widget-error (5.14:1 on #0a0e14) via the override below. */.maintenance-message.svelte-12a99c7 {color:#c53030;}.restart-button.svelte-12a99c7 {background:var(--widget-primary);color:var(--widget-text-inverse);border:none;padding:var(--widget-space) var(--widget-space-lg);border-radius:var(--widget-radius-md);font-size:var(--widget-font-size-sm);font-weight:600;cursor:pointer;transition:all var(--widget-transition);font-family:var(--widget-font-family);width:100%;}.restart-button.svelte-12a99c7:hover {background:var(--widget-primary-hover);}.restart-button.svelte-12a99c7:active {background:var(--widget-primary-dark);}.restart-button.svelte-12a99c7:focus-visible {outline:2px solid var(--widget-primary);outline-offset:2px;}

  /* Dark theme adjustments */[data-theme="dark"] .chat-page.svelte-12a99c7 {background:var(--widget-background);border-color:var(--widget-border);}[data-theme="dark"] .error-banner.svelte-12a99c7 {background:var(--widget-surface);border-color:var(--widget-error);}[data-theme="dark"] .maintenance-message.svelte-12a99c7 {color:var(--widget-error);}`
};
function ms(e, t) {
  Pe(t, !0), Xe(e, Yd);
  let r = I(t, "hostElement", 7), n = I(t, "ui", 7, Ct), i = I(t, "chat", 7, st), a = I(t, "config", 7, Le), s = /* @__PURE__ */ z(ae(ee.DISCONNECTED)), o = /* @__PURE__ */ z(!1), l = /* @__PURE__ */ z(null);
  const d = (u) => {
    const w = u.detail;
    w != null && w.text && typeof w.text == "string" && f(w.text);
  };
  $n(async () => {
    {
      r() && a().loadFromAttributes(r());
      return;
    }
  }), Za(() => {
    r() && r().removeEventListener("send-message", d);
  });
  async function f(u) {
  }
  var h = {
    get hostElement() {
      return r();
    },
    set hostElement(u) {
      r(u), M();
    },
    get ui() {
      return n();
    },
    set ui(u = Ct) {
      n(u), M();
    },
    get chat() {
      return i();
    },
    set chat(u = st) {
      i(u), M();
    },
    get config() {
      return a();
    },
    set config(u = Le) {
      a(u), M();
    }
  }, v = Gd(), m = F(v);
  wi(m, {
    get connectionState() {
      return g(s);
    },
    get connectionFailed() {
      return g(o);
    },
    showCloseButton: !1,
    get ui() {
      return n();
    },
    get config() {
      return a();
    }
  });
  var x = V(m, 2);
  {
    var _ = (u) => {
      var w = Wd(), D = F(w), p = F(D, !0);
      P(D), P(w), J(() => Ge(p, vs)), O(u, w);
    };
    Q(x, (u) => {
      u(_);
    });
  }
  return P(v), ln(v, (u) => A(l, u), () => g(l)), J(() => re(v, "data-theme", a().theme)), O(e, v), Fe(h);
}
Mt(["click"]);
Ve(ms, { hostElement: {}, ui: {}, chat: {}, config: {} }, [], [], !0);
const bi = {
  brand: "generic",
  primary: "#6b46c1",
  primaryHover: "#5a3aa8",
  primaryLight: "#8b5cf6",
  primaryDark: "#4c1d95",
  background: "#ffffff",
  surface: "#f9fafb",
  surfaceHover: "#f3f4f6",
  glass: "rgba(255, 255, 255, 0.85)",
  glassDark: "rgba(249, 250, 251, 0.95)",
  text: "#1f2937",
  textSecondary: "#6b7280",
  textMuted: "#9ca3af",
  textInverse: "#ffffff"
}, ii = {
  brand: "bot-brewers",
  // Bot Brewers Brand Colors (from botbrewers.ca)
  primary: "#1e5ba8",
  // Bot Blue
  primaryHover: "#0f2d5a",
  // Bot Dark Blue
  primaryLight: "#4a7dc4",
  // Lighter blue variant
  primaryDark: "#0f2d5a",
  // Bot Dark Blue
  background: "#faf8f5",
  // Bot Beige
  surface: "#ffffff",
  surfaceHover: "#f7fafc",
  glass: "rgba(250, 248, 245, 0.85)",
  glassDark: "rgba(255, 255, 255, 0.95)",
  // Text colors matched to website
  text: "#0a0a0a",
  // Near black for readability
  textSecondary: "#4a5568",
  // Medium gray
  textMuted: "#718096",
  // Light gray
  textInverse: "#ffffff",
  // Border colors
  border: "#e2e8f0",
  borderLight: "#f1f5f9",
  borderSubtle: "#f8fafc"
};
function Qd(e = bi) {
  return `/* ============================================
   Premium Design System - ${e.brand === "bot-brewers" ? "Bot Brewers Brand" : "Generic"}
   ============================================ */

:host {
  
  --widget-primary: ${e.primary};
  --widget-primary-hover: ${e.primaryHover};
  --widget-primary-light: ${e.primaryLight};
  --widget-primary-dark: ${e.primaryDark};
  
  
  --widget-gradient: linear-gradient(135deg, ${e.primary} 0%, ${e.primaryDark} 100%);
  --widget-gradient-hover: linear-gradient(135deg, ${e.primaryDark} 0%, ${e.primary} 100%);
  --widget-gradient-subtle: linear-gradient(135deg, ${e.primary}1a 0%, ${e.primaryDark}0d 100%);
  
  
  --widget-background: ${e.background};
  --widget-surface: ${e.surface};
  --widget-surface-hover: ${e.surfaceHover};
  --widget-surface-elevated: ${e.surfaceElevated || e.background};
  --widget-glass: ${e.glass};
  --widget-glass-dark: ${e.glassDark};
  --widget-glass-subtle: ${e.glass};
  
  
  --widget-text: ${e.text};
  --widget-text-secondary: ${e.textSecondary};
  --widget-text-muted: ${e.textMuted};
  --widget-text-subtle: ${e.textSubtle || e.textMuted};
  --widget-text-inverse: ${e.textInverse};
  
  
  --widget-success: #10b981;
  --widget-success-light: #34d399;
  --widget-error: #ef4444;
  --widget-error-light: #f87171;
  --widget-warning: #f59e0b;
  --widget-info: #3b82f6;

  
  --widget-accent: #f4a932;
  --widget-accent-light: #fbbf24;
  --widget-accent-dark: #d97706;
  --widget-accent-warm: #d4a574;   
  --widget-accent-warm-rgb: 212, 165, 116;  
  --widget-accent-rgb: 244, 169, 50;  

  --widget-glow-color: var(--widget-accent);
  --widget-glow-duration: 5s;
  --widget-glow-width: 3px;

  
  --widget-border: ${e.border || (e.isDark ? "#334155" : "#e2e8f0")};
  --widget-border-light: ${e.borderLight || (e.isDark ? "#475569" : "#f1f5f9")};
  --widget-border-subtle: ${e.borderSubtle || (e.isDark ? "#1e293b" : "#f8fafc")};
  --widget-border-focus: var(--widget-primary);
  
  
  --widget-primary-rgb: ${ni(e.primary) || "30, 91, 168"};

  
  --widget-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04), 0 2px 4px rgba(0, 0, 0, 0.04);
  --widget-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 4px 6px rgba(0, 0, 0, 0.04);
  --widget-shadow-md: 0 4px 8px rgba(0, 0, 0, 0.06), 0 8px 16px rgba(0, 0, 0, 0.04);
  --widget-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.06), 0 20px 25px -5px rgba(0, 0, 0, 0.08);
  --widget-shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 40px 50px -12px rgba(0, 0, 0, 0.10);
  --widget-shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.20);
  --widget-shadow-inner: inset 0 1px 3px rgba(0, 0, 0, 0.06);
  --widget-shadow-focus: 0 0 0 3px rgba(var(--widget-primary-rgb), 0.15);
  --widget-shadow-button: 0 1px 2px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.04);
  --widget-shadow-card: 0 2px 4px rgba(0, 0, 0, 0.04), 0 4px 8px rgba(0, 0, 0, 0.02);

  
  --widget-shadow-glow: 0 0 0 1px rgba(var(--widget-primary-rgb), 0.08), 0 4px 12px rgba(var(--widget-primary-rgb), 0.12);
  --widget-shadow-glow-lg: 0 0 0 1px rgba(var(--widget-primary-rgb), 0.10), 0 8px 24px rgba(var(--widget-primary-rgb), 0.18);
  --widget-shadow-bar: 0 8px 32px rgba(0, 0, 0, 0.12);  

  
  --widget-space-xs: 0.25rem;
  --widget-space-sm: 0.5rem;
  --widget-space: 0.75rem;
  --widget-space-md: 1rem;
  --widget-space-lg: 1.5rem;
  --widget-space-xl: 2rem;
  --widget-space-2xl: 3rem;
  --widget-space-3xl: 4rem;

  
  --widget-width-mobile: 100%;
  --widget-height-mobile: 100%;
  --widget-width-desktop: 400px;
  
  --widget-bar-width: 400px;
  --widget-bar-rest-opacity: 0.85;
  --widget-height-desktop: 600px;
  --widget-height-desktop-lg: 650px;
  --widget-max-height-desktop: 80vh;
  --widget-max-height-desktop-lg: 85vh;
  --widget-min-height-desktop: 450px;

  
  --widget-touch-target-min: 44px;
  
  
  --widget-radius-sm: 0.375rem;
  --widget-radius: 0.5rem;
  --widget-radius-md: 0.75rem;
  --widget-radius-lg: 1rem;
  --widget-radius-xl: 1.5rem;
  --widget-radius-2xl: 2rem;
  --widget-radius-full: 9999px;
  
  
  --widget-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'SF Pro Display', 'Inter', sans-serif;
  --widget-font-size-xs: 0.75rem;
  --widget-font-size-sm: 0.875rem;
  --widget-font-size-base: 0.9375rem;
  --widget-font-size-md: 1rem;
  --widget-font-size-lg: 1.125rem;
  --widget-font-size-xl: 1.25rem;
  --widget-font-size-2xl: 1.5rem;
  --widget-font-size-3xl: 1.875rem;
  
  
  --widget-font-weight-light: 300;
  --widget-font-weight-normal: 400;
  --widget-font-weight-medium: 500;
  --widget-font-weight-semibold: 600;
  --widget-font-weight-bold: 700;
  
  
  --widget-line-height-none: 1;
  --widget-line-height-tight: 1.25;
  --widget-line-height-snug: 1.375;
  --widget-line-height-normal: 1.5;
  --widget-line-height-relaxed: 1.625;
  --widget-line-height-loose: 2;
  
  
  --widget-letter-spacing-tighter: -0.05em;
  --widget-letter-spacing-tight: -0.025em;
  --widget-letter-spacing-normal: 0em;
  --widget-letter-spacing-wide: 0.025em;
  
  
  --widget-z-dropdown: 1000;
  --widget-z-sticky: 1020;
  --widget-z-fixed: 1030;
  --widget-z-modal-backdrop: 1040;
  --widget-z-modal: 1050;
  --widget-z-popover: 1060;
  --widget-z-tooltip: 1070;
  --widget-z-base: 1060;
  
  
  --widget-blur-sm: 8px;
  --widget-blur: 12px;
  --widget-blur-md: 16px;
  --widget-blur-lg: 24px;
  --widget-blur-xl: 32px;

  
  --widget-logo-filter: ${e.isDark ? "brightness(1.1)" : "brightness(1)"};

  
  --widget-glass-border: 1px solid rgba(255, 255, 255, 0.18);
  --widget-glass-border-dark: 1px solid rgba(255, 255, 255, 0.08);
  --widget-glass-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.1);

  
  --widget-transition-fast: 0.15s ease;
  --widget-transition: 0.2s ease;
  --widget-transition-slow: 0.3s ease;

  
  --widget-ease-spring: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --widget-ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --widget-ease-in-out-expo: cubic-bezier(0.87, 0, 0.13, 1);
}


.widget-glow-ring{position:absolute;pointer-events:none;z-index:0;overflow:visible}
.widget-glow-ring rect{fill:none;stroke:var(--widget-glow-color);stroke-width:var(--widget-glow-width);stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:14 86;filter:drop-shadow(0 0 4px var(--widget-glow-color));animation:widget-glow-trace var(--widget-glow-duration) ease-in-out infinite}

@keyframes widget-glow-trace{0%{stroke-dashoffset:136;opacity:0}10%{opacity:1}38%{opacity:1}44%{stroke-dashoffset:36;opacity:0}100%{stroke-dashoffset:36;opacity:0}}
@media (prefers-reduced-motion:reduce){.widget-glow-ring rect{animation:none;stroke-dasharray:none;opacity:.55}}


@keyframes widget-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes widget-slide-up {
  from { 
    opacity: 0; 
    transform: translateY(10px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}

@keyframes widget-bounce-in {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes widget-pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

@keyframes widget-typing-dots {
  0%, 60%, 100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-10px);
  }
}

@keyframes modernTyping {
  0%, 60%, 100% {
    transform: translateY(0) scale(1);
  }
  30% {
    transform: translateY(-2px) scale(1.1);
  }
}


@keyframes messageFadeIn {
  0% {
    opacity: 0;
    transform: translateY(8px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}


@keyframes typingPulse {
  0%, 100% {
    opacity: 0.4;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
}


@keyframes buttonPress {
  0% { transform: scale(1); }
  50% { transform: scale(0.97); }
  100% { transform: scale(1); }
}


@keyframes floatPulse {
  0%, 100% {
    box-shadow: var(--widget-shadow-lg);
  }
  50% {
    box-shadow: var(--widget-shadow-glow-lg);
  }
}


@keyframes slideUp {
  from { 
    opacity: 0; 
    transform: translateY(10px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}


.widget-glass-morphism {
  background: var(--widget-glass);
  backdrop-filter: blur(var(--widget-blur-lg));
  -webkit-backdrop-filter: blur(var(--widget-blur-lg));
  border: var(--widget-glass-border);
  box-shadow: var(--widget-glass-highlight);
}

.widget-glass-morphism-subtle {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(var(--widget-blur));
  -webkit-backdrop-filter: blur(var(--widget-blur));
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.widget-premium-gradient {
  background: var(--widget-gradient);
}

.widget-premium-shadow {
  box-shadow: var(--widget-shadow-lg);
}

.widget-hover-lift {
  transition: transform var(--widget-transition) var(--widget-ease-spring),
              box-shadow var(--widget-transition) var(--widget-ease-spring);
}

.widget-hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: var(--widget-shadow-xl);
}

.widget-hover-glow {
  transition: box-shadow var(--widget-transition) var(--widget-ease-spring);
}

.widget-hover-glow:hover {
  box-shadow: var(--widget-shadow-glow);
}


.widget-focus-ring:focus-visible {
  outline: 2px solid var(--widget-primary);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(var(--widget-primary-rgb), 0.15);
}

.widget-focus-ring:focus:not(:focus-visible) {
  outline: none;
}

.widget-text-gradient {
  background: var(--widget-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}


.widget-animate-in {
  animation: messageFadeIn 0.25s var(--widget-ease-out-expo) forwards;
}

.widget-animate-pulse {
  animation: typingPulse 1.2s ease-in-out infinite;
}


@media (max-width: 768px) {
  :host {
    --widget-space-xs: 0.125rem;
    --widget-space-sm: 0.375rem;
    --widget-space-md: 0.75rem;
    --widget-space-lg: 1rem;
    --widget-space-xl: 1.25rem;
    --widget-space-2xl: 1.75rem;
  }
}




@media (prefers-reduced-motion: reduce) {
  .widget-glass-morphism,
  .widget-glass-morphism-subtle {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}


@supports not (backdrop-filter: blur(1px)) {
  .widget-glass-morphism {
    background: var(--widget-glass-dark);
  }

  .widget-glass-morphism-subtle {
    background: rgba(255, 255, 255, 0.92);
  }
}`;
}
function Xd(e = bi) {
  return Qd(e);
}
const ws = {
  brand: "bot-brewers",
  primary: "#1e5ba8",
  // Bot Blue
  primaryHover: "#0f2d5a",
  // Bot Dark Blue
  primaryLight: "#4a7dc4",
  // Lighter blue variant
  primaryDark: "#0f2d5a",
  // Bot Dark Blue
  background: "#ffffff",
  // Pure white background
  surface: "#fafafa",
  surfaceHover: "#f5f5f5",
  glass: "rgba(255, 255, 255, 0.98)",
  glassDark: "rgba(250, 250, 250, 0.95)",
  text: "#0f172a",
  textSecondary: "#475569",
  textMuted: "#64748b",
  textInverse: "#ffffff"
}, Wi = ws, Gi = {
  brand: "generic",
  primary: "#f97316",
  primaryHover: "#ea580c",
  primaryLight: "#fb923c",
  primaryDark: "#c2410c",
  background: "#fffbf5",
  surface: "#fff7ed",
  surfaceHover: "#fed7aa",
  glass: "rgba(255, 251, 245, 0.95)",
  glassDark: "rgba(255, 247, 237, 0.95)",
  text: "#1f2937",
  textSecondary: "#6b7280",
  textMuted: "#9ca3af",
  textInverse: "#ffffff"
}, Vd = {
  brand: "generic",
  primary: "#6b7280",
  primaryHover: "#4b5563",
  primaryLight: "#9ca3af",
  primaryDark: "#374151",
  background: "#ffffff",
  surface: "#f9fafb",
  surfaceHover: "#f3f4f6",
  glass: "rgba(255, 255, 255, 0.95)",
  glassDark: "rgba(249, 250, 251, 0.95)",
  text: "#111827",
  textSecondary: "#6b7280",
  textMuted: "#9ca3af",
  textInverse: "#ffffff"
}, Kd = {
  brand: "bot-brewers",
  primary: "#f4a932",
  // Bot Gold - warm primary for dark mode
  primaryHover: "#d4a574",
  // Warm gold on hover
  primaryLight: "#fbbf24",
  // Bright gold for highlights
  primaryDark: "#b8860b",
  // Dark gold for depth
  background: "#0a0e14",
  // Deep dark (unchanged)
  surface: "#13181f",
  // Base surface
  surfaceHover: "#1a2029",
  // Hover state
  glass: "rgba(19, 24, 31, 0.65)",
  // Was 0.85
  glassDark: "rgba(26, 32, 41, 0.70)",
  // Was 0.90
  text: "#e6e8eb",
  // Primary (~13:1) - unchanged
  textSecondary: "#b0b5bc",
  // IMPROVED (~9.5:1, was #9da2a9)
  textMuted: "#8b9199",
  // IMPROVED (~6:1, was #6b7280)
  textInverse: "#0a0e14",
  // Dark text on gold buttons for contrast
  isDark: !0,
  border: "#252b34",
  // Solid neutral (was gold rgba)
  borderLight: "#363d47",
  // Medium gray
  borderSubtle: "#1c2128"
  // Very subtle
}, Zd = {
  brand: "generic",
  primary: "#14b8a6",
  primaryHover: "#0d9488",
  primaryLight: "#2dd4bf",
  primaryDark: "#0f766e",
  background: "#fafafa",
  surface: "#f0fdfa",
  surfaceHover: "#ccfbf1",
  glass: "rgba(250, 250, 250, 0.95)",
  glassDark: "rgba(240, 253, 250, 0.95)",
  text: "#134e4a",
  textSecondary: "#0f766e",
  textMuted: "#14b8a6",
  textInverse: "#ffffff"
}, Jd = {
  brand: "generic",
  primary: "#dc2626",
  primaryHover: "#b91c1c",
  primaryLight: "#ef4444",
  primaryDark: "#991b1b",
  background: "#ffffff",
  surface: "#fef2f2",
  surfaceHover: "#fee2e2",
  glass: "rgba(255, 255, 255, 0.95)",
  glassDark: "rgba(254, 242, 242, 0.95)",
  text: "#1f2937",
  textSecondary: "#6b7280",
  textMuted: "#9ca3af",
  textInverse: "#ffffff"
};
function ec(e) {
  return {
    "bot-brewers": ii,
    modern: ws,
    professional: Wi,
    corporate: Wi,
    // Alias for backward compatibility
    friendly: Gi,
    playful: Gi,
    // Alias
    minimal: Vd,
    dark: Kd,
    elegant: Zd,
    bold: Jd,
    generic: bi,
    default: ii
  }[e.toLowerCase()] || null;
}
function tc(e) {
  const t = ec(e) || ii;
  return Xd(t);
}
function yi(e, t) {
  const r = e.getAttribute("theme") || e.getAttribute("data-theme") || t;
  return tc(r);
}
function bs(e, t, r) {
  const n = e.querySelector('style[data-role="theme"]');
  n && (n.textContent = yi(t, r));
}
function ys(e, t, r) {
  const n = e.querySelector(`.${t}`);
  Cl(n, r);
}
function xs(e, t) {
  const r = e.querySelector(`.${t}`);
  Tl(r);
}
class Yi extends HTMLElement {
  constructor() {
    super(), this._app = null, this._currentTheme = "bot-brewers", this._onOpenChangeCallback = null, this._pendingOpenState = null, this._shadowRoot = this.attachShadow({ mode: "open" }), this._uiStore = es(), this._chatStore = rs(), this._configStore = os();
  }
  // Define which attributes we should observe for changes
  static get observedAttributes() {
    return ["theme", "data-theme", "accent-color", "position", "title", "client-id", "initial-message", "quick-questions", "open", "voice-input", "layout", "rest-chips", "attention-glow"];
  }
  async connectedCallback() {
    var i, a;
    const t = this.getAttribute("client-id"), r = window, n = ((i = r.AIChat) == null ? void 0 : i.clientId) || ((a = r.ChatWidget) == null ? void 0 : a.clientId);
    if (!t && !n) {
      le.error("ChatWidget", 'Configuration missing. Please set client-id attribute or window.AIChat = { clientId: "your_client_id" }');
      return;
    }
    this.mountApp();
  }
  disconnectedCallback() {
    this._app && (nr(this._app), this._app = null);
  }
  attributeChangedCallback(t, r, n) {
    if (r !== n) {
      if ((t === "theme" || t === "data-theme") && n && (this._currentTheme = n, this._configStore.updateConfig({ theme: n }, "user"), bs(this._shadowRoot, this, this._currentTheme)), t === "accent-color" && (n ? ys(this._shadowRoot, "widget-root", n) : xs(this._shadowRoot, "widget-root")), t === "client-id" && n && this._app && (le.log("ChatWidget", `Client ID changed from ${r} to ${n}, remounting widget`), nr(this._app), this._app = null, this.mountApp()), t === "layout" && this._app && (le.log("ChatWidget", `Layout changed from ${r} to ${n}, remounting widget`), nr(this._app), this._app = null, this.mountApp()), t === "title" && n && this._configStore.setUserTitle(n), t === "initial-message" && this._configStore.updateConfig({ initialMessage: n || void 0 }, "user"), t === "quick-questions")
        if (n)
          try {
            const i = JSON.parse(n);
            Array.isArray(i) ? this._configStore.setQuickQuestions(pi.validate(i, "ChatWidget")) : le.warn("ChatWidget", "quick-questions must be an array, using defaults");
          } catch {
            le.warn("ChatWidget", "Invalid quick-questions JSON, using defaults");
          }
        else
          this._configStore.setQuickQuestions(void 0);
      if (t === "open") {
        const i = n !== null;
        this._onOpenChangeCallback ? this._onOpenChangeCallback(i) : this._pendingOpenState = i;
      }
    }
  }
  setOnOpenChangeCallback(t) {
    this._onOpenChangeCallback = t, this._pendingOpenState !== null && (t(this._pendingOpenState), this._pendingOpenState = null);
  }
  mountApp() {
    const t = this.getAttribute("theme") || this.getAttribute("data-theme") || "bot-brewers";
    this._currentTheme = t;
    const r = document.createElement("div");
    r.className = "widget-root";
    const n = document.createElement("style");
    n.setAttribute("data-role", "theme"), n.textContent = yi(this, this._currentTheme), this._shadowRoot.innerHTML = "", this._shadowRoot.appendChild(n), this._shadowRoot.appendChild(r), this.getAttribute("layout");
    const i = "bubble", a = cs(this.getAttribute("rest-chips")), s = Hd(this.getAttribute("attention-glow"));
    this._app = On(ps, {
      target: r,
      props: {
        hostElement: this,
        ui: this._uiStore,
        chat: this._chatStore,
        config: this._configStore,
        layout: i,
        restChips: a,
        attentionGlow: s
      }
    });
  }
  // Public API methods for programmatic control
  open() {
    this.setAttribute("open", ""), queueMicrotask(() => {
      this.dispatchEvent(new CustomEvent("opening", { bubbles: !0, composed: !0 }));
    });
  }
  close() {
    this.removeAttribute("open"), queueMicrotask(() => {
      this.dispatchEvent(new CustomEvent("closing", { bubbles: !0, composed: !0 }));
    });
  }
  toggle() {
    this.hasAttribute("open") ? this.close() : this.open();
  }
  get isOpen() {
    return this.hasAttribute("open");
  }
}
class rc extends HTMLElement {
  constructor() {
    super(), this._app = null, this._currentTheme = "bot-brewers", this._shadowRoot = this.attachShadow({ mode: "open" }), this._uiStore = es(), this._chatStore = rs(), this._configStore = os();
  }
  // Observed attributes (no 'open' or 'position' — always visible, no floating button)
  static get observedAttributes() {
    return ["theme", "data-theme", "accent-color", "title", "client-id", "initial-message", "quick-questions"];
  }
  async connectedCallback() {
    var i, a;
    const t = this.getAttribute("client-id"), r = window, n = ((i = r.AIChat) == null ? void 0 : i.clientId) || ((a = r.ChatWidget) == null ? void 0 : a.clientId);
    if (!t && !n) {
      le.error("ChatPage", 'Configuration missing. Please set client-id attribute or window.AIChat = { clientId: "your_client_id" }');
      return;
    }
    this.mountApp();
  }
  disconnectedCallback() {
    this._app && (nr(this._app), this._app = null);
  }
  attributeChangedCallback(t, r, n) {
    if (r !== n && ((t === "theme" || t === "data-theme") && n && (this._currentTheme = n, this._configStore.updateConfig({ theme: n }, "user"), bs(this._shadowRoot, this, this._currentTheme)), t === "accent-color" && (n ? ys(this._shadowRoot, "chat-page-root", n) : xs(this._shadowRoot, "chat-page-root")), t === "client-id" && n && this._app && (le.log("ChatPage", `Client ID changed from ${r} to ${n}, remounting`), nr(this._app), this._app = null, this.mountApp()), t === "title" && n && this._configStore.setUserTitle(n), t === "initial-message" && this._configStore.updateConfig({ initialMessage: n || void 0 }, "user"), t === "quick-questions"))
      if (n)
        try {
          const i = JSON.parse(n);
          Array.isArray(i) ? this._configStore.setQuickQuestions(pi.validate(i, "ChatPage")) : le.warn("ChatPage", "quick-questions must be an array, using defaults");
        } catch {
          le.warn("ChatPage", "Invalid quick-questions JSON, using defaults");
        }
      else
        this._configStore.setQuickQuestions(void 0);
  }
  sendMessage(t) {
    this._shadowRoot && t && this.dispatchEvent(new CustomEvent("send-message", {
      detail: { text: t },
      bubbles: !1,
      composed: !1
    }));
  }
  mountApp() {
    const t = this.getAttribute("theme") || this.getAttribute("data-theme") || "bot-brewers";
    this._currentTheme = t;
    const r = document.createElement("div");
    r.className = "chat-page-root", r.style.cssText = "width: 100%; height: 100%;";
    const n = document.createElement("style");
    n.setAttribute("data-role", "theme"), n.textContent = yi(this, this._currentTheme);
    const i = document.createElement("style");
    i.textContent = ":host { display: block; width: 100%; height: 100%; box-sizing: border-box; }", this._shadowRoot.innerHTML = "", this._shadowRoot.appendChild(n), this._shadowRoot.appendChild(i), this._shadowRoot.appendChild(r), this._app = On(ms, {
      target: r,
      props: {
        hostElement: this,
        ui: this._uiStore,
        chat: this._chatStore,
        config: this._configStore
      }
    });
  }
}
customElements.get("assistant-widget") ? customElements.get("chat-widget") || customElements.define("chat-widget", Yi) : customElements.define("assistant-widget", Yi);
customElements.get("assistant-chat-page") || customElements.define("assistant-chat-page", rc);
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Qi) : Qi();
function Qi() {
  if (document.querySelector("assistant-widget, chat-widget"))
    return;
  const e = window, t = e.AIChat || e.ChatWidget;
  if (t != null && t.clientId) {
    if (t.autoInit === !1) {
      le.log("ChatWidget", "Auto-initialization disabled");
      return;
    }
    const r = document.createElement("assistant-widget");
    document.body.appendChild(r), le.log("ChatWidget", "Auto-initialized with client ID", t.clientId);
  }
}
export {
  rc as AssistantChatPage,
  Yi as ChatWidgetElement
};
