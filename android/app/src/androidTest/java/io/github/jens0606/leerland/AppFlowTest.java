package io.github.jens0606.leerland;

import static org.junit.Assert.*;

import android.app.Activity;
import android.app.Instrumentation;
import android.os.ParcelFileDescriptor;
import android.os.SystemClock;
import android.view.InputDevice;
import android.view.MotionEvent;
import android.webkit.WebView;
import androidx.test.core.app.ActivityScenario;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import androidx.test.runner.lifecycle.ActivityLifecycleMonitorRegistry;
import androidx.test.runner.lifecycle.Stage;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.Collection;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import org.json.JSONArray;
import org.json.JSONObject;
import org.json.JSONTokener;
import org.junit.Test;
import org.junit.runner.RunWith;

/**
 * Drives the real app on a tablet, as a family would use it: the first start
 * by a parent, a child writing a number with the pen and a finger, counting,
 * sums against the clock, and everything still being there after a restart.
 * Taps and strokes go through Android's input system, so the WebView sees a
 * real finger or a real pen.
 */
@RunWith(AndroidJUnit4.class)
@org.junit.FixMethodOrder(org.junit.runners.MethodSorters.NAME_ASCENDING)
public class AppFlowTest {

    private static void log(String s) {
        System.out.println("LEERLAND " + s);
    }

    private MainActivity current() {
        final MainActivity[] out = new MainActivity[1];
        InstrumentationRegistry.getInstrumentation().runOnMainSync(() -> {
            Collection<Activity> resumed = ActivityLifecycleMonitorRegistry.getInstance().getActivitiesInStage(Stage.RESUMED);
            for (Activity a : resumed) if (a instanceof MainActivity) out[0] = (MainActivity) a;
        });
        return out[0];
    }

    /** Runs JavaScript in the app's WebView and returns its (JSON) result. */
    private String eval(String js) throws Exception {
        final String[] out = new String[1];
        CountDownLatch latch = new CountDownLatch(1);
        MainActivity a = current();
        if (a == null) return null;
        a.runOnUiThread(() -> {
            WebView w = a.getBridge().getWebView();
            w.evaluateJavascript("(function(){try{var L=window.__leerland;" + js + "}catch(e){return 'JSERR '+e.message}})()", v -> {
                out[0] = v;
                latch.countDown();
            });
        });
        return latch.await(20, TimeUnit.SECONDS) ? out[0] : null;
    }

    /**
     * The value of a JavaScript expression, as text: a string as it is, anything
     * else as JSON, and null for null, undefined or a page that is not there yet.
     * A script error comes back as "JSERR " and its message.
     */
    private String get(String expr) throws Exception {
        String outer = eval("var r=(" + expr + ");return JSON.stringify(r===undefined?null:r);");
        if (outer == null || "null".equals(outer)) return null;
        Object text = new JSONTokener(outer).nextValue();
        if (!(text instanceof String)) return null;
        String json = (String) text;
        if (json.startsWith("JSERR")) return json;
        Object o = new JSONTokener(json).nextValue();
        return o == null || o == JSONObject.NULL ? null : String.valueOf(o);
    }

    /** As get(), but a script error stops the test and says what went wrong. */
    private String need(String what, String expr) throws Exception {
        String v = get(expr);
        if (v != null && v.startsWith("JSERR")) fail(what + ": " + v + ". " + page());
        return v;
    }

    private String page() throws Exception {
        return "Screen: " + get("(document.getElementById('app')?document.getElementById('app').dataset.screen:'?')+' :: '+(document.body?document.body.innerText.replace(/\\s+/g,' ').slice(0,400):'no body')");
    }

    /** Waits until the JavaScript expression is truthy; returns its value as text ("true" for an object). */
    private String waitFor(String what, String expr, long timeoutMs) throws Exception {
        long end = System.currentTimeMillis() + timeoutMs;
        String v = null;
        while (System.currentTimeMillis() < end) {
            v = get("(function(){var r=(" + expr + ");return r?((typeof r==='string'||typeof r==='number')?r:true):null})()");
            if (v != null && !v.startsWith("JSERR") && !"false".equals(v) && !"0".equals(v) && !v.isEmpty()) return v;
            Thread.sleep(200);
        }
        fail("Timed out waiting for " + what + " (last: " + v + "). " + page());
        return null;
    }

    private void waitScreen(String name) throws Exception {
        waitFor("the " + name + " screen", "document.getElementById('app').dataset.screen==='" + name + "'", 30_000);
    }

    private String shell(String cmd) throws Exception {
        ParcelFileDescriptor fd = InstrumentationRegistry.getInstrumentation().getUiAutomation().executeShellCommand(cmd);
        StringBuilder sb = new StringBuilder();
        try (BufferedReader r = new BufferedReader(new InputStreamReader(new ParcelFileDescriptor.AutoCloseInputStream(fd)))) {
            String line;
            while ((line = r.readLine()) != null) sb.append(line).append('\n');
        }
        return sb.toString();
    }

    /** Waits until the app's own window is the one in front (it takes the touches). */
    private void awaitFront() throws Exception {
        Instrumentation inst = InstrumentationRegistry.getInstrumentation();
        final boolean[] front = new boolean[1];
        for (int i = 0; i < 40; i++) {
            MainActivity a = current();
            if (a != null) inst.runOnMainSync(() -> front[0] = a.hasWindowFocus());
            if (front[0]) return;
            Thread.sleep(250);
        }
        log("the app's window is not in front");
    }

    /**
     * Sends one stroke through Android's input system exactly as a real S Pen or finger would.
     * Positions are in the page's own (CSS) pixels: [[x, y], [x, y], ...].
     */
    private long stroke(int toolType, double[][] pts) throws Exception {
        for (int attempt = 1; ; attempt++) {
            awaitFront();
            try {
                return strokeOnce(toolType, pts);
            } catch (IllegalArgumentException | SecurityException e) {
                // Something of the system lay over the app at that moment, so Android refused the touch.
                log("touch refused (try " + attempt + "): " + e.getMessage() + " :: " + focus());
                if (attempt >= 4) throw e;
                shell("am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS");
                shell("cmd statusbar collapse");
                Thread.sleep(2500);
            }
        }
    }

    /**
     * Two fingers on the screen at the very same moment, one on each point: down together, up together.
     * (Two children touch their own halves of the tablet at once.)
     */
    private void tapTwo(double[] a, double[] b) throws Exception {
        awaitFront();
        Instrumentation inst = InstrumentationRegistry.getInstrumentation();
        MainActivity act = current();
        final int[] loc = new int[2];
        inst.runOnMainSync(() -> act.getBridge().getWebView().getLocationOnScreen(loc));
        float dpr = Float.parseFloat(get("String(window.devicePixelRatio)"));
        MotionEvent.PointerProperties[] props = new MotionEvent.PointerProperties[2];
        MotionEvent.PointerCoords[] coords = new MotionEvent.PointerCoords[2];
        for (int i = 0; i < 2; i++) {
            props[i] = new MotionEvent.PointerProperties();
            props[i].id = i;
            props[i].toolType = MotionEvent.TOOL_TYPE_FINGER;
            coords[i] = new MotionEvent.PointerCoords();
            coords[i].x = loc[0] + (float) (i == 0 ? a[0] : b[0]) * dpr;
            coords[i].y = loc[1] + (float) (i == 0 ? a[1] : b[1]) * dpr;
            coords[i].pressure = 1f;
            coords[i].size = 1f;
        }
        long down = SystemClock.uptimeMillis();
        int[] actions = {
            MotionEvent.ACTION_DOWN,
            MotionEvent.ACTION_POINTER_DOWN | (1 << MotionEvent.ACTION_POINTER_INDEX_SHIFT),
            MotionEvent.ACTION_POINTER_UP | (1 << MotionEvent.ACTION_POINTER_INDEX_SHIFT),
            MotionEvent.ACTION_UP,
        };
        int[] counts = {1, 2, 2, 1};
        for (int i = 0; i < actions.length; i++) {
            MotionEvent ev = MotionEvent.obtain(down, SystemClock.uptimeMillis(), actions[i], counts[i], props, coords, 0, 0, 1f, 1f, 0, 0, InputDevice.SOURCE_TOUCHSCREEN, 0);
            try {
                inst.sendPointerSync(ev);
            } finally {
                ev.recycle();
            }
            Thread.sleep(i == 1 ? 60 : 30);
        }
        Thread.sleep(250);
    }

    /**
     * A touch on something that reacts at once (as soon as the finger is down): there is no "click" to wait for,
     * and the screen may change in a way that covers the thing (the end of a match).
     */
    private void touch(String selector, int toolType) throws Exception {
        double[] c = centreOf(selector);
        stroke(toolType, new double[][] {{c[0], c[1]}});
        Thread.sleep(200);
    }

    /** The middle of what the selector finds on the page (the last one), as x,y in page pixels. */
    private double[] centreOf(String selector) throws Exception {
        String sel = selector.replace("\\", "\\\\").replace("'", "\\'");
        String at = waitFor("something to touch: " + selector, "(function(){var all=document.querySelectorAll('" + sel + "');var e=all[all.length-1];if(!e||e.disabled)return null;var r=e.getBoundingClientRect();if(r.width<=0)return null;return Math.round(r.left+r.width/2)+','+Math.round(r.top+r.height/2)})()", 30_000);
        String[] q = at.split(",");
        return new double[] {Double.parseDouble(q[0]), Double.parseDouble(q[1])};
    }

    /** Which window Android is sending the touches to (for the log, when something goes wrong). */
    private String focus() throws Exception {
        StringBuilder seen = new StringBuilder();
        for (String l : shell("dumpsys window windows").split("\n")) {
            if (l.contains("mCurrentFocus") || l.contains("mFocusedApp")) seen.append(l.trim()).append(" ; ");
        }
        return seen.toString();
    }

    /** One stroke: down at the first point, along the others, up at the last. Returns how long the pen or finger was down (ms). */
    private long strokeOnce(int toolType, double[][] pts) throws Exception {
        Instrumentation inst = InstrumentationRegistry.getInstrumentation();
        MainActivity a = current();
        final int[] loc = new int[2];
        inst.runOnMainSync(() -> a.getBridge().getWebView().getLocationOnScreen(loc));
        float dpr = Float.parseFloat(get("String(window.devicePixelRatio)"));
        int source = toolType == MotionEvent.TOOL_TYPE_STYLUS
            ? (InputDevice.SOURCE_STYLUS | InputDevice.SOURCE_TOUCHSCREEN) : InputDevice.SOURCE_TOUCHSCREEN;
        long down = SystemClock.uptimeMillis();
        int last = pts.length - 1;
        for (int i = 0; i <= last + 1; i++) {
            double[] q = pts[Math.min(i, last)];
            int action = i == 0 ? MotionEvent.ACTION_DOWN : i == last + 1 ? MotionEvent.ACTION_UP : MotionEvent.ACTION_MOVE;
            MotionEvent.PointerProperties pp = new MotionEvent.PointerProperties();
            pp.id = 0;
            pp.toolType = toolType;
            MotionEvent.PointerCoords pc = new MotionEvent.PointerCoords();
            pc.x = loc[0] + (float) q[0] * dpr;
            pc.y = loc[1] + (float) q[1] * dpr;
            pc.pressure = 1f;
            pc.size = 1f;
            MotionEvent ev = MotionEvent.obtain(down, SystemClock.uptimeMillis(), action, 1,
                new MotionEvent.PointerProperties[] {pp}, new MotionEvent.PointerCoords[] {pc}, 0, 0, 1f, 1f, 0, 0, source, 0);
            try {
                inst.sendPointerSync(ev);
            } catch (IllegalArgumentException | SecurityException e) {
                if (i > 0) {
                    MotionEvent cancel = MotionEvent.obtain(down, SystemClock.uptimeMillis(), MotionEvent.ACTION_CANCEL, 1,
                        new MotionEvent.PointerProperties[] {pp}, new MotionEvent.PointerCoords[] {pc}, 0, 0, 1f, 1f, 0, 0, source, 0);
                    try { inst.sendPointerSync(cancel); } catch (RuntimeException ignored) { }
                    cancel.recycle();
                }
                throw e;
            } finally {
                ev.recycle();
            }
            if (i <= last) Thread.sleep(pts.length > 1 ? 12 : 40);
        }
        long held = SystemClock.uptimeMillis() - down;
        Thread.sleep(150);
        return held;
    }

    /**
     * A real tap with a finger on the middle of what the selector finds (the last one, if there are several).
     * The build machine's tablet is slow: now and then it holds a tap so long that Android takes it for a
     * long press, which presses nothing. So the tap is checked, and made again if it did not arrive.
     */
    private void tap(String selector) throws Exception {
        tap(selector, MotionEvent.TOOL_TYPE_FINGER);
    }

    /**
     * A game of a big island, a tool of the farm and a story sit in an area of their own: the area is opened first, by a tap on its tab,
     * as a child would do. Nothing happens when the thing is already on the screen.
     */
    private void openAreaOf(String selector) throws Exception {
        String tab = null;
        if (selector.startsWith("[data-game=\"")) {
            waitFor("the game " + selector, "document.querySelector('" + selector + "')", 30_000);
            String area = get("(function(){var e=document.querySelector('" + selector + "');return e.hidden&&e.dataset.area?e.dataset.area:null})()");
            if (area != null) tab = "[data-action=\"area\"][data-area=\"" + area + "\"]";
        } else if (selector.startsWith(".farm-tool[data-tool=\"")) {
            String tool = selector.substring(selector.indexOf('"') + 1, selector.lastIndexOf('"'));
            String area = "workers".equals(tool) || "jobs".equals(tool) ? "work" : "build";
            String find = ".farm-tab[data-tab=\"" + area + "\"]";
            waitFor("the tab " + area, "document.querySelector('" + find + "')", 30_000);
            if (!"true".equals(get("String(document.querySelector('" + find + "').classList.contains('on'))"))) tab = find;
        } else if (selector.startsWith("[data-setting=\"music\"]")) {
            tab = ".parents-tabs [data-tab=\"sound\"]";
        }
        if (tab != null) tap(tab, MotionEvent.TOOL_TYPE_FINGER);
    }

    /** The same tap, with a finger or with the pen. */
    private void tap(String selector, int toolType) throws Exception {
        openAreaOf(selector);
        String sel = selector.replace("\\", "\\\\").replace("'", "\\'");
        String find = "var all=document.querySelectorAll('" + sel + "');var e=all[all.length-1];";
        // It must be there, be switched on, and be the thing a finger would really touch at that spot
        // (not hidden under a pop-up that is still closing, for example).
        String where = "(function(){" + find
            + "if(!e||e.disabled)return null;e.scrollIntoView({block:'center'});var r=e.getBoundingClientRect();if(r.width<=0)return null;"
            + "var x=Math.round(r.left+r.width/2),y=Math.round(r.top+r.height/2);var top=document.elementFromPoint(x,y);"
            + "if(!top||!(top===e||e.contains(top)))return null;return x+','+y})()";
        for (int attempt = 1; ; attempt++) {
            // Wait until it stands still.
            String at = waitFor("something to tap: " + selector, where, 30_000);
            for (int i = 0; i < 20; i++) {
                Thread.sleep(120);
                String again = waitFor("something to tap: " + selector, where, 30_000);
                if (again.equals(at)) break;
                at = again;
            }
            need("watching the tap", "(function(){" + find + "window.__tap=0;if(e)e.addEventListener('click',function(){window.__tap=1},{capture:true,once:true});return 1})()");
            String[] q = at.split(",");
            double x = Double.parseDouble(q[0]), y = Double.parseDouble(q[1]);
            long held = stroke(toolType, new double[][] {{x, y}});
            boolean arrived = false;
            for (int i = 0; i < 10 && !arrived; i++) {
                arrived = "1".equals(get("window.__tap"));
                if (!arrived) Thread.sleep(100);
            }
            if (arrived) break;
            log("the tap on " + selector + " at " + at + " did not arrive (try " + attempt + "; the finger was down for " + held + " ms) :: " + focus());
            if (attempt >= 4) fail("Tapping " + selector + " does nothing. " + page());
        }
        Thread.sleep(200);
    }

    /** Taps the keys of the number pad that is on the screen. */
    private void typeOnPad(String digits) throws Exception {
        for (char d : digits.toCharArray()) {
            String index = d == '0' ? "11" : String.valueOf(d - '0');
            tap(".pad .key:nth-child(" + index + ")");
        }
    }

    /** Writes what is on the tracing screen, one stroke after the other. */
    private void write(int toolType) throws Exception {
        waitFor("the letter to be ready for writing", "L.trace && L.trace.busy===false && !L.trace.done", 40_000);
        JSONArray strokes = new JSONArray(need("the path of the letter", "L.trace.path()"));
        for (int s = 0; s < strokes.length(); s++) {
            JSONArray pts = strokes.getJSONArray(s);
            int n = pts.length();
            java.util.ArrayList<double[]> list = new java.util.ArrayList<>();
            for (int i = 0; i < n; i += 2) list.add(new double[] {pts.getJSONObject(i).getDouble("x"), pts.getJSONObject(i).getDouble("y")});
            list.add(new double[] {pts.getJSONObject(n - 1).getDouble("x"), pts.getJSONObject(n - 1).getDouble("y")});
            stroke(toolType, list.toArray(new double[0][]));
        }
    }

    /** Answers the question on the screen with real taps; returns false when the round is over. */
    private boolean answer() throws Exception {
        waitFor("a question or the end of the round", "L.q && (L.q.finished || document.querySelector('[data-option], .q-answers .pad:not(.off), .pay-tray:not(.off) .pay-piece, .pair-tray:not(.off):not(.busy) .ntile, .sort-item, .mem-card, .mem-eye, .maze, .rb-op, .ear-card, .wtray:not(.off) .wtile, .gap-option'))", 40_000);
        JSONObject q = new JSONObject(need("the question", "L.q"));
        if (q.getBoolean("finished")) return false;
        int index = q.getInt("index");
        if ("choice".equals(q.getString("kind"))) tap("[data-option=\"" + q.getInt("correct") + "\"]");
        else if ("custom".equals(q.getString("kind")) && "money".equals(q.getString("game"))) pay(q.getString("correct"), index % 2 == 0 ? MotionEvent.TOOL_TYPE_FINGER : MotionEvent.TOOL_TYPE_STYLUS);
        else if ("custom".equals(q.getString("kind")) && "puzzles".equals(q.getString("game"))) pair(q.getString("correct"), index % 2 == 0 ? MotionEvent.TOOL_TYPE_STYLUS : MotionEvent.TOOL_TYPE_FINGER);
        else if ("custom".equals(q.getString("kind")) && q.getString("correct").matches("^(sort|pairs|gone|maze|robot|hear|sentence|gap):.*")) think(q.getString("correct"), index % 2 == 0 ? MotionEvent.TOOL_TYPE_STYLUS : MotionEvent.TOOL_TYPE_FINGER);
        else {
            typeOnPad(String.valueOf(q.getInt("correct")));
            tap(".q-answers .pad .key.ok");
        }
        try {
            waitFor("the next question", "L.q && (L.q.finished || L.q.index!==" + index + ")", 30_000);
        } catch (AssertionError e) {
            String maze = get("(function(){var m=document.querySelector('.maze');return m?('maze head '+m.dataset.head+' moves '+m.dataset.moves+' trace '+m.dataset.trace+' dpr '+devicePixelRatio+' inner '+innerWidth+'x'+innerHeight+' scroll '+scrollX+','+scrollY+' vv '+(window.visualViewport?visualViewport.offsetLeft+','+visualViewport.offsetTop+','+visualViewport.scale:'')+' box '+JSON.stringify(m.getBoundingClientRect())+' hash '+location.hash+' locked '+(L.q&&L.q.locked)):'no maze on screen, hash '+location.hash})()");
            throw new AssertionError(e.getMessage() + " :: " + maze + " :: wanted " + q.getString("correct"), e);
        }
        return true;
    }

    private int paid() throws Exception {
        return Integer.parseInt(need("the money put down", "document.querySelector('.pay-pile').dataset.total"));
    }

    /** Pays at the shop: taps coins and notes until the price is on the counter, then the tick. */
    private void pay(String correct, int toolType) throws Exception {
        int price = Integer.parseInt(correct.split(":")[1]);
        waitFor("coins to pay with", "document.querySelector('.pay-tray:not(.off) .pay-piece')", 20_000);
        JSONArray pieces = new JSONArray(need("the coins and notes", "JSON.stringify(Array.prototype.map.call(document.querySelectorAll('.pay-tray .pay-piece'),function(e){return Number(e.dataset.money)}).sort(function(a,b){return b-a}))"));
        int left = price - paid();
        int guard = 0;
        while (left > 0) {
            int coin = 0;
            for (int i = 0; i < pieces.length() && coin == 0; i++) if (pieces.getInt(i) <= left) coin = pieces.getInt(i);
            assertTrue("there is a coin for the " + left + " cents that are left", coin > 0);
            int before = paid();
            tap(".pay-tray .pay-piece[data-money=\"" + coin + "\"]", toolType);
            waitFor("the coin to be on the counter", "Number(document.querySelector('.pay-pile').dataset.total)===" + (before + coin), 10_000);
            left -= coin;
            if (++guard > 20) fail("paying " + price + " does not end");
        }
        // The tick; that it was right shows in the stars of the round (the mark itself is gone in a moment).
        tap(".pay-ok", toolType);
    }

    /** The two number tiles that belong together, one after the other. */
    private void pair(String correct, int toolType) throws Exception {
        String[] ij = correct.split(":")[1].split(",");
        tap(".pair-tray .ntile[data-i=\"" + ij[0] + "\"]", toolType);
        waitFor("the first tile to be held", "document.querySelector('.ntile.on')", 10_000);
        tap(".pair-tray .ntile[data-i=\"" + ij[1] + "\"]", toolType);
    }

    /**
     * The thinking games that are not answered with one tap: things into baskets, pairs of cards,
     * "which one is gone?", a way drawn through a maze, a program for the robot. `correct` is what
     * the app says the answer is (see tests/browser/lib.cjs).
     */
    private void think(String correct, int toolType) throws Exception {
        String kind = correct.substring(0, correct.indexOf(':'));
        String rest = correct.substring(correct.indexOf(':') + 1);
        int other = toolType == MotionEvent.TOOL_TYPE_STYLUS ? MotionEvent.TOOL_TYPE_FINGER : MotionEvent.TOOL_TYPE_STYLUS;
        if ("sort".equals(kind)) {
            String[] baskets = rest.split(",");
            // (after the last thing the next question may be there already, when the build machine's tablet stood still for a moment)
            String over = "(!L.q || L.q.finished || L.q.index!==" + need("the number of the question", "L.q.index") + ")";
            for (int i = 0; i < baskets.length; i++) {
                // every other thing with the other hand: pen and finger both sort
                int tool = i % 2 == 0 ? toolType : other;
                tap(".sort-tray .sort-item[data-i=\"" + i + "\"]", tool);
                waitFor("the thing to be picked up", "document.querySelector('.sort-item.on[data-i=\"" + i + "\"]')", 10_000);
                tap(".basket[data-basket=\"" + baskets[i] + "\"]", tool);
                try {
                    waitFor("the thing to lie in its basket", "document.querySelector('.basket[data-basket=\"" + baskets[i] + "\"] .sort-item.placed[data-i=\"" + i + "\"]') || " + over, 10_000);
                } catch (AssertionError e) {
                    // what the app thinks is going on, for the log
                    throw new AssertionError(e.getMessage() + " :: thing " + i + " of " + correct + " :: " + get("JSON.stringify({q:L.q,held:(document.querySelector('.sort-item.on')||{dataset:{}}).dataset.i,inTray:document.querySelectorAll('.sort-tray .sort-item').length,placed:Array.prototype.map.call(document.querySelectorAll('.sort-item.placed'),function(x){return x.dataset.i+'>'+x.closest('.basket').dataset.basket}).join(' '),sounds:L.sfx.slice(-10).join(' ')})"));
                }
            }
        } else if ("pairs".equals(kind)) {
            String[] cards = rest.split(",");
            // (after the last pair the next question may be there already)
            String over = "(!L.q || L.q.finished || L.q.correct!=='" + correct + "')";
            for (int id = 0; id < cards.length / 2; id++) {
                for (int i = 0; i < cards.length; i++) {
                    if (Integer.parseInt(cards[i]) != id) continue;
                    tap(".mem-card[data-i=\"" + i + "\"]", i % 2 == 0 ? toolType : other);
                    waitFor("the card to be turned over", "document.querySelector('.mem-card.up[data-i=\"" + i + "\"]') || " + over, 10_000);
                }
                waitFor("the pair to stay open", "document.querySelectorAll('.mem-card.matched').length>=" + (2 * (id + 1)) + " || " + over, 10_000);
            }
        } else if ("gone".equals(kind)) {
            tap(".mem-eye", toolType);
            waitFor("the choices", "document.querySelector('.mem-options:not([hidden])') && !document.querySelector('.mem-row.hidden')", 15_000);
            tap(".mem-options [data-option=\"" + rest + "\"]", other);
        } else if ("maze".equals(kind)) {
            // The question card may still be settling (an entrance animation): the maze is measured once it stands still.
            String mazeBox = "(function(){var m=document.querySelector('.maze');var r=m.getBoundingClientRect();return JSON.stringify([r.left,r.top,r.width,r.height,Number(m.dataset.w),Number(m.dataset.h)])})()";
            String before = need("where the maze is", mazeBox);
            for (int settle = 0; settle < 20; settle++) {
                Thread.sleep(300);
                String after = need("where the maze is", mazeBox);
                if (after.equals(before)) break;
                before = after;
            }
            JSONArray box = new JSONArray(need("where the maze is", mazeBox));
            double left = box.getDouble(0), top = box.getDouble(1), cw = box.getDouble(2) / box.getInt(4), ch = box.getDouble(3) / box.getInt(5);
            String[] cells = rest.split(" ");
            // One long stroke through the middle of every square of the way, with a point in between.
            java.util.List<double[]> pts = new java.util.ArrayList<>();
            double px = 0, py = 0;
            for (int i = 0; i < cells.length; i++) {
                String[] xy = cells[i].split("\\.");
                double x = left + (Integer.parseInt(xy[0]) + 0.5) * cw, y = top + (Integer.parseInt(xy[1]) + 0.5) * ch;
                if (i > 0) pts.add(new double[] {(px + x) / 2, (py + y) / 2});
                pts.add(new double[] {x, y});
                px = x;
                py = y;
            }
            stroke(toolType, pts.toArray(new double[0][]));
        } else if ("hear".equals(kind)) {
            // English island, for those who cannot read: a card with an ear is chosen, the green button says "this one".
            tap(".ear-card[data-i=\"" + rest + "\"]", toolType);
            waitFor("the card to be chosen", "document.querySelector('.ear-card.on[data-i=\"" + rest + "\"]')", 10_000);
            tap(".ear-ok", other);
        } else if ("sentence".equals(kind)) {
            String[] words = rest.split("\\|");
            for (int i = 0; i < words.length; i++) {
                need("the tile of the next word", "(function(){var all=document.querySelectorAll('.wtile');for(var k=0;k<all.length;k++)all[k].removeAttribute('data-next');"
                    + "var free=document.querySelectorAll('.wtile:not(.used)');for(var j=0;j<free.length;j++)if(free[j].dataset.word===" + JSONObject.quote(words[i]) + "){free[j].setAttribute('data-next','1');return 1}return null})()");
                tap(".wtile[data-next]", i % 2 == 0 ? toolType : other);
                waitFor("the word to stand in the sentence", "document.querySelectorAll('.sentence-line .sword').length===" + (i + 1), 10_000);
            }
        } else if ("gap".equals(kind)) {
            need("the word that fits", "(function(){var all=document.querySelectorAll('.gap-option');for(var k=0;k<all.length;k++)if(all[k].dataset.word===" + JSONObject.quote(rest) + "){all[k].setAttribute('data-next','1');return 1}return null})()");
            tap(".gap-option[data-next]", toolType);
        } else {
            String[] program = rest.split(",");
            for (int i = 0; i < program.length; i++) {
                String op = program[i].replaceAll("\\d", "");
                int times = program[i].length() > op.length() ? Integer.parseInt(program[i].substring(op.length())) : 1;
                tap(".rb-op[data-op=\"" + op + "\"]", i % 2 == 0 ? toolType : other);
                waitFor("the arrow in the program", "document.querySelectorAll('.rb-slot.full').length===" + (i + 1), 10_000);
                for (int k = 1; k < times; k++) {
                    tap(".rb-slot[data-slot=\"" + i + "\"]", toolType);
                    waitFor("the arrow to be done " + (k + 1) + " times", "document.querySelector('.rb-program').dataset.program.split(',')[" + i + "]==='" + op + (k + 1) + "'", 10_000);
                }
            }
            assertEquals("the program is the one that was tapped", rest, get("document.querySelector('.rb-program').dataset.program"));
            tap(".rb-go", toolType);
        }
    }

    /** Opens a question game at a given step of difficulty. */
    private void openAt(String game, int tier) throws Exception {
        // (setting the address the game is on already opens nothing: go by way of the map)
        if (("#/game/" + game).equals(get("location.hash"))) {
            eval("location.hash='#/map';return 1;");
            waitScreen("map");
        }
        eval("L.q=null;return 1;");
        eval("L.tier=" + tier + ";location.hash='#/game/" + game + "';return 1;");
        waitFor("the game " + game, "L.q && L.q.game==='" + game + "' && !L.q.finished", 30_000);
        eval("L.tier=0;return 1;");
    }

    private int placed() throws Exception {
        return Integer.parseInt(need("the letters placed so far", "document.querySelectorAll('.slot.filled, .slot.shown').length"));
    }

    /**
     * Puts the next letter of the word in its box: a tap on its tile, or the tile dragged up to the word.
     * Checked by its result (a tile that has been placed is switched off and gives no "click").
     */
    private void placeNext(int toolType, boolean drag) throws Exception {
        String where = "(function(){var s=document.querySelector('.slots');var t=document.querySelector('.tray:not(.off)');if(!s||!t||!L.q||L.q.finished)return null;"
            + "var w=s.dataset.word;var n=document.querySelectorAll('.slot.filled, .slot.shown').length;if(n>=w.length)return null;"
            + "var e=t.querySelector('.ltile[data-letter=\"'+w[n]+'\"]:not(.used)');if(!e)return null;var r=e.getBoundingClientRect();var q=s.getBoundingClientRect();"
            + "return Math.round(r.left+r.width/2)+','+Math.round(r.top+r.height/2)+','+Math.round(q.left+q.width/2)+','+Math.round(q.top+q.height/2)})()";
        for (int attempt = 1; ; attempt++) {
            int before = placed();
            String at = waitFor("the tile of the next letter", where, 30_000);
            Thread.sleep(150);
            at = waitFor("the tile of the next letter", where, 30_000);
            String[] q = at.split(",");
            double x = Double.parseDouble(q[0]), y = Double.parseDouble(q[1]), sx = Double.parseDouble(q[2]), sy = Double.parseDouble(q[3]);
            double[][] pts;
            if (drag) {
                pts = new double[13][];
                for (int i = 0; i <= 12; i++) pts[i] = new double[] {x + (sx - x) * i / 12.0, y + (sy - y) * i / 12.0};
            } else pts = new double[][] {{x, y}};
            long held = stroke(toolType, pts);
            boolean landed = false;
            for (int i = 0; i < 15 && !landed; i++) {
                landed = placed() > before;
                if (!landed) Thread.sleep(100);
            }
            if (landed) return;
            log("the letter tile at " + at + " did not land (try " + attempt + "; down for " + held + " ms) :: " + focus());
            if (attempt >= 4) fail("A letter tile cannot be placed. " + page());
        }
    }

    /** Builds the word on the screen from its tiles; returns false when the round is over. */
    private boolean buildWord(int toolType) throws Exception {
        waitFor("letter tiles or the end of the round", "L.q && (L.q.finished || document.querySelector('.tray:not(.off) .ltile'))", 40_000);
        JSONObject q = new JSONObject(need("the question", "L.q"));
        if (q.getBoolean("finished")) return false;
        int index = q.getInt("index");
        int length = q.getString("correct").length();
        while (placed() < length) placeNext(toolType, false);
        waitFor("the next word", "L.q && (L.q.finished || L.q.index!==" + index + ")", 40_000);
        return true;
    }

    /** Writes a word freehand on the board of "write it yourself" (or another word, for a wrong try) and presses Done. */
    private void writeFree(int toolType, boolean right) throws Exception {
        waitFor("the board", "L.freehand && document.querySelector('svg.free-board')", 30_000);
        String js = "(function(){var f=L.freehand;var w=f.word;if(!" + right + ")w=w.split('').map(function(c){return c==='x'?'o':'x'}).join('');"
            + "var b=document.querySelector('svg.free-board').getBoundingClientRect();var k=Math.min(b.width/f.width,b.height/f.height);"
            + "var ox=b.left+(b.width-f.width*k)/2,oy=b.top+(b.height-f.height*k)/2;"
            + "return JSON.stringify(f.sample(w).map(function(s){return s.filter(function(p,i){return i%2===0||i===s.length-1}).map(function(p){return [ox+p.x*k,oy+p.y*k]})}))})()";
        JSONArray strokes = new JSONArray(need("the strokes of the word", js));
        for (int s = 0; s < strokes.length(); s++) {
            JSONArray pts = strokes.getJSONArray(s);
            double[][] list = new double[pts.length()][];
            for (int i = 0; i < pts.length(); i++) list[i] = new double[] {pts.getJSONArray(i).getDouble(0), pts.getJSONArray(i).getDouble(1)};
            stroke(toolType, list);
        }
        tap("[data-action=\"free-done\"]");
    }

    private void start() throws Exception {
        waitFor("the app to start", "window.__leerland && window.__leerland.ready", 90_000);
        // the lessons of the tutor are tested in the browser; here they would only be in the way
        eval("localStorage.setItem('leerland-lessons','off');localStorage.setItem('leerland-unlock-all','yes');localStorage.setItem('leerland-grow','0');localStorage.setItem('leerland-maps','off');return 1;");
        awaitFront();
    }

    /**
     * Called before a test closes the app. The emulator of the build machine has no sound card,
     * and it stops altogether when an app is closed in the middle of a sound; so the app is
     * asked to be quiet first.
     */
    private void hush() {
        try {
            eval("if(L&&L.hush)L.hush();return 1;");
            Thread.sleep(800);
            log("quiet before closing; sound output: " + get("L.audioState()"));
        } catch (Exception e) {
            log("could not hush: " + e);
        }
    }

    @Test
    public void t01_theVoiceIsInsideTheApp() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                for (String lang : new String[] {"af", "en"}) {
                    eval("window.__v=null;fetch('voice/" + lang + ".json').then(function(r){return r.json()}).then(function(j){window.__v=Object.keys(j.clips).length+' clips, '+j.voice}).catch(function(e){window.__v='ERR '+e});return 1;");
                    String n = waitFor("the " + lang + " voice index", "window.__v", 30_000);
                    log("voice " + lang + ": " + n);
                    assertFalse("voice index: " + n, n.contains("ERR"));
                    assertTrue("clips: " + n, Integer.parseInt(n.split(" ")[0]) > 300);
                }
                String version = get("document.documentElement.lang + ' / ' + navigator.userAgent.replace(/.*Chrome\\//,'Chrome ').split(' ').slice(0,2).join(' ')");
                log("language and WebView: " + version);
            } finally {
                hush();
            }
        }
    }

    @Test
    public void t02_firstStart_aChildWritesANumberWithPenAndFinger() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                waitScreen("welcome");
                tap("[data-lang=\"af\"]");
                tap(".welcome .btn.primary");
                typeOnPad("2580");
                Thread.sleep(500);
                typeOnPad("2580");
                waitScreen("parents");

                // A parent adds two children (the name is typed with the tablet's keyboard; here it is filled in).
                for (String[] child : new String[][] {{"Toets", "lion"}, {"Maatjie", "zebra"}}) {
                    tap(".add-child");
                    waitFor("the new-child form", "document.querySelector('.name-input')", 15_000);
                    eval("var i=document.querySelector('.name-input');i.value='" + child[0] + "';i.dispatchEvent(new Event('input',{bubbles:true}));return 1;");
                    tap(".edit-dialog [data-grade=\"1\"]");
                    tap("[data-animal=\"" + child[1] + "\"]");
                    tap(".edit-dialog .btn.primary");
                    waitFor("the child in the list", "[].some.call(document.querySelectorAll('.child-name'),function(e){return e.textContent==='" + child[0] + "'})", 15_000);
                }
                tap(".topbar .back");
                waitScreen("profiles");

                tap(".profile-card:nth-of-type(1)");
                waitScreen("start");
                tap("[data-age=\"1\"]");
                tap("[data-challenge=\"gentle\"]");
                tap(".btn.play");
                waitScreen("map");
                tap("[data-island=\"maths\"]");
                waitScreen("island");
                tap("[data-game=\"digits\"]");
                waitFor("the list of numbers", "document.querySelector('.tile-grid.digits')", 15_000);
                tap("[data-item=\"2\"]");
                waitFor("the writing screen", "L.trace && L.trace.item==='2'", 15_000);
                assertEquals("guided", get("L.trace.mode"));

                write(MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the second go", "L.trace && L.trace.pass===1", 20_000);
                log("the pen wrote the number");
                write(MotionEvent.TOOL_TYPE_FINGER);
                waitFor("the stars", "document.querySelector('.results')", 30_000);
                log("a finger wrote the number; stars: " + get("L.earned()"));
                assertTrue(Integer.parseInt(get("L.earned()")) >= 1);

                // After real touches the sound is on, and the voice really played its clips.
                String played = waitFor("the voice to have played", "L.played.length>0 && L.played.join(' | ')", 20_000);
                log("audio " + get("L.audioState()") + "; played: " + played);
                assertEquals("running", get("L.audioState()"));
                assertTrue(played.contains("af:2"));
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
                assertTrue(get("L.sfx.join(' ')").contains("win"));
            } finally {
                hush();
            }
        }
    }

    @Test
    public void t03_afterARestartEverythingIsKept_andCountingWorks() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                waitFor("the children to be there after the restart", "L.state.profiles.length===2", 20_000);
                String starsBefore = need("the first child's stars", "(function(p){return p.stars+Object.keys(p.pts||{}).reduce(function(n,k){return n+p.pts[k]},0)})(L.state.profiles.filter(function(p){return p.name==='Toets'})[0])");
                log("after the restart: " + get("L.state.profiles.map(function(p){return p.name+' '+p.stars+' '+p.age+' '+p.challenge}).join(', ')"));
                assertTrue(Integer.parseInt(starsBefore) >= 1);
                assertNotNull("the PIN is kept", get("L.state.settings.pinHash"));
                if (!"profiles".equals(get("document.getElementById('app').dataset.screen"))) {
                    eval("location.hash='#/profiles';return 1;");
                }
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(1)");
                waitScreen("start");
                assertEquals("the level of last time is still chosen", "1", get("document.querySelector('.level-row.ages .on').dataset.age"));
                tap(".btn.play");
                waitScreen("map");
                tap("[data-island=\"maths\"]");
                waitScreen("island");
                assertTrue("the number written earlier shows its stars", Integer.parseInt(get("document.querySelector('[data-game=\"digits\"] .game-count').textContent.replace(/\\D/g,'')")) >= 1);
                tap("[data-game=\"count\"]");
                waitFor("things to count", "document.querySelector('.thing')", 20_000);
                tap(".thing");
                waitFor("the thing to be counted", "document.querySelector('.thing-number')", 10_000);
                int guard = 0;
                while (answer()) if (++guard > 30) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                String stars = get("L.earned()");
                log("counting round done; stars " + starsBefore + " -> " + stars);
                assertTrue(Integer.parseInt(stars) > Integer.parseInt(starsBefore));
                // The tablet's own Back button leaves the game.
                final MainActivity activity = current();
                InstrumentationRegistry.getInstrumentation().runOnMainSync(() -> activity.getOnBackPressedDispatcher().onBackPressed());
                waitScreen("island");
                log("the Back button led back to the island");
            } finally {
                hush();
            }
        }
    }

    @Test
    public void t04_sumsAgainstTheClock_forTheOlderChild() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(2)");
                waitScreen("start");
                tap("[data-age=\"4-5\"]");
                tap("[data-challenge=\"hard\"]");
                tap(".btn.play");
                waitScreen("map");
                tap("[data-island=\"maths\"]");
                waitScreen("island");
                tap("[data-game=\"sums\"]");
                waitFor("a sum", "document.querySelector('.sum-line') && L.q", 20_000);
                assertEquals("true", get("L.q.timed"));
                int guard = 0;
                while (answer()) if (++guard > 30) fail("the round does not end");
                waitFor("the score", "document.querySelector('.score-line [data-score]')", 20_000);
                String score = get("document.querySelector('.score-line [data-score]').textContent");
                log("sums against the clock: score " + score + ", stars " + get("L.earned()"));
                assertTrue(Integer.parseInt(score) > 0);
                // Nothing went wrong on the way.
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }

    @Test
    public void t05_letterIsland_aSound_letterTiles_andAWholeWordWithThePen() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(1)");
                waitScreen("start");
                assertEquals("the youngest level is still chosen", "1", get("document.querySelector('.level-row.ages .on').dataset.age"));
                tap(".btn.play");
                waitScreen("map");
                tap("[data-island=\"reading\"]");
                waitScreen("island");
                assertEquals("thirteen games on the Reading and Writing island for Grade 1 (the games of the two youngest age bands)", "13", get("document.querySelectorAll('[data-game]').length"));
                int starsAtStart = Integer.parseInt(need("the stars", "L.earned()"));

                // Last letter: a picture, and the letters to choose from; a round is played with taps.
                tap("[data-game=\"last\"]");
                waitFor("a picture and letters", "document.querySelector('.pic-card') && L.q && document.querySelectorAll('[data-option]').length===2", 20_000);
                waitFor("the question to be asked", "L.played.indexOf('af:Wat is die laaste letter van')>=0", 15_000);
                int guard = 0;
                while (answer()) if (++guard > 30) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                log("last letter: round done; stars " + get("L.earned()"));
                tap("[data-action=\"back\"]");
                waitScreen("island");

                // Build the word: a finger taps a tile, the pen drags one up to the word, the pen taps the rest.
                tap("[data-game=\"build\"]");
                waitFor("letter tiles", "document.querySelector('.tray:not(.off) .ltile') && L.q", 20_000);
                String word = need("the word to build", "document.querySelector('.slots').dataset.word");
                assertEquals("the word is not shown pale at step 2 (only step 1, which no grade starts at, copies it)", "0", get("document.querySelectorAll('.slot .slot-model').length"));
                placeNext(MotionEvent.TOOL_TYPE_FINGER, false);
                assertEquals("a finger placed the first letter", 1, placed());
                placeNext(MotionEvent.TOOL_TYPE_STYLUS, true);
                assertEquals("the pen dragged the second letter into place", 2, placed());
                while (placed() < word.length()) placeNext(MotionEvent.TOOL_TYPE_STYLUS, false);
                log("built \"" + word + "\" with a finger and the pen");
                waitFor("the word to be said", "L.played.indexOf('af:" + word + "')>=0", 20_000);
                waitFor("the next word", "L.q && (L.q.finished || L.q.index!==0)", 40_000);
                guard = 0;
                while (buildWord(MotionEvent.TOOL_TYPE_FINGER)) if (++guard > 30) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                log("build the word: round done; stars " + get("L.earned()"));
                tap("[data-action=\"back\"]");
                waitScreen("island");

                // What do they share: three pictures and letter blocks; a hint puts a letter in and takes 30% off.
                tap("[data-game=\"common\"]");
                waitFor("letter blocks", "document.querySelector('.tray:not(.off) .ltile') && L.q && L.q.game==='common'", 20_000);
                assertTrue("at least ten letter blocks", Integer.parseInt(get("document.querySelectorAll('.tray .ltile').length")) >= 10);
                assertEquals("three pictures", "3", get("document.querySelectorAll('.common-pics .pic-card').length"));
                tap("[data-action=\"hint\"]");
                assertEquals("a hint takes 30% off", "0.7", get("String(L.credit)"));
                assertEquals("the hint filled a box", "1", get("String(document.querySelectorAll('.slot.hinted').length)"));
                guard = 0;
                while (buildWord(MotionEvent.TOOL_TYPE_FINGER)) if (++guard > 30) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                log("what do they share: round done");
                tap("[data-action=\"back\"]");
                waitScreen("island");

                // Write the word: the whole word stands on the page; it is written in one go with the pen.
                tap("[data-game=\"write\"]");
                waitFor("a word to write", "L.trace && L.trace.kind==='write' && L.trace.text", 20_000);
                String text = need("the word to write", "L.trace.text");
                waitFor("the word to be ready for writing", "L.trace && L.trace.busy===false && !L.trace.done && L.trace.stroke===0", 40_000);
                assertEquals("the strokes of every letter are numbered", "true", get("document.querySelectorAll('.board .mark-num').length>=" + text.length()));
                write(MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the results", "document.querySelector('.results')", 40_000);
                int starsAtEnd = Integer.parseInt(need("the stars", "L.earned()"));
                log("wrote \"" + text + "\" with the pen; stars " + starsAtStart + " -> " + starsAtEnd);
                assertTrue("three rounds earn at least three stars", starsAtEnd >= starsAtStart + 3);
                assertTrue("the written word is said", "true".equals(get("L.played.indexOf('af:" + text + "')>=0")));
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }

    @Test
    public void t06_numberIsland_aTimesTable_theShop_aClock_andANumberPuzzle() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(2)");
                waitScreen("start");
                tap("[data-age=\"2-3\"]");
                tap("[data-challenge=\"normal\"]");
                tap(".btn.play");
                waitScreen("map");
                tap("[data-island=\"maths\"]");
                waitScreen("island");
                assertEquals("nineteen games on the Mathematics island at Grades 2-3 (the course and eighteen practice games)", "19", get("document.querySelectorAll('[data-game]').length"));
                assertEquals("every game card has its picture", "true", get("Array.prototype.every.call(document.querySelectorAll('.game-card img'),function(i){return i.complete&&i.naturalWidth>0})"));
                int starsAtStart = Integer.parseInt(need("the stars", "L.earned()"));

                // A times table: chosen from the list, played with taps.
                tap("[data-game=\"tables\"]");
                waitFor("the list of tables", "document.querySelectorAll('.tile-grid.tables .tile').length===5", 20_000);
                tap("[data-item=\"5\"]");
                waitFor("the table of five", "L.q && L.q.game==='tables' && document.querySelector('.sum-line')", 20_000);
                String firstSum = get("document.querySelector('.sum-line').textContent");
                assertTrue("a sum of the table of five: " + firstSum, firstSum.matches("\\d+×5=\\?|5×\\d+=\\?"));
                waitFor("the sum to be said", "L.played.indexOf('af:maal')>=0", 20_000);
                int guard = 0;
                while (answer()) if (++guard > 30) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                log("times table of five: round done; stars " + get("L.earned()"));

                // The shop: paying with coins, with a finger and with the pen in turn.
                openAt("money", 3);
                waitFor("something for sale", "document.querySelector('.price-tag') && document.querySelector('.pay-tray .pay-piece')", 20_000);
                tap(".pay-tray .pay-piece[data-money=\"100\"]", MotionEvent.TOOL_TYPE_STYLUS);
                assertEquals("the pen put down a coin, and it is counted", "R1", get("document.querySelector('.pay-total').textContent"));
                tap(".pay-pile .pay-piece", MotionEvent.TOOL_TYPE_FINGER);
                assertEquals("a finger took it back", 0, paid());
                guard = 0;
                while (answer()) if (++guard > 30) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                assertEquals("every payment was right at the first try", "3", get("document.querySelector('.results').dataset.stars"));
                log("the shop: round done; stars " + get("L.earned()"));

                // The clock: drawn clocks, the time said when it is tapped.
                openAt("clock", 4);
                waitFor("four clocks", "document.querySelectorAll('.q-answers .option.drawn .clock-face').length===4", 20_000);
                guard = 0;
                while (answer()) if (++guard > 30) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                log("the clock: round done; stars " + get("L.earned()"));

                // A number puzzle: which two make ten?
                openAt("puzzles", 1);
                waitFor("number tiles", "document.querySelectorAll('.pair-tray .ntile').length===4", 20_000);
                guard = 0;
                while (answer()) if (++guard > 30) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);

                assertEquals("every pair was right at the first try", "3", get("document.querySelector('.results').dataset.stars"));
                log("number pairs: round done; stars " + get("L.earned()"));

                // A word sum is read out and answered on the number keys.
                openAt("stories", 1);
                waitFor("a story", "document.querySelector('.story-text')", 20_000);
                waitFor("the story to be read out", "L.played.some(function(x){return /\\?$/.test(x)})", 40_000);
                assertTrue("the first word sum is answered", answer());

                int starsAtEnd = Integer.parseInt(need("the stars", "L.earned()"));
                log("number island; stars " + starsAtStart + " -> " + starsAtEnd);
                assertTrue("four rounds earn at least four stars", starsAtEnd >= starsAtStart + 4);
                // Write it yourself: the pen writes a word freehand, the tablet reads it.
                eval("location.hash='#/island/reading';return 1;");
                waitScreen("island");
                tap("[data-game=\"freehand\"]");
                waitFor("the board", "L.freehand && document.querySelector('svg.free-board') && L.q && L.q.game==='freehand'", 30_000);
                writeFree(MotionEvent.TOOL_TYPE_STYLUS, false);
                waitFor("what was read", "document.querySelector('.free-read-letter.bad')", 15_000);
                assertEquals("a wrong word is not accepted", "false", get("String(L.freehand.judged.right)"));
                tap("[data-action=\"free-erase\"]");
                writeFree(MotionEvent.TOOL_TYPE_STYLUS, true);
                waitFor("the right word to be accepted", "L.q && (L.q.finished || L.q.index!==0)", 30_000);
                log("write it yourself: read " + get("L.freehand.judged ? L.freehand.judged.read : ''"));

                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }

    /** A number about the farm that is open on the screen. */
    private int farm(String expr) throws Exception {
        return Integer.parseInt(need("the farm: " + expr, "(function(){var f=L.farm();return String(" + expr + ")})()"));
    }

    /** A real touch on a tile of the farm (the picture is moved so that the tile is in the middle first). */
    private void farmTap(String tileExpr, int toolType) throws Exception {
        String at = need("where " + tileExpr + " is on the screen",
            "(function(){var t=" + tileExpr + ";if(!t)return null;L.farmApi.look(t.x,t.y,1.1);var p=L.farmApi.screenOf(t.x,t.y);return Math.round(p.x)+','+Math.round(p.y)})()");
        Thread.sleep(150);
        String[] q = at.split(",");
        stroke(toolType, new double[][] {{Double.parseDouble(q[0]), Double.parseDouble(q[1])}});
        Thread.sleep(350);
    }

    /** The tile of the first thing of this kind. */
    private static String tileOfKind(String kind) {
        return "(function(){var i=L.farm().items.filter(function(i){return i.kind==='" + kind + "'})[0];return i?{x:i.x,y:i.y}:null})()";
    }

    @Test
    public void t07_myFarm_plantWaterHarvest_theChicken_chop_buyPenAndMove() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(2)");
                waitScreen("start");
                tap(".btn.play");
                waitScreen("map");
                // The rounds of the test before this one brought water to this child's farm.
                int waiting = Integer.parseInt(need("the water on the map", "document.querySelector('[data-island=\"farm\"]').dataset.water"));
                assertTrue("the games of the last test brought water: " + waiting, waiting > 8);
                // Building points are earned in the games; the test gives this child enough to shop with.
                eval("var q=L.state.profile;q.pts=Object.assign({},q.pts);['building','animal','plant','decor'].forEach(function(k){q.pts[k]=(q.pts[k]||0)+60});return 1;");
                tap("[data-island=\"farm\"]");
                waitScreen("farm");
                waitFor("the farm to be drawn", "L.farm && L.farmApi", 30_000);
                eval("L.farmApi.still(true);return 1;");
                assertEquals("every picture of the bar is there", "true", get("Array.prototype.every.call(document.querySelectorAll('.farm img.pic'),function(i){return i.complete&&i.naturalWidth>0})"));
                assertEquals("a tent, a field, a chicken and the fence of its pen", "true", get("(function(){var k=L.farm().items.map(function(i){return i.kind});return ['tent','field','chicken','fence','gate'].every(function(x){return k.indexOf(x)>=0})})()"));
                assertEquals("the chicken is in a pen", 1, farm("f.pens.length"));
                assertEquals(waiting, farm("f.water"));
                int stars = farm("f.stars");
                assertTrue("the stars of the games are there to spend: " + stars, stars >= 6);
                log("the farm: water " + waiting + ", stars " + stars + ", level " + farm("f.level") + ", wood " + farm("f.mats.wood"));

                // Plant a carrot with the pen, water it with pen and finger, harvest it.
                farmTap(tileOfKind("field"), MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the seeds", "document.querySelector('.seeds-panel .shop-card[data-crop=\"carrot\"]')", 20_000);
                tap(".shop-card[data-crop=\"carrot\"]");
                waitFor("the carrot to be planted", "L.farm().items.some(function(i){return i.crop==='carrot'&&i.thirst===2})", 20_000);
                farmTap(tileOfKind("field"), MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the first water", "L.farm().items.some(function(i){return i.crop==='carrot'&&i.thirst===1})", 20_000);
                farmTap(tileOfKind("field"), MotionEvent.TOOL_TYPE_FINGER);
                waitFor("the carrot to be ripe", "L.farm().items.some(function(i){return i.crop==='carrot'&&i.thirst===0})", 20_000);
                assertEquals("two drops were used", waiting - 2, farm("f.water"));
                farmTap(tileOfKind("field"), MotionEvent.TOOL_TYPE_FINGER);
                waitFor("the harvest", "L.farm().goods.carrot===2 && L.farm().stats.harvests===1", 20_000);
                log("planted, watered and harvested a carrot");

                // The chicken (it stands behind its fence) eats corn and gives an egg.
                farmTap(tileOfKind("chicken"), MotionEvent.TOOL_TYPE_FINGER);
                waitFor("the chicken to have an egg ready", "L.farm().items.some(function(i){return i.kind==='chicken'&&i.ready})", 20_000);
                farmTap(tileOfKind("chicken"), MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the egg", "L.farm().goods.egg===1", 20_000);

                // Chopping a tree with a finger: three taps, two pieces of wood.
                int wood = farm("f.mats.wood");
                String tree = "L.farmApi.nodeNear(4,4,'tree')";
                for (int i = 0; i < 3; i++) farmTap(tree, MotionEvent.TOOL_TYPE_FINGER);
                waitFor("the wood", "L.farm().mats.wood===" + (wood + 2), 20_000);
                log("a tree was chopped by hand: wood " + wood + " -> " + farm("f.mats.wood"));

                // A swipe with one finger moves the land.
                String before = need("a tile on the screen", "(function(){var p=L.farmApi.screenOf(0,0);return Math.round(p.x)+','+Math.round(p.y)})()");
                double[] c = centreOf(".farm-canvas");
                stroke(MotionEvent.TOOL_TYPE_FINGER, new double[][] {{c[0], c[1]}, {c[0] - 40, c[1] - 20}, {c[0] - 90, c[1] - 45}, {c[0] - 150, c[1] - 75}});
                Thread.sleep(300);
                String after = need("the tile again", "(function(){var p=L.farmApi.screenOf(0,0);return Math.round(p.x)+','+Math.round(p.y)})()");
                assertTrue("the land moved with the finger: " + before + " -> " + after, Integer.parseInt(after.split(",")[0]) < Integer.parseInt(before.split(",")[0]) - 60);

                // The shop: a second field, put down with the pen (tap a free tile, then the tick).
                tap(".farm-tool[data-tool=\"shop\"]");
                waitFor("the shop", "document.querySelector('.shop-panel .shop-card[data-kind=\"field\"]')", 20_000);
                assertEquals("every picture in the shop is there", "true", get("Array.prototype.every.call(document.querySelectorAll('.shop-panel img.pic'),function(i){return i.complete&&i.naturalWidth>0})"));
                assertEquals("the field can be bought", "ok", get("document.querySelector('.shop-card[data-kind=\"field\"]').dataset.check"));
                assertEquals("the cow comes later", "level", get("(function(){document.querySelector('.tab[data-cat=\"animals\"]').click();var f=document.querySelector('.shop-panel [data-action=\"later\"]');if(f)f.click();return document.querySelector('.shop-card[data-kind=\"cow\"]').dataset.check})()"));
                tap(".tab[data-cat=\"plants\"]");
                tap(".shop-card[data-kind=\"field\"]");
                waitFor("the field to be held", "L.farm().mode==='place' && L.farm().placing==='field'", 20_000);
                farmTap("{x:5,y:2}", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the tick to light up", "document.querySelector('[data-action=\"mode-done\"]').dataset.ok==='true'", 10_000);
                tap("[data-action=\"mode-done\"]");
                waitFor("the second field", "L.farm().mode==='play' && L.farm().items.filter(function(i){return i.kind==='field'}).length===2", 20_000);
                assertEquals("the field is paid for with stars", stars - 6, farm("f.stars"));
                log("bought a second field; stars " + stars + " -> " + farm("f.stars"));

                // The jobs: the games of the last test may have finished one.
                tap(".farm-tool[data-tool=\"jobs\"]");
                waitFor("three jobs", "document.querySelectorAll('.row.job').length>=3", 20_000);
                if ("true".equals(get("String(L.farm().jobs.some(function(j){return j.done>=j.goal}))"))) {
                    int water = farm("f.water");
                    tap(".row.job.ready [data-action=\"claim\"]");
                    waitFor("the reward for the job", "L.farm().stats.jobs===1 && L.farm().water>" + water, 20_000);
                    log("a finished job paid " + (farm("f.water") - water) + " drops of water");
                } else {
                    log("no job is finished yet: " + get("JSON.stringify(L.farm().jobs)"));
                }
                tap(".farm-panel [data-action=\"close\"]");
                waitFor("the pop-up to close", "!document.querySelector('.farm-panel')", 10_000);

                // The workers and the pen button open their own things.
                tap(".farm-tool[data-tool=\"workers\"]");
                waitFor("the workers", "document.querySelectorAll('.shop-card[data-worker]').length===4", 20_000);
                assertEquals("every picture of the workers is there", "true", get("Array.prototype.every.call(document.querySelectorAll('.farm-panel img.pic'),function(i){return i.complete&&i.naturalWidth>0})"));
                tap(".farm-panel [data-action=\"close\"]");
                waitFor("the pop-up to close", "!document.querySelector('.farm-panel')", 10_000);
                tap(".farm-tool[data-tool=\"pen\"]");
                waitFor("the pen to be drawn", "L.farm().mode==='pen'", 10_000);
                tap("[data-action=\"mode-cancel\"]");
                waitFor("the drawing to end", "L.farm().mode==='play'", 10_000);

                // Near and far, and the album.
                double z = Double.parseDouble(need("the zoom", "String(L.farm().zoom)"));
                tap("[data-action=\"zoom-out\"]");
                waitFor("the farm from afar", "L.farm().zoom<" + z, 10_000);
                tap(".level-chip");
                waitFor("the album", "document.querySelector('.album-count') && document.querySelectorAll('.album-tabs .tab').length===5", 20_000);
                // (the album has a page for each kind of thing: what was got and what comes later is counted over its pages)
                String cells = need("the pages of the album", "(function(){var g=0,n=0;['plants','animals','buildings','fun'].forEach(function(p){document.querySelector('.album-tabs .tab[data-page=\"'+p+'\"]').click();g+=document.querySelectorAll('.album-cell.got').length;n+=document.querySelectorAll('.album-cell.not').length});return g+','+n})()");
                assertTrue("three things or more are in the album, and many are still to come: " + cells, Integer.parseInt(cells.split(",")[0]) >= 3 && Integer.parseInt(cells.split(",")[1]) > 60);
                tap(".farm-panel [data-action=\"close\"]");
                waitFor("the pop-up to close", "!document.querySelector('.farm-panel')", 10_000);

                // The tablet's own Back button leaves the farm; the farm is kept.
                int xp = farm("f.xp");
                final MainActivity activity = current();
                InstrumentationRegistry.getInstrumentation().runOnMainSync(() -> activity.getOnBackPressedDispatcher().onBackPressed());
                waitScreen("map");
                tap("[data-island=\"farm\"]");
                waitScreen("farm");
                waitFor("the farm to be drawn again", "L.farm && L.farmApi", 30_000);
                assertEquals("two fields are kept", 2, farm("f.items.filter(function(i){return i.kind==='field'}).length"));
                assertEquals("the wood is kept", wood + 2, farm("f.mats.wood"));
                assertEquals("the farm points are kept", xp, farm("f.xp"));
                log("the farm: " + get("JSON.stringify({water:L.farm().water,xp:L.farm().xp,stars:L.farm().stars,goods:L.farm().goods,mats:L.farm().mats})"));
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }

    @Test
    public void t08_thinkingIsland_sorting_cards_aMaze_theRobot_andABrainTeaser() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(2)");
                waitScreen("start");
                tap("[data-age=\"2-3\"]");
                tap("[data-challenge=\"normal\"]");
                tap(".btn.play");
                waitScreen("map");
                tap("[data-island=\"thinking\"]");
                waitScreen("island");
                assertEquals("seventeen games on the Thinking island at Grades 2-3", "17", get("document.querySelectorAll('[data-game]').length"));
                assertEquals("every game card has its picture", "true", get("Array.prototype.every.call(document.querySelectorAll('.game-card img'),function(i){return i.complete&&i.naturalWidth>0})"));
                int starsAtStart = Integer.parseInt(need("the stars", "L.earned()"));

                // Sorting: a whole round, things into baskets with the pen and a finger in turn.
                tap("[data-game=\"sort\"]");
                waitFor("things to sort and baskets", "L.q && L.q.game==='sort' && document.querySelectorAll('.sort-tray .sort-item').length>=4 && document.querySelectorAll('.basket').length>=2", 30_000);
                waitFor("the baskets to be named", "L.played.indexOf('af:Sit elkeen in die regte mandjie.')>=0", 20_000);
                assertEquals("the first thing is picked up already", "0", get("document.querySelector('.sort-item.on').dataset.i"));
                int guard = 0;
                while (answer()) if (++guard > 10) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                assertEquals("everything went into the right basket at the first try", "3", get("document.querySelector('.results').dataset.stars"));
                log("sorting: round done; stars " + get("L.earned()"));

                // Memory: pairs of cards, or "which one is gone?", as it comes.
                openAt("memory", 2);
                waitFor("cards or pictures", "document.querySelector('.mem-card, .mem-eye')", 20_000);
                String board = new JSONObject(need("the question", "L.q")).getString("correct");
                assertTrue("a board of memory: " + board, answer());
                log("memory: a board done (" + board.substring(0, board.indexOf(':')) + ")");

                // A maze: the way is drawn in one stroke, first with the pen, then with a finger.
                openAt("maze", 3);
                waitFor("the maze", "document.querySelector('.maze') && document.querySelector('.maze').getBoundingClientRect().width>100", 20_000);
                String start = get("document.querySelector('.maze').dataset.head");
                assertTrue("the first maze is drawn with the pen", answer());
                assertTrue("the second maze is drawn with a finger", answer());
                assertTrue("and the third", answer());
                assertFalse("three mazes make a round", answer());
                waitFor("the results", "document.querySelector('.results')", 20_000);
                assertEquals("no long way round: three stars", "3", get("document.querySelector('.results').dataset.stars"));
                log("the maze: round done, from " + start + "; stars " + get("L.earned()"));

                // The robot: arrows, the green button, and the robot walks.
                openAt("robot", 2);
                waitFor("the robot and its arrows", "document.querySelector('.rb-robot') && document.querySelectorAll('.rb-op').length===4", 20_000);
                assertEquals("the green button waits for a program", "true", get("String(document.querySelector('.rb-go').disabled)"));
                tap(".rb-op[data-op=\"U\"]", MotionEvent.TOOL_TYPE_STYLUS);
                assertEquals("the pen put an arrow in the program", "U", get("document.querySelector('.rb-program').dataset.program"));
                tap(".rb-erase", MotionEvent.TOOL_TYPE_FINGER);
                assertEquals("a finger rubbed it out", "", get("document.querySelector('.rb-program').dataset.program"));
                assertTrue("the robot reaches the star", answer());
                log("the robot: a program done");

                // A brain teaser with drawn shapes, and a shape question.
                openAt("logic", 3);
                waitFor("a grid with a hole", "document.querySelectorAll('.logic-grid .logic-cell').length===9 && document.querySelector('.logic-cell.hole')", 20_000);
                assertTrue("the missing shape is found", answer());
                openAt("shapes", 6);
                waitFor("a shape and four choices", "document.querySelector('.shape-stage svg') && document.querySelectorAll('.q-answers .option.drawn').length===4", 20_000);
                assertTrue("the turned shape is found", answer());
                openAt("find", 5);
                waitFor("a shadow", "document.querySelector('.find-clue img.shadow')", 20_000);
                assertTrue("the shadow is recognised", answer());
                openAt("odd", 3);
                assertTrue("the odd one out is found", answer());

                int starsAtEnd = Integer.parseInt(need("the stars", "L.earned()"));
                log("thinking island; stars " + starsAtStart + " -> " + starsAtEnd);
                assertTrue("two whole rounds earn at least four stars", starsAtEnd >= starsAtStart + 4);
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }

    /** Opens the parents' area from the screen that is showing (the PIN is asked for when it is locked). */
    /**
     * The parent's own voice: Android lets the web view have the microphone (this tablet has none that hears
     * anything, so the answer is "nothing heard", and never "not allowed"), and the file with the recordings
     * comes out of the "save as" screen whole, also when it is bigger than Android lets an app keep in a call.
     */
    private void ownVoice() throws Exception {
        Instrumentation inst = InstrumentationRegistry.getInstrumentation();
        android.content.Context app = inst.getTargetContext();
        inst.getUiAutomation().grantRuntimePermission(app.getPackageName(), android.Manifest.permission.RECORD_AUDIO);
        eval("window.__kept=0;var n=1500000,b=new ArrayBuffer(44+n),v=new DataView(b);"
            + "function t(o,s){for(var i=0;i<4;i++)v.setUint8(o+i,s.charCodeAt(i))}"
            + "t(0,'RIFF');v.setUint32(4,36+n,true);t(8,'WAVE');t(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);"
            + "v.setUint32(24,22050,true);v.setUint32(28,44100,true);v.setUint16(32,2,true);v.setUint16(34,16,true);t(36,'data');v.setUint32(40,n,true);"
            + "for(var i=0;i<n;i+=2)v.setInt16(44+i,(i*7)%2000,true);"
            + "L.keepOwn('af','sound-m',b).then(function(){window.__kept=1},function(e){window.__kept='ERR '+e});return 1;");
        assertEquals("a recording is kept", "1", waitFor("the recording to be kept", "window.__kept", 20_000));
        openParents();
        tap(".parents-tabs [data-tab=\"sound\"]");
        tap("[data-action=\"own-voice\"]");
        waitScreen("voice");
        waitFor("the recording on its tile", "document.querySelector('.own-tile.has[data-file=\"sound-m\"]')", 20_000);

        tap(".own-tile[data-file=\"sound-b\"]");
        tap("[data-action=\"own-record\"]");
        String heard = waitFor("the recorder to answer", "document.querySelector('.own-line').dataset.result", 40_000);
        log("own voice: the microphone said " + heard);
        assertNotEquals("the app may use the microphone", "denied", heard);
        tap(".own-close");

        java.io.File to = new java.io.File(app.getCacheDir(), "chosen.zip");
        android.content.IntentFilter saveAs = new android.content.IntentFilter(android.content.Intent.ACTION_CREATE_DOCUMENT);
        saveAs.addCategory(android.content.Intent.CATEGORY_OPENABLE);
        saveAs.addDataType("application/zip");
        Instrumentation.ActivityMonitor chosen = inst.addMonitor(saveAs,
            new Instrumentation.ActivityResult(Activity.RESULT_OK, new android.content.Intent().setData(android.net.Uri.fromFile(to))), true);
        try {
            tap(".own-save");
            waitFor("the file to be saved", "document.querySelector('.own-voice .data-status').textContent", 30_000);
            assertEquals("the save-as screen was asked for once", 1, chosen.getHits());
        } finally {
            inst.removeMonitor(chosen);
        }
        try (java.util.zip.ZipFile zip = new java.util.zip.ZipFile(to)) {
            java.util.zip.ZipEntry clip = zip.getEntry("af/sound-m.wav");
            assertNotNull("the recording is in the file", clip);
            java.util.zip.CheckedInputStream in = new java.util.zip.CheckedInputStream(zip.getInputStream(clip), new java.util.zip.CRC32());
            byte[] part = new byte[65536];
            long size = 0;
            for (int n = in.read(part); n > 0; n = in.read(part)) size += n;
            assertEquals("all of it", 1500044, size);
            assertEquals("and undamaged", clip.getCrc(), in.getChecksum().getValue());
        }
        assertFalse("nothing is left behind", new java.io.File(app.getCacheDir(), "to-save.bin").exists());
        to.delete();
        log("own voice: the file of " + 1500044 + " bytes of sound was saved whole");
        eval("['sound-m','sound-b'].forEach(function(f){L.dropOwn('af',f)});location.hash='#/map';return 1;");
        waitScreen("map");
    }

    private void openParents() throws Exception {
        tap(".parents-btn");
        waitFor("the PIN pad or the parents' area", "document.querySelector('.pin-dialog .pad:not(.off)') || document.getElementById('app').dataset.screen==='parents'", 30_000);
        if (!"parents".equals(get("document.getElementById('app').dataset.screen"))) typeOnPad("2580");
        waitScreen("parents");
    }

    @Test
    public void t09_parents_progress_aPlayTimeLimit_timeIsUp_moreTime_andTheMusic() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                assertEquals("the first screen has the calm tune", "map", get("L.music().tune"));
                tap(".profile-card:nth-of-type(2)");
                waitScreen("start");
                tap(".btn.play");
                waitScreen("map");
                assertEquals("so has the map", "map", get("L.music().tune"));
                String child = need("the child", "L.state.profile.id");
                assertNull("without a limit nothing runs out", get("L.clock().left"));

                // The progress view of this child, who has played in the tests before this one.
                openParents();
                assertNull("the parents' area is quiet", get("L.music().tune"));
                assertEquals("each child has a progress button", "2", get("document.querySelectorAll('.child-row [data-action=\"progress\"]').length"));
                tap(".child-row[data-profile=\"" + child + "\"] [data-action=\"progress\"]");
                waitScreen("progress");
                int rounds = Integer.parseInt(need("the rounds played", "document.querySelector('.fact[data-fact=\"rounds\"] strong').textContent"));
                assertTrue("the rounds of the earlier tests are counted: " + rounds, rounds >= 2);
                assertTrue("the games are listed by island", Integer.parseInt(get("document.querySelectorAll('.island-report .game-row').length")) >= 2);
                assertEquals("the sorting round is there", "1", get("document.querySelectorAll('.game-row[data-game=\"sort\"]').length"));
                assertEquals("seven days are drawn", "7", get("document.querySelectorAll('.week-day').length"));
                assertEquals("nothing sticks out sideways", "true", get("String(document.documentElement.scrollWidth<=window.innerWidth)"));
                assertEquals("every picture is there", "true", get("Array.prototype.every.call(document.querySelectorAll('.progress img.pic'),function(i){return i.complete&&i.naturalWidth>0})"));
                log("progress: " + rounds + " rounds; " + get("document.querySelector('.time-today').textContent"));

                // (the tests before this one took a long time on the slow tablet: the day starts afresh)
                eval("L.clockSkip(-L.clock().used);return 1;");
                // A limit of fifteen minutes a day, set with the pen.
                tap(".limits [data-limit=\"15\"]", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the limit to be stored", "L.state.profiles.filter(function(p){return p.id==='" + child + "'})[0].limit===15", 10_000);
                assertEquals("the limit is drawn in the chart", "7", get("document.querySelectorAll('.week-limit').length"));
                tap(".topbar .back");
                waitScreen("parents");
                tap(".topbar .back");
                waitScreen("map");
                int left = (int) Double.parseDouble(need("the time left", "L.clock().left"));
                assertTrue("part of the fifteen minutes is left (the slow tablet used some already): " + left, left > 200 && left <= 900);

                // Two minutes before the end the child is told; then the time runs out in the middle of a round.
                eval("L.clockSkip(" + (left - 100) + ");return 1;");
                waitFor("the notice that time is nearly up", "document.querySelector('.time-soon')", 10_000);
                waitFor("the notice to be spoken", "L.spoken.indexOf('af:Nog twee minute, dan is die speeltyd om.')>=0", 10_000);
                openAt("count", 3);
                assertTrue("a first question is answered", answer());
                eval("L.clockSkip(200);return 1;");
                waitFor("the time to be up", "L.clock().up===true", 10_000);
                Thread.sleep(1500);
                assertEquals("the round is not cut off", "game", get("document.getElementById('app').dataset.screen"));
                int guard = 0;
                while (answer()) if (++guard > 12) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                waitScreen("timeup");
                waitFor("see you tomorrow, spoken", "L.spoken.indexOf('af:Die speeltyd is verby vir vandag. Mooi gespeel! Sien jou môre.')>=0", 15_000);
                assertEquals("the sleeping animal and the moon are drawn", "true", get("Array.prototype.every.call(document.querySelectorAll('.timeup img.pic'),function(i){return i.complete&&i.naturalWidth>0})"));
                assertNull("it is quiet there", get("L.music().tune"));
                eval("location.hash='#/map';return 1;");
                Thread.sleep(1200);
                assertEquals("the map leads back to it", "timeup", get("document.getElementById('app').dataset.screen"));
                log("time is up; " + get("JSON.stringify(L.clock())"));

                // A parent allows fifteen minutes more, behind the PIN.
                tap(".timeup [data-action=\"more-time\"]");
                waitFor("the PIN pad", "document.querySelector('.pin-dialog .pad:not(.off)')", 20_000);
                typeOnPad("2580");
                waitFor("the choices", "document.querySelector('.more-time-dialog')", 15_000);
                tap(".more-time-dialog [data-allow=\"15\"]", MotionEvent.TOOL_TYPE_STYLUS);
                waitScreen("map");
                left = (int) Double.parseDouble(need("the time left", "L.clock().left"));
                assertTrue("fifteen minutes more, from now: " + left, left > 850 && left <= 900);
                assertEquals("the music is back", "map", get("L.music().tune"));

                // The limit is taken away again, and the music switched off and on.
                openParents();
                tap(".child-row[data-profile=\"" + child + "\"] [data-action=\"progress\"]");
                waitScreen("progress");
                tap(".limits [data-limit=\"0\"]");
                waitFor("the limit to be gone", "L.state.profiles.filter(function(p){return p.id==='" + child + "'})[0].limit===undefined", 10_000);
                tap(".topbar .back");
                waitScreen("parents");
                tap("[data-setting=\"music\"]");
                waitFor("the music to be off", "L.state.settings.music===false", 10_000);
                tap(".topbar .back");
                waitScreen("map");
                assertNull("no music on the map now", get("L.music().tune"));
                assertNull("and no limit", get("L.clock().left"));
                openParents();
                tap("[data-setting=\"music\"]");
                waitFor("the music to be on", "L.state.settings.music===true", 10_000);
                tap(".topbar .back");
                waitScreen("map");
                assertEquals("it plays again", "map", get("L.music().tune"));
                ownVoice();
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }

    @Test
    public void t10_englishIsland_listening_earCards_words_aSentence_andAGap() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(2)");
                waitScreen("start");
                tap("[data-age=\"2-3\"]");
                tap("[data-challenge=\"normal\"]");
                tap(".btn.play");
                waitScreen("map");
                assertEquals("the islands, the farm and the sticker book are on the map", "true", get("String(document.querySelectorAll('.sea .island').length>=11)"));
                assertEquals("none sticks out sideways (the map scrolls up and down)", "true", get("String(Array.prototype.every.call(document.querySelectorAll('.sea .island'),function(e){var r=e.getBoundingClientRect();return r.left>=0&&r.right<=window.innerWidth+1}))"));
                tap("[data-island=\"english\"]");
                waitScreen("island");
                assertEquals("ten games on the English island at Grades 2-3 (the course, two language games and seven practice games)", "10", get("document.querySelectorAll('[data-game]').length"));
                assertEquals("every game card has its picture", "true", get("Array.prototype.every.call(document.querySelectorAll('.game-card img'),function(i){return i.complete&&i.naturalWidth>0})"));
                int starsAtStart = Integer.parseInt(need("the stars", "L.earned()"));
                assertEquals("the app is in Afrikaans", "af", get("document.documentElement.lang"));

                // Listen and choose: a whole round. The English voice speaks, though the app is in Afrikaans.
                tap("[data-game=\"listen\"]");
                waitFor("pictures to choose from", "L.q && L.q.game==='listen' && document.querySelectorAll('[data-option]').length>=3", 30_000);
                waitFor("an English word to be heard", "L.played.some(function(x){return x.indexOf('en:')===0})", 30_000);
                String heard = get("L.played.filter(function(x){return x.indexOf('en:')===0}).slice(-1)[0]");
                int before = Integer.parseInt(need("what was said so far", "L.played.length"));
                tap(".hear-again", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the headphones to say it again", "L.played.slice(" + before + ").indexOf('" + heard.replace("'", "\\'") + "')>=0", 20_000);
                int guard = 0;
                while (answer()) if (++guard > 12) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                assertEquals("every picture was right at the first try", "3", get("document.querySelector('.results').dataset.stars"));
                log("listen: round done; it began with " + heard + "; stars " + get("L.earned()"));

                // What is it in English? Cards with an ear, for a child who cannot read yet.
                openAt("name", 2);
                waitFor("three cards with an ear", "document.querySelectorAll('.ear-card').length===3 && document.querySelector('.name-stage .pic-card img')", 20_000);
                assertEquals("the green button waits", "true", get("String(document.querySelector('.ear-ok').disabled)"));
                String right = new JSONObject(need("the question", "L.q")).getString("correct").split(":")[1];
                String wrong = String.valueOf((Integer.parseInt(right) + 1) % 3);
                before = Integer.parseInt(need("what was said so far", "L.played.length"));
                tap(".ear-card[data-i=\"" + wrong + "\"]", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the card to say its English word", "L.played.slice(" + before + ").some(function(x){return x.indexOf('en:')===0})", 20_000);
                assertEquals("listening is not answering", "0", get("document.querySelectorAll('.ear-card.wrong').length"));
                assertTrue("the right card and the green button", answer());
                log("ear cards: done");
                openAt("name", 4);
                waitFor("written English words", "document.querySelectorAll('.word-options [data-option]').length===3", 20_000);
                assertTrue("the written word is chosen", answer());

                // Word power, spelling, a sentence and a gap.
                openAt("vocab", 1);
                waitFor("an Afrikaans word and its picture", "document.querySelector('.vocab-word[data-lang=\"af\"]') && document.querySelector('.vocab-pic img')", 20_000);
                assertTrue("the English word is found", answer());
                openAt("vocab", 4);
                assertTrue("an opposite is found", answer());

                openAt("spell", 2);
                waitFor("letter tiles", "document.querySelector('.tray:not(.off) .ltile')", 20_000);
                String word = get("document.querySelector('.slots').dataset.word");
                assertTrue("an English word is built with the pen", buildWord(MotionEvent.TOOL_TYPE_STYLUS));
                assertTrue("the English voice said it: " + word, "true".equals(get("String(L.played.indexOf('en:" + word + "')>=0)")));
                log("spelling: " + word);

                openAt("sentence", 2);
                waitFor("word tiles", "document.querySelectorAll('.wtray .wtile').length>=3", 20_000);
                String sentence = new JSONObject(need("the question", "L.q")).getString("correct");
                tap(".wtile:not([data-word=\"" + sentence.substring(sentence.indexOf(':') + 1).split("\\|")[0] + "\"])");
                assertEquals("a word that does not come first stays where it is", "0", get("document.querySelectorAll('.sentence-line .sword').length"));
                think(sentence, MotionEvent.TOOL_TYPE_STYLUS);
                String line = get("document.querySelector('.sentence-line').textContent");
                assertTrue("the sentence stands, with a capital and a full stop: " + line, line != null && line.matches("^[A-Z].*[.?!]$"));
                waitFor("the next sentence", "L.q && (L.q.finished || L.q.index!==0)", 40_000);
                log("a sentence: " + line);
                openAt("sentence", 4);
                waitFor("the sentence in Afrikaans", "document.querySelector('.sentence-af')", 20_000);
                assertTrue("it is said in English", answer());

                openAt("gap", 2);
                waitFor("a sentence with a gap", "document.querySelector('.gap-text .gap-slot') && document.querySelectorAll('.gap-option').length>=2", 20_000);
                String gap = new JSONObject(need("the question", "L.q")).getString("correct");
                think(gap, MotionEvent.TOOL_TYPE_FINGER);
                assertEquals("the word is in the gap", gap.substring(gap.indexOf(':') + 1), get("document.querySelector('.gap-slot.filled').textContent"));
                waitFor("the next sentence", "L.q && (L.q.finished || L.q.index!==0)", 40_000);

                int starsAtEnd = Integer.parseInt(need("the stars", "L.earned()"));
                log("english island; stars " + starsAtStart + " -> " + starsAtEnd);
                assertTrue("a whole round earns at least three stars", starsAtEnd >= starsAtStart + 3);

                // The Creative Arts island (drawing and colouring): no points, and a real finger paints and draws.
                eval("location.hash='#/map';return 1;");
                waitScreen("map");
                tap("[data-island=\"arts\"]");
                waitScreen("island");
                assertEquals("five games on the Creative Arts island (three to draw and colour with, music and art)", "5", get("document.querySelectorAll('[data-game]').length"));
                tap("[data-game=\"colour\"]");
                waitFor("the pictures to choose from", "L.draw && L.draw.kind==='colour-list' && document.querySelectorAll('.draw-tab').length>=5", 30_000);
                // (only detailed pictures are offered now: the first theme is open, and its pictures are thumbnails)
                waitFor("the detailed pictures to choose from", "document.querySelectorAll('.colour-thumb').length>=4", 30_000);
                eval("location.hash='#/game/colour/dense-fox-forest';return 1;");
                waitFor("a page to colour", "L.draw && L.draw.kind==='colour' && L.draw.regions>3", 30_000);
                tap(".swatch[data-swatch=\"#e53935\"]");
                String[] mid = need("the middle of the page", "(function(){var r=document.querySelector('.easel-stage').getBoundingClientRect();return Math.round(r.left+r.width/2)+','+Math.round(r.top+r.height/2)})()").split(",");
                stroke(MotionEvent.TOOL_TYPE_FINGER, new double[][] {{Double.parseDouble(mid[0]), Double.parseDouble(mid[1])}});
                waitFor("an area painted red", "L.draw.coloured===1 && L.draw.ops===1", 10_000);
                tap("[data-action=\"undo\"]");
                waitFor("the paint taken back", "L.draw.coloured===0 && L.draw.ops===0", 10_000);
                eval("location.hash='#/game/sketch';return 1;");
                waitFor("a blank page to draw on", "L.draw && L.draw.kind==='sketch'", 20_000);
                String[] box = need("the page", "(function(){var r=document.querySelector('.easel-stage').getBoundingClientRect();return Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width)+','+Math.round(r.height)})()").split(",");
                double bx = Double.parseDouble(box[0]), by = Double.parseDouble(box[1]), bw = Double.parseDouble(box[2]), bh = Double.parseDouble(box[3]);
                stroke(MotionEvent.TOOL_TYPE_FINGER, new double[][] {{bx + bw * 0.2, by + bh * 0.3}, {bx + bw * 0.4, by + bh * 0.5}, {bx + bw * 0.6, by + bh * 0.3}, {bx + bw * 0.8, by + bh * 0.5}});
                waitFor("a line drawn by a finger", "L.draw.strokes===1", 10_000);
                stroke(MotionEvent.TOOL_TYPE_STYLUS, new double[][] {{bx + bw * 0.2, by + bh * 0.7}, {bx + bw * 0.5, by + bh * 0.8}, {bx + bw * 0.8, by + bh * 0.7}});
                waitFor("a line drawn by the pen", "L.draw.strokes===2", 10_000);
                tap("[data-action=\"undo\"]");
                waitFor("one line taken back", "L.draw.strokes===1", 10_000);
                eval("location.hash='#/game/learn/cat';return 1;");
                waitFor("a lesson to draw", "L.draw && L.draw.kind==='learn' && L.draw.step===0", 20_000);
                tap("[data-action=\"step-next\"]");
                waitFor("the second step", "L.draw.step===1", 10_000);
                assertEquals("drawing gives no stars", String.valueOf(starsAtEnd), need("the stars", "L.earned()"));

                // The map of a hundred levels: an activity opens on it, and a finger plays level 1.
                eval("localStorage.removeItem('leerland-maps');localStorage.removeItem('leerland-unlock-all');location.hash='#/map';return 1;");
                waitScreen("map");
                eval("location.hash='#/game/find';return 1;");
                waitFor("the map of levels", "document.querySelectorAll('.level-node').length===100", 20_000);
                assertEquals("level 1 first", "1", need("the level reached", "document.querySelector('.level-node.here').dataset.level"));
                assertEquals("two settings still locked", "2", get("document.querySelectorAll('.level-pick.locked').length"));
                tap(".map-play");
                waitFor("a round at level 1", "L.q && L.q.game==='find' && L.q.index===0", 20_000);
                eval("localStorage.setItem('leerland-maps','off');localStorage.setItem('leerland-unlock-all','yes');location.hash='#/map';return 1;");
                waitScreen("map");
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }

    /**
     * Story Island: a story is read to the youngest, page by page (pen and finger turn the pages), and
     * its questions are answered with pictures; the oldest reads a text alone and answers in writing,
     * without a clock even at the challenge level.
     */
    @Test
    public void t11_storyIsland_aStoryIsReadOut_andATextIsReadAlone() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(1)");
                waitScreen("start");
                tap("[data-age=\"1\"]");
                tap("[data-challenge=\"normal\"]");
                tap(".btn.play");
                waitScreen("map");
                assertEquals("the islands, the farm and the sticker book are on the map", "true", get("String(document.querySelectorAll('.sea .island').length>=11)"));
                assertEquals("none sticks out sideways (the map scrolls up and down)", "true", get("String(Array.prototype.every.call(document.querySelectorAll('.sea .island'),function(e){var r=e.getBoundingClientRect();return r.left>=0&&r.right<=window.innerWidth+1}))"));
                int starsAtStart = Integer.parseInt(need("the stars", "((L.state.profile.pts||{}).plant||0)"));

                // For the youngest the island opens the stories straight away.
                tap("[data-island=\"reading\"]", MotionEvent.TOOL_TYPE_STYLUS);
                // the island has the games about the world too: the stories are one of them
                waitScreen("island");
                tap("[data-game=\"hear\"]", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the stories to choose from", "location.hash==='#/game/hear' && document.querySelectorAll('.tale-card').length>=8", 30_000);
                assertEquals("every story has its picture", "true", get("String(Array.prototype.every.call(document.querySelectorAll('.tale-card:not([hidden]) img'),function(i){return i.complete&&i.naturalWidth>0}))"));
                String id = get("document.querySelector('.tale-card:not([hidden])').dataset.item");
                tap(".tale-card[data-item=\"" + id + "\"]", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the first page", "L.tale && L.tale.id==='" + id + "' && L.tale.page===0 && document.querySelector('.tale-text')", 30_000);
                assertEquals("five pages", "5", get("L.tale.pages"));
                assertEquals("the pictures of the page are there", "true", get("String(document.querySelectorAll('img.tale-pic').length>=1 && Array.prototype.every.call(document.querySelectorAll('img.tale-pic'),function(i){return i.complete&&i.naturalWidth>0}))"));
                waitFor("the title to be read", "L.played.indexOf('af:'+document.querySelector('.topbar h1').textContent)>=0", 30_000);
                waitFor("the first page to be read", "L.played.indexOf('af:'+document.querySelector('.tale-text').textContent)>=0", 30_000);
                waitFor("the page to be read to its end", "L.tale.heard && document.querySelector('.tale-next.ready')", 60_000);
                assertEquals("the page fits the screen", "true", get("String(document.documentElement.scrollHeight<=window.innerHeight+1 && document.querySelector('.tale-controls').getBoundingClientRect().bottom<=window.innerHeight+1 && document.querySelector('.tale-text').getBoundingClientRect().bottom<=document.querySelector('.tale-controls').getBoundingClientRect().top+1)"));
                log("story " + id + ": the first page was read out");
                // the pages are turned with the pen and a finger in turn
                for (int p = 1; p < 5; p++) {
                    tap(".tale-next", p % 2 == 0 ? MotionEvent.TOOL_TYPE_STYLUS : MotionEvent.TOOL_TYPE_FINGER);
                    waitFor("page " + (p + 1), "L.tale && L.tale.page===" + p, 20_000);
                    waitFor("page " + (p + 1) + " to be read", "L.played.indexOf('af:'+document.querySelector('.tale-text').textContent)>=0", 30_000);
                }
                tap(".tale-prev", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("a page back", "L.tale && L.tale.page===3", 20_000);
                tap(".tale-next");
                waitFor("the last page again", "L.tale && L.tale.page===4 && !document.querySelector('.tale-questions').hidden", 20_000);
                waitFor("the end of the story", "L.tale.heard && L.played.indexOf('af:Die einde.')>=0", 90_000);

                // The questions: pictures with their words.
                tap(".tale-questions", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the questions", "L.q && L.q.game==='hear' && document.querySelectorAll('[data-option] img').length===3", 30_000);
                JSONObject q = new JSONObject(need("the question", "L.q"));
                assertEquals("four questions", 4, q.getInt("total"));
                assertFalse("no clock", q.getBoolean("timed"));
                waitFor("the questions to be announced", "L.played.indexOf('af:Nou kom die vrae.')>=0 && L.played.indexOf('af:'+document.querySelector('.tale-ask').textContent)>=0", 40_000);
                tap(".tale-look");
                waitFor("the story in its little window", "document.querySelectorAll('.tale-peek .tale-para').length===5", 20_000);
                tap(".tale-peek-close", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the little window to close", "!document.querySelector('.tale-peek')", 20_000);
                int guard = 0;
                while (answer()) if (++guard > 8) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                assertEquals("every answer was right at the first try", "3", get("document.querySelector('.results').dataset.stars"));
                assertEquals("the next story is offered", "1", get("document.querySelectorAll('.results [data-action=\"next\"]').length"));
                int starsNow = Integer.parseInt(need("the stars", "((L.state.profile.pts||{}).plant||0)"));
                assertEquals("three stars for the story", starsAtStart + 3, starsNow);
                log("story " + id + ": questions done; stars " + starsAtStart + " -> " + starsNow);
                tap(".results [data-action=\"next\"]");
                waitFor("the next story", "L.tale && L.tale.id!=='" + id + "' && L.tale.page===0", 30_000);
                eval("history.back();return 1;");
                waitFor("the list, with the stars of the first story", "document.querySelector('.tale-card[data-item=\"" + id + "\"]') && document.querySelector('.tale-card[data-item=\"" + id + "\"]').dataset.stars==='3'", 30_000);

                // The oldest child, at the challenge level: a text to read alone.
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(2)");
                waitScreen("start");
                tap("[data-age=\"4-5\"]");
                tap("[data-challenge=\"hard\"]");
                tap(".btn.play");
                waitScreen("map");
                tap("[data-island=\"reading\"]");
                waitScreen("island");
                tap("[data-game=\"read\"]");
                waitFor("the texts to choose from", "location.hash==='#/game/read' && document.querySelectorAll('.tale-card').length>=8", 30_000);
                String text = get("document.querySelector('.tale-card:not([hidden])').dataset.item");
                tap(".tale-card[data-item=\"" + text + "\"]");
                waitFor("the text", "L.tale && L.tale.id==='" + text + "' && document.querySelectorAll('.tale-read .tale-para').length===4", 30_000);
                waitFor("what to do", "L.played.indexOf('af:Lees die storie. Tik dan op die groen knoppie.')>=0", 30_000);
                int before = Integer.parseInt(need("what was said so far", "L.played.length"));
                tap(".tale-para[data-para=\"0\"] .tale-para-say", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the first paragraph to be read out", "L.played.slice(" + before + ").indexOf('af:'+document.querySelector('.tale-para[data-para=\"0\"] p').textContent)>=0", 30_000);
                tap(".tale-questions");
                waitFor("the written questions", "L.q && L.q.game==='read' && document.querySelectorAll('.tale-answers.written [data-option]').length===4", 30_000);
                q = new JSONObject(need("the question", "L.q"));
                assertEquals("five questions", 5, q.getInt("total"));
                assertFalse("no clock, even at the challenge level", q.getBoolean("timed"));
                assertEquals("no clock on the screen", "true", get("String(document.querySelector('.clock').hidden)"));
                assertEquals("the question and its answers fit the screen", "true", get("String(document.documentElement.scrollHeight<=window.innerHeight+1 && Array.prototype.every.call(document.querySelectorAll('[data-option]'),function(e){var r=e.getBoundingClientRect();return r.bottom<=window.innerHeight+1&&r.right<=window.innerWidth+1}))"));
                guard = 0;
                while (answer()) if (++guard > 8) fail("the round does not end");
                waitFor("the results", "document.querySelector('.results')", 20_000);
                assertEquals("every answer was right at the first try", "3", get("document.querySelector('.results').dataset.stars"));
                log("text " + text + ": read and answered");
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }

    @Test
    public void t12_playTogether_twoChildrenTouchAtOnce_tugOfWar_andFourInARow() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                // the second child plays at six to eight, the first at three to five
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(2)");
                waitScreen("start");
                tap("[data-age=\"2-3\"]");
                tap("[data-challenge=\"normal\"]");
                tap(".btn.play");
                waitScreen("map");
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(1)");
                waitScreen("start");
                tap("[data-age=\"1\"]");
                tap("[data-challenge=\"normal\"]");
                tap(".btn.play");
                waitScreen("map");
                assertEquals("the islands, the farm and the sticker book are on the map", "true", get("String(document.querySelectorAll('.sea .island').length>=11)"));
                assertEquals("none sticks out sideways (the map scrolls up and down)", "true", get("String(Array.prototype.every.call(document.querySelectorAll('.sea .island'),function(e){var r=e.getBoundingClientRect();return r.left>=0&&r.right<=window.innerWidth+1}))"));
                int starsAtStart = Integer.parseInt(need("the stars", "((L.state.profile.pts||{}).animal||0)"));

                tap("[data-island=\"together\"]", MotionEvent.TOOL_TYPE_STYLUS);
                waitScreen("together");
                tap(".together-seat[data-seat=\"0\"] .together-card:nth-of-type(1)", MotionEvent.TOOL_TYPE_STYLUS);
                tap(".together-seat[data-seat=\"1\"] .together-card:nth-of-type(2)", MotionEvent.TOOL_TYPE_STYLUS);
                tap(".together-play", MotionEvent.TOOL_TYPE_STYLUS);
                waitScreen("island");
                assertEquals("five games for two", "5", get("document.querySelectorAll('[data-game]').length"));
                assertEquals("every game card has its picture", "true", get("String(Array.prototype.every.call(document.querySelectorAll('.game-card img'),function(i){return i.complete&&i.naturalWidth>0}))"));
                tap("[data-game=\"tug\"]");
                waitFor("the match", "L.duel && L.duel.game==='tug' && document.querySelectorAll('.tug-option').length===6", 30_000);
                waitFor("the rule to be read out", "L.played.some(function(x){return x.indexOf('af:Elkeen het sy eie kant. Elke regte')===0})", 60_000);
                assertEquals("the two play at their own levels", "1,2-3", get("L.duel.players.map(function(p){return p.age}).join()"));
                assertEquals("the whole match is on the screen", "true", get("String(document.documentElement.scrollHeight<=window.innerHeight+1 && Array.prototype.every.call(document.querySelectorAll('.tug-option, .duel-side'),function(e){var r=e.getBoundingClientRect();return r.bottom<=window.innerHeight+1&&r.right<=window.innerWidth+1&&r.left>=-1&&r.top>=-1}))"));

                // Two fingers at the same moment, one on each side: both answers count.
                String a0 = get("L.duel.answers[0]");
                String a1 = get("L.duel.answers[1]");
                int rightBefore = Integer.parseInt(need("the right sounds so far", "L.sfx.filter(function(x){return x==='right'}).length"));
                tapTwo(centreOf(".s0 .tug-option[data-value=\"" + a0 + "\"]"), centreOf(".s1 .tug-option[data-value=\"" + a1 + "\"]"));
                waitFor("both answers to count", "L.sfx.filter(function(x){return x==='right'}).length>=" + (rightBefore + 2), 10_000);
                assertEquals("the rope stayed in the middle: one pull each", "0,0", get("L.duel.scores.join()"));
                log("two fingers at once: both answers counted");

                // The first child pulls to the end, with the pen and a finger in turn.
                int guard = 0;
                while ("false".equals(get("String(!!(L.duel.over||document.querySelector('.duel.over')))"))) {
                    int mine = Integer.parseInt(need("the score", "L.duel.scores[0]"));
                    String ans = get("L.duel.answers[0]");
                    touch(".s0 .tug-option[data-value=\"" + ans + "\"]", guard % 2 == 0 ? MotionEvent.TOOL_TYPE_STYLUS : MotionEvent.TOOL_TYPE_FINGER);
                    waitFor("the rope to move", "L.duel.over || L.duel.scores[0]>" + mine, 10_000);
                    if (++guard > 12) fail("the tug of war does not end");
                    Thread.sleep(500);
                }
                waitFor("the end of the match", "L.duel.over && document.querySelector('.duel-end')", 20_000);
                assertEquals("the first child won, two stars and one star", "0|2,1", get("L.duel.over.winner+'|'+L.duel.over.stars.join()"));
                waitFor("the winner to be announced", "L.played.some(function(x){return x.indexOf('wenner')>0})", 40_000);
                int starsNow = Integer.parseInt(need("the stars", "((L.state.profile.pts||{}).animal||0)"));
                assertEquals("two stars for the winner", starsAtStart + 2, starsNow);
                log("tug of war: won; stars " + starsAtStart + " -> " + starsNow);

                // Four in a row: the little one needs three.
                eval("location.hash='#/game/four';return 1;");
                waitFor("the board", "L.duel && L.duel.game==='four' && document.querySelectorAll('.four-col').length===7", 30_000);
                assertEquals("the little one needs three, the other four", "3,4", get("Array.prototype.map.call(document.querySelectorAll('.duel-need'),function(e){return e.dataset.need}).join()"));
                assertEquals("the board is on the screen", "true", get("String(document.documentElement.scrollHeight<=window.innerHeight+1 && Array.prototype.every.call(document.querySelectorAll('.four-col'),function(e){var r=e.getBoundingClientRect();return r.bottom<=window.innerHeight+1&&r.right<=window.innerWidth+1&&r.width>=40}))"));
                guard = 0;
                while ("false".equals(get("String(!!(L.duel.over||document.querySelector('.duel.over')))"))) {
                    int turn = Integer.parseInt(need("whose turn", "L.duel.turn"));
                    int discs = Integer.parseInt(need("the discs", "JSON.parse(L.duel.answers[0]).reduce(function(n,c){return n+c.length},0)"));
                    // the little one (first) always plays the first column, the other the last
                    touch(turn == 0 ? ".four-col[data-col=\"0\"]" : ".four-col[data-col=\"6\"]", turn == 0 ? MotionEvent.TOOL_TYPE_STYLUS : MotionEvent.TOOL_TYPE_FINGER);
                    waitFor("the disc to fall", "L.duel.over || JSON.parse(L.duel.answers[0]).reduce(function(n,c){return n+c.length},0)>" + discs, 10_000);
                    if (++guard > 12) fail("four in a row does not end");
                    Thread.sleep(300);
                }
                waitFor("the end of the match", "L.duel.over && document.querySelector('.duel-end')", 20_000);
                assertEquals("the little one won with three in a column", "0", get("String(L.duel.over.winner)"));
                assertEquals("three discs shine", "3", get("document.querySelectorAll('.four-cell.win').length"));
                log("four in a row: three were enough for the little one");

                tap("[data-action=\"again\"]");
                waitFor("a new match", "L.duel && !L.duel.over && L.duel.scores[0]===0 && document.querySelectorAll('.four-col').length===7", 30_000);
                // The tutor: a lesson comes before the game, and can be skipped.
                eval("localStorage.removeItem('leerland-lessons');location.hash='#/game/patterns';return 1;");
                waitFor("the lesson", "document.querySelector('.lesson') && L.lesson && L.lesson.steps>=3", 30_000);
                assertTrue("the lesson is spoken or at least shown", get("document.querySelector('.lesson-text').textContent.length").length() > 1);
                tap("[data-action=\"skip-lesson\"]");
                waitFor("the game after the lesson", "!document.querySelector('.lesson') && document.querySelector('.pattern-row')", 30_000);
                eval("localStorage.setItem('leerland-lessons','off');return 1;");
                log("the tutor: lesson shown, skipped, game opened");
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }

    @Test
    public void t13_bibleIsland_aMapOfStories_scenesWithPictures_andQuestionsWithOneTry() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            try {
                start();
                eval("location.hash='#/profiles';return 1;");
                waitScreen("profiles");
                tap(".profile-card:nth-of-type(1)");
                waitScreen("start");
                tap("[data-age=\"2-3\"]");
                tap("[data-challenge=\"normal\"]");
                tap(".btn.play");
                waitScreen("map");
                assertEquals("the Bible island is on the map", "1", get("document.querySelectorAll('[data-island=\"bible\"]').length"));
                // The fixture opens every level; a new child starts at the first story.
                eval("localStorage.removeItem('leerland-unlock-all');return 1;");
                tap("[data-island=\"bible\"]", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the map of stories", "document.querySelectorAll('.story-node').length>=100", 30_000);
                assertEquals("the first story is where the child stands", "creation", get("document.querySelector('.story-node.here').dataset.story"));
                assertEquals("the pictures of the map load", "true", get("String(Array.prototype.every.call(document.querySelectorAll('.story-node img'),function(i){return i.complete&&i.naturalWidth>0}))"));

                tap("[data-action=\"play-level\"]", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the story", "document.querySelector('.bible-scene') && L.bible && L.bible.scenes>=8", 30_000);
                int scenes = Integer.parseInt(need("the scenes", "L.bible.scenes"));
                waitFor("the first scene to be read out", "L.bible.heard", 90_000);
                for (int i = 1; i < scenes; i++) {
                    tap(".tale-next", MotionEvent.TOOL_TYPE_STYLUS);
                    waitFor("scene " + (i + 1), "L.bible.scene===" + i, 10_000);
                    assertEquals("pictures stand in scene " + (i + 1), "true", get("String(document.querySelectorAll('.bible-scene img.actor').length>=2)"));
                }
                log("the story was gone through, scene by scene: " + scenes);
                tap(".tale-questions", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the first question", "document.querySelector('.tale-q') && L.q && L.q.total===8", 30_000);
                // one try: a wrong answer shows the right one and goes on
                String right = get("String(L.q.correct)");
                int wrong = (Integer.parseInt(right) + 1) % 3;
                tap("[data-option=\"" + wrong + "\"]", MotionEvent.TOOL_TYPE_STYLUS);
                waitFor("the right answer to be shown", "document.querySelector('.option.right.shown')", 10_000);
                waitFor("the next question", "L.q.index===1", 20_000);
                int guard = 0;
                while ("false".equals(get("String(!!(L.q.finished||document.querySelector('.results')))"))) {
                    waitFor("a question", "document.querySelector('[data-option]')||document.querySelector('.results')", 30_000);
                    if (!"false".equals(get("String(!!document.querySelector('.results'))"))) break;
                    String idx = get("String(L.q.index)");
                    tap("[data-option=\"" + get("String(L.q.correct)") + "\"]", MotionEvent.TOOL_TYPE_STYLUS);
                    waitFor("the next question", "L.q.finished||document.querySelector('.results')||L.q.index!==" + idx, 30_000);
                    if (++guard > 12) throw new AssertionError("the round does not end");
                }
                waitFor("the results", "document.querySelector('.results')", 30_000);
                assertEquals("seven of eight right passes the story", "1", get("document.querySelector('.level-line').dataset.passed"));
                assertTrue("the round brings water to the farm", Integer.parseInt(need("the water", "document.querySelector('.water-won')?document.querySelector('.water-won').dataset.water:'0'")) > 0);
                log("the Bible: a story, eight questions, one try each, water for the farm");
                assertNull("no clip was missing: " + get("L.missing.join(' | ')"), get("L.missing.length?L.missing.join(' | '):null"));
            } finally {
                hush();
            }
        }
    }
}
