package io.github.jens0606.leerland;

import android.content.Intent;
import android.os.Bundle;
import android.util.Log;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;

public class MainActivity extends BridgeActivity {

    private static long lastRestart;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // listening to a child read, on the tablet only (see OnDeviceSpeechPlugin)
        registerPlugin(OnDeviceSpeechPlugin.class);
        // saving a backup file where the parent chooses (see FileSavePlugin)
        registerPlugin(FileSavePlugin.class);
        super.onCreate(savedInstanceState);
        Bridge bridge = getBridge();
        // The tablet's Back button (or Back gesture) goes one screen back
        // inside the app. On the first screen it puts the app aside, as the
        // Home button does; it never closes a game by surprise.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                final WebView w = getBridge() == null ? null : getBridge().getWebView();
                if (w == null) {
                    moveTaskToBack(true);
                    return;
                }
                // First the app may use Back itself (close a pop-up that is open); otherwise one screen back.
                w.evaluateJavascript(
                    "(function(){try{return window.__leerlandBack?window.__leerlandBack():false}catch(e){return false}})()",
                    value -> {
                        if ("true".equals(value)) return;
                        if (w.canGoBack()) w.goBack();
                        else moveTaskToBack(true);
                    }
                );
            }
        });
        bridge.setWebViewClient(new BridgeWebViewClient(bridge) {
            /**
             * Android can stop the part of the app that draws the screen (for
             * example when memory is short). Without this the whole app would
             * close. Instead the screen is started afresh; profiles, stars and
             * progress are all stored, so nothing is lost.
             */
            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                Log.w("Leerland", "The screen layer stopped (crashed=" + detail.didCrash() + "); restarting it");
                long now = System.currentTimeMillis();
                boolean again = now - lastRestart < 10_000; // avoid a restart loop
                lastRestart = now;
                runOnUiThread(() -> {
                    if (!again) {
                        Intent i = getPackageManager().getLaunchIntentForPackage(getPackageName());
                        if (i != null) {
                            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
                            startActivity(i);
                        }
                    }
                    finish();
                });
                return true;
            }
        });
    }
}
