package io.github.jens0606.leerland;

import static org.junit.Assert.*;

import android.app.Activity;
import android.webkit.WebView;
import androidx.test.core.app.ActivityScenario;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import androidx.test.runner.lifecycle.ActivityLifecycleMonitorRegistry;
import androidx.test.runner.lifecycle.Stage;
import java.util.Collection;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import org.junit.Test;
import org.junit.runner.RunWith;

/** Drives the real app on a tablet: its screens run in the system WebView. */
@RunWith(AndroidJUnit4.class)
@org.junit.FixMethodOrder(org.junit.runners.MethodSorters.NAME_ASCENDING)
public class AppFlowTest {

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
            w.evaluateJavascript("(function(){try{" + js + "}catch(e){return 'JSERR '+e.message}})()", v -> {
                out[0] = v;
                latch.countDown();
            });
        });
        return latch.await(20, TimeUnit.SECONDS) ? out[0] : null;
    }

    /** Waits until the JavaScript expression is truthy; returns its last value. */
    private String waitFor(String what, String expr, long timeoutMs) throws Exception {
        long end = System.currentTimeMillis() + timeoutMs;
        String v = null;
        while (System.currentTimeMillis() < end) {
            v = eval("var r=(" + expr + ");return r?(typeof r==='string'?r:JSON.stringify(r)):null;");
            if (v != null && !"null".equals(v) && !v.contains("JSERR")) return v;
            Thread.sleep(400);
        }
        String page = eval("return document.body?document.body.innerText.slice(0,600):'no body'");
        fail("Timed out waiting for " + what + " (last: " + v + "). Screen shows: " + page);
        return null;
    }

    @Test
    public void t01_appStartsAndHasItsVoice() throws Exception {
        try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
            waitFor("the app to start", "window.__leerland && window.__leerland.ready", 60_000);
            // The voice clips are packed into the app.
            eval("window.__v=null;fetch('voice/af.json').then(function(r){return r.json()}).then(function(j){window.__v=Object.keys(j.clips).length}).catch(function(e){window.__v='ERR '+e});return 1;");
            String n = waitFor("the Afrikaans voice index", "window.__v", 30_000);
            assertFalse("voice index: " + n, n.contains("ERR"));
            assertTrue("clips: " + n, Integer.parseInt(n.replace("\"", "")) > 300);
        }
    }
}
